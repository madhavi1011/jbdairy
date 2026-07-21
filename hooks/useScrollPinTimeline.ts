"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

export interface UseScrollPinTimelineOptions {
  /** Section that gets pinned while the timeline scrubs. */
  containerRef: RefObject<HTMLElement | null>;
  /** Paused GSAP timeline (0 → 1 progress) driven 1:1 by scroll position. */
  timeline: gsap.core.Timeline | null;
  /** Scroll distance (px) the pin lasts for on desktop. Mobile uses a shorter distance. */
  scrollDistance?: number;
  pin?: boolean;
  markers?: boolean;
}

const MOBILE_BREAKPOINT = 768;

/**
 * Generic scroll-pinned timeline driver — pins `containerRef` and maps scroll
 * progress straight onto `timeline.progress()`. scrub: true means no fixed-duration
 * autoplay: progress always equals scroll position, so it halts the instant scrolling
 * stops and reverses cleanly on scroll-up. Reusable for any pinned storytelling
 * section (image pan/zoom, staggered card reveals, etc.), not just video.
 */
export function useScrollPinTimeline({
  containerRef,
  timeline,
  scrollDistance = 3000,
  pin = true,
  markers = false,
}: UseScrollPinTimelineOptions) {
  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || !timeline) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        timeline.progress(1);
        return;
      }

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: () =>
          `+=${window.innerWidth < MOBILE_BREAKPOINT ? scrollDistance * 0.55 : scrollDistance}`,
        pin,
        scrub: true,
        anticipatePin: 1,
        markers,
        onUpdate: (self) => timeline.progress(self.progress),
      });
    }, container);

    return () => ctx.revert();
  }, [containerRef, timeline, scrollDistance, pin, markers]);
}
