"use client";

import type { RefObject } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

export interface UseParallaxOptions {
  targetRef: RefObject<HTMLElement | null>;
  /** -1 to 1. Positive drifts down slower than scroll, negative drifts up (moves opposite). */
  speed?: number;
  disabled?: boolean;
}

/**
 * Ties an element's vertical offset to how far its own container has scrolled through
 * the viewport — a depth layer, not a timed effect. Purely scroll-position-driven.
 */
export function useParallax({ targetRef, speed = 0.3, disabled = false }: UseParallaxOptions) {
  useIsomorphicLayoutEffect(() => {
    const el = targetRef.current;
    if (!el || disabled) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [targetRef, speed, disabled]);
}
