import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Contextual video stage with IntersectionObserver visibility pausing,
 * hidden-tab pausing, reduced-motion respect, crossfade on clip change,
 * progress meter, and accessible expand/fullscreen controls.
 */
export function MotionPlayer({
  src,
  poster,
  label,
  className = "",
  featureCrop = false,
  forceActive = false,
}) {
  const containerRef = useRef(null);
  const expandBtnRef = useRef(null);
  const activeVideoRef = useRef(null);
  const prevVideoRef = useRef(null);

  const reduced = useReducedMotion();
  const [onscreen, setOnscreen] = useState(false);
  const [manualPaused, setManualPaused] = useState(reduced);
  const [blocked, setBlocked] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [progress, setProgress] = useState(0);

  // Track active vs fading-out previous clip so we crossfade once next clip can play
  const [activeClip, setActiveClip] = useState({ src, poster, label });
  const [outgoingClip, setOutgoingClip] = useState(null);
  const [arriving, setArriving] = useState(false);

  useEffect(() => {
    setManualPaused(reduced);
  }, [reduced]);

  useEffect(() => {
    if (src === activeClip.src) return;
    setOutgoingClip(activeClip);
    setActiveClip({ src, poster, label });
    setArriving(!reduced);
    setBlocked(false);
    setProgress(0);
  }, [src, poster, label, activeClip, reduced]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setOnscreen(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setOnscreen(entry.intersectionRatio > 0.15);
        });
      },
      { threshold: [0, 0.05, 0.15] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const syncPlayback = useCallback(() => {
    const video = activeVideoRef.current;
    if (!video) return;

    const allowed =
      !manualPaused &&
      !blocked &&
      !document.hidden &&
      (onscreen || expanded || forceActive);

    if (!allowed) {
      video.pause();
      return;
    }

    if (!video.getAttribute("src")) {
      video.setAttribute("src", activeClip.src);
    }

    if (!video.paused && !video.ended) return;

    video.play().catch((err) => {
      if (err?.name !== "AbortError") {
        setArriving(false);
        setBlocked(true);
      }
    });
  }, [manualPaused, blocked, onscreen, expanded, forceActive, activeClip.src]);

  useEffect(() => {
    syncPlayback();
  }, [syncPlayback]);

  useEffect(() => {
    document.addEventListener("visibilitychange", syncPlayback);
    return () => document.removeEventListener("visibilitychange", syncPlayback);
  }, [syncPlayback]);

  useEffect(() => {
    if (expanded) {
      document.body.classList.add("watching");
    } else {
      document.body.classList.remove("watching");
    }
    return () => document.body.classList.remove("watching");
  }, [expanded]);

  const exitExpanded = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setExpanded(false);
    window.setTimeout(() => {
      expandBtnRef.current?.focus({ preventScroll: true });
    }, 0);
  }, []);

  useEffect(() => {
    if (!expanded) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        exitExpanded();
      }
    };
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setExpanded(false);
        expandBtnRef.current?.focus({ preventScroll: true });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [expanded, exitExpanded]);

  const handleTogglePlay = () => {
    const currentlyPaused = manualPaused || blocked;
    setBlocked(false);
    setManualPaused(!currentlyPaused);
  };

  const handleToggleExpand = () => {
    if (expanded) {
      exitExpanded();
      return;
    }
    setExpanded(true);
    const el = containerRef.current;
    if (el && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const isPausedUI = manualPaused || blocked;

  return (
    <div
      ref={containerRef}
      className={`motion ${expanded ? "expanded" : ""} ${
        featureCrop ? "motion-feature-crop" : ""
      } ${className}`.trim()}
    >
      {outgoingClip && (
        <video
          ref={prevVideoRef}
          key={`out-${outgoingClip.src}`}
          src={outgoingClip.src}
          poster={outgoingClip.poster}
          muted
          playsInline
          aria-hidden="true"
        />
      )}

      <video
        ref={activeVideoRef}
        key={`active-${activeClip.src}`}
        src={!manualPaused && !blocked && (onscreen || expanded || forceActive) ? activeClip.src : undefined}
        poster={activeClip.poster}
        loop
        muted
        playsInline
        preload="none"
        aria-label={activeClip.label}
        className={arriving ? "arriving" : ""}
        onPlaying={() => {
          setArriving(false);
          if (outgoingClip) {
            window.setTimeout(() => setOutgoingClip(null), 520);
          }
        }}
        onTimeUpdate={(event) => {
          const v = event.currentTarget;
          if (v.duration) {
            setProgress(v.currentTime / v.duration);
          }
        }}
        onError={() => {
          setArriving(false);
          setOutgoingClip(null);
          setBlocked(true);
        }}
      />

      {blocked && (
        <div className="motion-fallback-badge">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={`Resume ${activeClip.label}`}
          >
            ▶ Resume clip
          </button>
        </div>
      )}

      <div className="tools">
        <button
          type="button"
          className="hold"
          aria-label={isPausedUI ? "Resume video" : "Pause video"}
          aria-pressed={isPausedUI}
          onClick={handleTogglePlay}
        >
          {isPausedUI ? "▶" : "Ⅱ"}
        </button>
        <button
          ref={expandBtnRef}
          type="button"
          className="enlarge"
          aria-label={expanded ? "Exit full screen" : "Expand video"}
          aria-pressed={expanded}
          title={expanded ? "Exit full screen" : "Full screen"}
          onClick={handleToggleExpand}
        >
          {expanded ? "×" : "⛶"}
        </button>
      </div>

      <div className="meter" aria-hidden="true">
        <b style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  );
}
