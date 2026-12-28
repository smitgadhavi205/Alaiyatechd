import { useEffect, useRef } from "react";

/**
 * Drives a CSS custom property `--scroll-p` (0 to 1) on the returned element ref
 * in sync with `window.scrollY`, using smooth `requestAnimationFrame` interpolation
 * without triggering React re-renders. Respects `prefers-reduced-motion`.
 */
export function useScrollProgress<T extends HTMLElement = HTMLElement>(distance = 120) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = Math.min(1, Math.max(0, window.scrollY / distance));
    let target = current;
    let rafId: number | null = null;

    const apply = (value: number) => {
      el.style.setProperty("--scroll-p", value.toFixed(4));
    };

    apply(current);

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.002) {
        current = target;
        apply(current);
        rafId = null;
        return;
      }
      current += diff * 0.18;
      apply(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = Math.min(1, Math.max(0, window.scrollY / distance));
      if (reducedMotion) {
        current = target;
        apply(current);
        return;
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [distance]);

  return ref;
}
