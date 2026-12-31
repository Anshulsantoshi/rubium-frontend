import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function Reveal({ children, className = "", as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || typeof IntersectionObserver === "undefined") return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (typeof el.animate === "function") {
              el.animate(
                [
                  { opacity: 0.78, transform: "translateY(9px)" },
                  { opacity: 1, transform: "none" },
                ],
                { duration: 410, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
              );
            }
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.08 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
