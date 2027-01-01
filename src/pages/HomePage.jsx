import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HOME_SERVICE_IDS, SERVICES } from "../data/siteData";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { ContactSection } from "../components/ContactSection";
import { PortfolioSection } from "../components/PortfolioSection";
import { RubiIntro } from "../components/RubiIntro";
import {
  FaqSection,
  IndustryExplorer,
  LabsSection,
  ProcessSection,
  TeamDirectory,
} from "../components/Sections";
import { SiteLayout } from "../components/SiteLayout";

function HeroStageVideo({ introWaiting, restartSignal }) {
  const videoRef = useRef(null);
  const reduced = useReducedMotion();
  const [onscreen, setOnscreen] = useState(true);
  const [manualPaused, setManualPaused] = useState(reduced);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setManualPaused(reduced);
  }, [reduced]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setOnscreen(entry.isIntersecting));
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const sync = useCallback(() => {
    const v = videoRef.current;
    if (!v || failed) return;
    if (!introWaiting && onscreen && !manualPaused && !document.hidden) {
      v.play().catch(() => setManualPaused(true));
    } else {
      v.pause();
    }
  }, [introWaiting, onscreen, manualPaused, failed]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !restartSignal || failed) return;
    if (v.readyState >= 1) {
      try {
        v.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata is ready
      }
    }
    sync();
  }, [restartSignal, failed, sync]);

  useEffect(() => {
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [sync]);

  return (
    <div className="stageFilm clip">
      {failed ? (
        <img src="/films/hero.jpg" alt="Product team planning a build" />
      ) : (
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="metadata"
          poster="/films/hero.jpg"
          src="/films/hero.mp4"
          aria-label="Product team planning a build"
          onError={() => setFailed(true)}
        />
      )}
      <button
        type="button"
        className="pause"
        aria-label={manualPaused ? "Play video" : "Pause video"}
        aria-pressed={manualPaused}
        onClick={() => {
          setFailed(false);
          setManualPaused((prev) => !prev);
        }}
      >
        {manualPaused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}

export default function HomePage() {
  useDocumentMeta({
    title: "Rubium AI · Engineering What’s Next",
    description:
      "We build AI agents, custom software and digital products that connect your teams and automate everyday work.",
    path: "/",
  });

  const [showIntro, setShowIntro] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("rubiBoot")
  );
  const [introWaiting, setIntroWaiting] = useState(() => showIntro);
  const [heroRestartSignal, setHeroRestartSignal] = useState(0);

  const handleIntroEnterStart = useCallback(() => {
    setIntroWaiting(false);
    setHeroRestartSignal((n) => n + 1);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const homeServices = HOME_SERVICE_IDS.map((id) => SERVICES[id]);

  return (
    <SiteLayout>
      {showIntro && (
        <RubiIntro
          onEnterStart={handleIntroEnterStart}
          onComplete={handleIntroComplete}
        />
      )}
      {/* Video placement #1: Hero opening */}
      <div className="sky premiere" id="home">
        <HeroStageVideo
          introWaiting={introWaiting}
          restartSignal={heroRestartSignal}
        />
        <section className="v8-section hero">
          <div>
            <small className="tag">AI engineering &amp; digital innovation</small>
            <h1>
              Engineering
              <br />
              <em>What’s Next.</em>
            </h1>
            <p>
              We build AI agents, custom software and digital products that
              connect your teams and automate everyday work.
            </p>
            <div className="actions">
              <Link className="btn" to="/contact">
                Start a project <span aria-hidden="true">↗</span>
              </Link>
              <Link className="play" to="/work">
                <i aria-hidden="true">↗</i>
                <span>Our work</span>
              </Link>
            </div>
          </div>

          <div className="trail between">
            <a href="#capabilities">↓ Explore services</a>
            <span>AI engineering / Digital products / Automation</span>
          </div>
        </section>
      </div>

      {/* Fluid sticky service introduction + 5 rows + 11.webp workshop */}
      <section className="v8-section catalog visual" id="capabilities">
        <div>
          <small className="tag">What we build</small>
          <h2>
            <span className="keep-line">Software for</span>
            <br />
            <em>real work.</em>
          </h2>
          <p>
            Where does your team lose time? It might be a support inbox full of
            repeat questions, a handover between departments or a booking form
            that customers abandon.
          </p>
          <p>
            Choose a service to see a sample workflow, the decisions people
            still make and what the first release could include.
          </p>
          <div className="actions">
            <Link className="btn" to="/services">
              All 11 services <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <img
            className="shot"
            width={720}
            height={480}
            loading="lazy"
            src="/photos/11.webp"
            alt="Illustrative engineering workshop collaboration"
          />
        </div>

        <div className="list" id="services">
          {homeServices.map((service, idx) => (
            <article key={service.slug}>
              <Link to={`/services/${service.slug}`}>
                <img
                  className="shot"
                  width={720}
                  height={480}
                  loading="lazy"
                  src={service.photo}
                  alt={service.photoAlt}
                />
                <small>0{idx + 1}</small>
                {service.title}
                <span aria-hidden="true">↗</span>
              </Link>
              <p>{service.shortDescription}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Video placement #2: Shared sector player */}
      <IndustryExplorer showIntroHeading />

      {/* Four compact portfolio thumbnails + accessible project detail dialog */}
      <PortfolioSection all={false} />

      <LabsSection />
      <ProcessSection />
      <TeamDirectory fullTeam={false} />
      <FaqSection />
      <ContactSection showTimeline />
    </SiteLayout>
  );
}
