import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks whether an element is within (or near) the viewport so off-screen
 * continuous animations can pause automatically. Defaults to true during SSR
 * and in environments without IntersectionObserver.
 */
export function useInViewport(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "150px 0px",
): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
