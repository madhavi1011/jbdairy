import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { RefObject } from "react";

export interface HeroScrollOptions {
  /** Section that gets pinned while the cinematic sequence plays. */
  sectionRef: RefObject<HTMLElement | null>;
  /** DOM content (badge/heading/subtitle/CTAs) that fades out as the jar takes over. */
  contentRef: RefObject<HTMLElement | null>;
  /** Wrapper around the benefit list — occupies the same box as `contentRef`, fades in after it fades out. */
  benefitsContainerRef: RefObject<HTMLElement | null>;
  /** Benefit list items, revealed one by one in the space the headline vacates. */
  benefitItemsRef: RefObject<Array<HTMLElement | null>>;
  /** Mutable ref (not state) the R3F scene reads every frame — avoids React re-renders on scroll. */
  progressRef: { current: number };
  scrollDistance?: number;
}

const MOBILE_BREAKPOINT = 768;

// Content is fully faded by this fraction of the pin's own progress.
const CONTENT_FADE_END = 0.22;
// The benefits box (including its "Why It Matters" label) fades in across this window,
// starting only once the headline has fully cleared — otherwise the two overlap.
const BENEFITS_CONTAINER_FADE_START = 0.26;
const BENEFITS_CONTAINER_FADE_END = 0.34;
// Benefit items reveal one by one (layered) across this window.
const BENEFITS_ITEMS_START = 0.36;
const BENEFITS_ITEMS_END = 0.56;

/**
 * Drives the Hero's cinematic scroll sequence: pins the section, writes 0→1 progress
 * into `progressRef` for Hero3D's useFrame loop to read (jar zoom/lid-open/particles),
 * fades the headline out, then reveals the benefit list in the same slot it vacated —
 * so the back half of the pin isn't an empty jar-only dead zone. scrub: true keeps
 * everything exactly scroll-locked — no autoplay, halts the instant scrolling stops.
 */
export function initHeroScrollTimeline({
  sectionRef,
  contentRef,
  benefitsContainerRef,
  benefitItemsRef,
  progressRef,
  scrollDistance = 2600,
}: HeroScrollOptions) {
  const section = sectionRef.current;
  const content = contentRef.current;
  if (!section) return () => {};

  const ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () =>
        `+=${window.innerWidth < MOBILE_BREAKPOINT ? scrollDistance * 0.6 : scrollDistance}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        progressRef.current = self.progress;

        if (content) {
          const fadeT = gsap.utils.clamp(0, 1, self.progress / CONTENT_FADE_END);
          gsap.set(content, { opacity: 1 - fadeT, y: -40 * fadeT });
        }

        if (benefitsContainerRef.current) {
          const containerT = gsap.utils.clamp(
            0,
            1,
            (self.progress - BENEFITS_CONTAINER_FADE_START) /
              (BENEFITS_CONTAINER_FADE_END - BENEFITS_CONTAINER_FADE_START)
          );
          gsap.set(benefitsContainerRef.current, { opacity: containerT });
        }

        const items = benefitItemsRef.current;
        const span = BENEFITS_ITEMS_END - BENEFITS_ITEMS_START;
        const segment = span / items.length;
        items.forEach((item, i) => {
          if (!item) return;
          const itemStart = BENEFITS_ITEMS_START + i * segment;
          const t = gsap.utils.clamp(0, 1, (self.progress - itemStart) / segment);
          gsap.set(item, { opacity: t, y: 24 * (1 - t) });
        });
      },
    });
  }, section);

  return () => ctx.revert();
}
