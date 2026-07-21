import { gsap } from "@/lib/gsap";

/**
 * One-shot fade/rise reveal, triggered when `el` enters the viewport (not scrubbed —
 * for content that should simply arrive once and stay, e.g. section headings).
 */
export function revealOnce(el: Element, delay = 0) {
  return gsap.fromTo(
    el,
    { opacity: 0, y: 32 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      delay,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 78%",
        toggleActions: "play none none none",
      },
    }
  );
}

/**
 * Animates an SVG circle's stroke-dashoffset from full (hidden) to a target percentage,
 * once the element scrolls into view — used by the Nutrition circular infographic.
 */
export function revealRing(el: SVGCircleElement, circumference: number, percent: number) {
  return gsap.fromTo(
    el,
    { strokeDashoffset: circumference },
    {
      strokeDashoffset: circumference - (circumference * percent) / 100,
      duration: 1.4,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    }
  );
}
