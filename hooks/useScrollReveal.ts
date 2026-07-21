"use client";

import type { RefObject } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

export interface ScrollRevealVars {
  opacity?: number;
  y?: number;
  x?: number;
  scale?: number;
}

export interface UseScrollRevealOptions {
  targetRef: RefObject<HTMLElement | null>;
  from?: ScrollRevealVars;
  to?: ScrollRevealVars;
  /** Viewport threshold where tracking begins, e.g. "top 85%" (element top hits 85% down the viewport). */
  start?: string;
  /** Viewport threshold where the reveal is fully complete. */
  end?: string;
  markers?: boolean;
  disabled?: boolean;
}

const DEFAULT_FROM: ScrollRevealVars = { opacity: 0, y: 48 };
const DEFAULT_TO: ScrollRevealVars = { opacity: 1, y: 0 };

/**
 * Scrubs a single element's tween progress to scroll position (not a fixed-duration
 * autoplay tween triggered once). Scrolling down plays forward, scrolling up plays
 * backward, and stopping mid-scroll freezes the element exactly where it is.
 */
export function useScrollReveal({
  targetRef,
  from = DEFAULT_FROM,
  to = DEFAULT_TO,
  start = "top 85%",
  end = "top 55%",
  markers = false,
  disabled = false,
}: UseScrollRevealOptions) {
  useIsomorphicLayoutEffect(() => {
    const el = targetRef.current;
    if (!el || disabled) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(el, to);
        return;
      }

      gsap.set(el, from);

      gsap.to(el, {
        ...to,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub: true,
          markers,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [targetRef, start, end, markers, disabled]);
}
