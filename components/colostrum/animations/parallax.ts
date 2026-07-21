import { gsap } from "@/lib/gsap";

/**
 * Scroll-linked depth parallax for background layers (glows, blobs) — complements the
 * pointer-based `useMouseParallax` hook, which handles mouse-driven parallax instead.
 * `speed` < 1 drifts slower than scroll, > 1 drifts faster; both read as "depth".
 */
export function applyScrollParallax(el: Element, speed = 0.3) {
  return gsap.to(el, {
    yPercent: speed * 100,
    ease: "none",
    scrollTrigger: {
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
}
