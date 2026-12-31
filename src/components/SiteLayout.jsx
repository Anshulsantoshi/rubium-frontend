import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout({ children }) {
  const { pathname, hash } = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView();
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  useEffect(() => {
    if (
      reduced ||
      typeof IntersectionObserver === "undefined"
    ) {
      return undefined;
    }

    const targets = Array.from(
      document.querySelectorAll(
        "main h2, .visual article, .grid article, .portrait, .qa, .demo aside a, .directory a, .story .shot, .lablinks a, .split details, .projectTile"
      )
    );

    if (targets.length === 0) return undefined;

    const entrance = new IntersectionObserver(
      (items) => {
        const groups = new Map();
        for (const { target, isIntersecting } of items) {
          if (!isIntersecting) continue;
          entrance.unobserve(target);
          const parent = target.parentElement;
          const count = groups.get(parent) || 0;
          groups.set(parent, count + 1);
          const delay = Math.min(count, 4) * 78;
          const isTitle = target.tagName === "H2";
          if (typeof target.animate === "function") {
            target.animate(
              [
                {
                  opacity: 0.04,
                  transform: isTitle
                    ? "translateY(24px)"
                    : "translateY(30px) scale(0.984)",
                },
                { opacity: 1, transform: "none" },
              ],
              {
                duration: isTitle ? 670 : 720,
                delay,
                fill: "backwards",
                easing: "cubic-bezier(0.21, 0.82, 0.23, 1)",
              }
            );
          }
        }
      },
      { rootMargin: "0px 0px -4% 0px" }
    );

    targets.forEach((el) => entrance.observe(el));
    return () => entrance.disconnect();
  }, [pathname, reduced]);

  const hasLocalFaq = ["/", "/industries", "/contact"].includes(pathname);

  return (
    <div className="v8-site">
      <a className="v8-skip" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <Link
        className="helper"
        to={hasLocalFaq ? "#faq" : "/contact#faq"}
        aria-label="Frequently asked questions"
      >
        <span>?</span>
      </Link>
    </div>
  );
}
