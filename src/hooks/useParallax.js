import { useEffect, useRef } from "react";

/**
 * Parallax: shifts the inner element vertically based on how far the
 * wrapper's center is from the viewport center. Positive speed moves
 * with the scroll, negative moves against it.
 *
 * Returns [wrapRef, innerRef] — attach wrapRef to the positioned
 * container and innerRef to the element that should move.
 */
export default function useParallax(speed) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const wrap = wrapRef.current;
        const inner = innerRef.current;
        if (!wrap || !inner) return;
        const rect = wrap.getBoundingClientRect();
        const offset =
          (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
        inner.style.transform = `translateY(${offset.toFixed(1)}px)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return [wrapRef, innerRef];
}
