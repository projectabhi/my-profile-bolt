import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element has entered the viewport.
 * Fires once by default (great for scroll-reveal animations).
 *
 * Includes a safety net: if the IntersectionObserver never reports (e.g. the
 * tab is backgrounded/throttled, or an edge-case browser), any element that is
 * already within the viewport is revealed anyway so content is never stuck
 * permanently invisible.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  {
    threshold = 0.15,
    rootMargin = "0px 0px -40px 0px",
  }: IntersectionObserverInit = {},
  once = true
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Fallback for environments without IntersectionObserver.
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);

    // Safety net: reveal already-visible elements even if the observer is
    // throttled (hidden tab) or slow to deliver its initial notification.
    const fallback = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      const inViewport = r.top < window.innerHeight && r.bottom > 0;
      if (inViewport) setInView(true);
    }, 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [once, threshold, rootMargin]);

  return { ref, inView };
}