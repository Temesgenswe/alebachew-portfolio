import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Returns a ref to attach to an element and a boolean that flips to true
 * once the element has scrolled into view. Reveals only once (no re-hide
 * on scroll-out), and is a no-op when the user prefers reduced motion.
 */
export function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px", ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

/**
 * Same as useReveal but for a list of items that should stagger in.
 * Returns a ref + a function get(index) -> transition delay style.
 */
export function useStagger(count, baseDelay = 60) {
  const [ref, visible] = useReveal();
  const delay = (i) => ({
    transitionDelay: visible ? `${Math.min(i, 8) * baseDelay}ms` : "0ms",
  });
  return [ref, visible, delay];
}
