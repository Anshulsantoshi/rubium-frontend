import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "../hooks/useReducedMotion";

const WORDMARK = [..."RUBIUMAI"];
const AUTO_DISMISS_MS = 3350;
const VOICE_TIMEOUT_MS = 5500;
const EXIT_WIPE_MS = 560;

/**
 * Full-viewport Rubi launch overlay shown exclusively on initial `/` entry or reload
 * without a hash, decoding side-by-side RGB+alpha `/rubi/wave.mp4` onto a canvas
 * with `/rubi/rubi.png` static fallback and optional `/rubi/hi.mp3` voice playback.
 */
export function RubiIntro({ onEnterStart, onComplete }) {
  const reduced = useReducedMotion();
  const [canvasReady, setCanvasReady] = useState(false);
  const [talking, setTalking] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const canvasRef = useRef(null);
  const splashRef = useRef(null);
  const doneRef = useRef(false);
  const timerRef = useRef(null);
  const removeTimerRef = useRef(null);
  const voiceRef = useRef(null);
  const filmRef = useRef(null);
  const cancelFrameRef = useRef(() => {});
  const onEnterStartRef = useRef(onEnterStart);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onEnterStartRef.current = onEnterStart;
    onCompleteRef.current = onComplete;
  }, [onEnterStart, onComplete]);

  const enter = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;

    window.clearTimeout(timerRef.current);
    if (window.__rubiBootFallback) {
      window.clearTimeout(window.__rubiBootFallback);
      window.__rubiBootFallback = null;
    }

    document.documentElement.classList.remove("rubiBoot");
    setLeaving(true);
    if (splashRef.current) {
      splashRef.current.inert = true;
    }

    const voice = voiceRef.current;
    if (voice) {
      voice.onended = null;
      voice.onerror = null;
      voice.pause();
    }

    const film = filmRef.current;
    if (film) {
      film.onplaying = null;
      film.pause();
    }

    cancelFrameRef.current();
    onEnterStartRef.current?.();

    removeTimerRef.current = window.setTimeout(() => {
      onCompleteRef.current?.();
    }, EXIT_WIPE_MS);
  }, []);

  useEffect(() => {
    if (reduced) {
      enter();
      return undefined;
    }

    let cleaned = false;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const voice = new Audio("/rubi/hi.mp3");
    voice.preload = "none";
    voiceRef.current = voice;

    const film = document.createElement("video");
    film.muted = true;
    film.playsInline = true;
    film.loop = true;
    film.preload = "auto";
    film.src = "/rubi/wave.mp4";
    filmRef.current = film;

    const temp = document.createElement("canvas");
    temp.width = 736;
    temp.height = 368;
    const ctx = temp.getContext("2d", { willReadFrequently: true });
    const out = canvas.getContext("2d");

    let rafId = null;
    let usingVfc = false;

    const cancelFrames = () => {
      if (rafId == null) return;
      if (usingVfc && typeof film.cancelVideoFrameCallback === "function") {
        film.cancelVideoFrameCallback(rafId);
      } else {
        window.cancelAnimationFrame(rafId);
      }
      rafId = null;
    };
    cancelFrameRef.current = cancelFrames;

    const draw = () => {
      if (cleaned || doneRef.current || film.readyState < 2 || !ctx || !out) {
        return;
      }
      ctx.drawImage(film, 0, 0, 736, 368);
      const rgb = ctx.getImageData(0, 0, 368, 368);
      const mask = ctx.getImageData(368, 0, 368, 368).data;
      for (let i = 0; i < mask.length; i += 4) {
        rgb.data[i + 3] = mask[i];
      }
      out.putImageData(rgb, 0, 0);
      setCanvasReady((prev) => (prev ? prev : true));
    };

    const render = () => {
      if (cleaned || doneRef.current) return;
      draw();
      if (!film.paused && !film.ended) {
        if (typeof film.requestVideoFrameCallback === "function") {
          usingVfc = true;
          rafId = film.requestVideoFrameCallback(render);
        } else {
          usingVfc = false;
          rafId = window.requestAnimationFrame(render);
        }
      }
    };

    film.onplaying = () => {
      if (!cleaned && !doneRef.current) {
        cancelFrames();
        render();
      }
    };

    film.play().catch(() => {});

    if (!doneRef.current) {
      timerRef.current = window.setTimeout(enter, AUTO_DISMISS_MS);
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        enter();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("pagehide", enter, { once: true });
    window.addEventListener("popstate", enter, { once: true });

    return () => {
      cleaned = true;
      window.clearTimeout(timerRef.current);
      window.clearTimeout(removeTimerRef.current);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pagehide", enter);
      window.removeEventListener("popstate", enter);
      cancelFrames();
      film.onplaying = null;
      film.pause();
      film.removeAttribute("src");
      film.load();
      voice.onended = null;
      voice.onerror = null;
      voice.pause();
      voice.removeAttribute("src");
    };
  }, [enter, reduced]);

  const handleToggleVoice = () => {
    const voice = voiceRef.current;
    const film = filmRef.current;
    if (!voice) {
      enter();
      return;
    }

    if (!voice.paused) {
      enter();
      return;
    }

    window.clearTimeout(timerRef.current);
    if (window.__rubiBootFallback) {
      window.clearTimeout(window.__rubiBootFallback);
      window.__rubiBootFallback = null;
    }

    const maxWait =
      Number.isFinite(voice.duration) && voice.duration > 0
        ? Math.max(VOICE_TIMEOUT_MS, Math.ceil(voice.duration * 1000) + 600)
        : VOICE_TIMEOUT_MS;
    timerRef.current = window.setTimeout(enter, maxWait);

    if (film && film.readyState >= 1) {
      try {
        film.currentTime = 0;
      } catch {
        // Ignore seek failure if stream isn't seekable
      }
    }

    setTalking(true);
    voice.onended = enter;
    voice.onerror = enter;
    voice.onloadedmetadata = () => {
      if (doneRef.current || voice.paused) return;
      if (Number.isFinite(voice.duration) && voice.duration > 0) {
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(
          enter,
          Math.ceil(voice.duration * 1000) + 600
        );
      }
    };
    voice.play().catch(enter);
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={splashRef}
      id="rubiIntro"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Rubium AI"
      className={leaving ? "leaving" : ""}
    >
      <div className="splashCore">
        <div className="character" aria-hidden="true">
          <i className="spark">✦</i>
          <i className="spark">✦</i>
          <i className="spark">✦</i>
          <div className="halo" />
          <div className="halo outerRing" />
          <div className="pad" />
          <div className={canvasReady ? "rubiBody ready" : "rubiBody"}>
            <img src="/rubi/rubi.png" alt="" />
            <canvas ref={canvasRef} width={368} height={368} />
          </div>
        </div>

        <div className="brand" aria-label="Rubium AI">
          {WORDMARK.map((letter, index) => (
            <span
              key={index}
              aria-hidden="true"
              style={{ "--i": index }}
            >
              {letter}
            </span>
          ))}
        </div>

        <div className="beam" />
      </div>

      <div className="controls">
        <button
          id="hearIntro"
          type="button"
          className={talking ? "talking" : ""}
          aria-pressed={talking}
          onClick={handleToggleVoice}
        >
          <span className="voiceIcon" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>{talking ? "Stop voice" : "Hear Rubi"}</span>
        </button>

        <button id="skipIntro" type="button" onClick={enter}>
          Skip <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>,
    document.body
  );
}
