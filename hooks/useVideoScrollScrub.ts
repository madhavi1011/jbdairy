"use client";

import { useRef, type RefObject } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

export interface UseVideoScrollScrubOptions {
  /** Section that gets pinned while the video/overlay scrubs. */
  containerRef: RefObject<HTMLElement | null>;
  /** Video whose currentTime is driven by scroll progress (0 → duration). */
  videoRef: RefObject<HTMLVideoElement | null>;
  /**
   * Paused GSAP timeline (0 → 1 progress) for overlay content — text panels,
   * scale/opacity reveals, etc. Kept in lockstep with the video by driving
   * both from the same ScrollTrigger progress value. Optional.
   */
  overlayTimeline?: gsap.core.Timeline | null;
  /** Scroll distance (px) the pin lasts for on desktop. Mobile uses a shorter distance. */
  scrollDistance?: number;
  pin?: boolean;
  markers?: boolean;
}

const MOBILE_BREAKPOINT = 768;

/**
 * Ties video playback + an optional overlay timeline directly to scroll position.
 * scrub: true (no numeric lag) means progress always matches the scrollbar exactly —
 * scrolling stops, animation stops on the same tick, no momentum/autoplay.
 */
export function useVideoScrollScrub({
  containerRef,
  videoRef,
  overlayTimeline = null,
  scrollDistance = 2400,
  pin = true,
  markers = false,
}: UseVideoScrollScrubOptions) {
  const overlayTimelineRef = useRef(overlayTimeline);
  overlayTimelineRef.current = overlayTimeline;

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const setFrame = (progress: number) => {
        if (!video.duration || Number.isNaN(video.duration)) return;
        video.currentTime = progress * video.duration;
        overlayTimelineRef.current?.progress(progress);
      };

      const start = () => {
        if (prefersReducedMotion) {
          // Respect reduced-motion: land on the resting frame, skip the scrub entirely.
          setFrame(1);
          return;
        }

        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          // Function form re-evaluates on every ScrollTrigger.refresh() (resize/orientation
          // change), so the pin distance adapts across desktop/tablet/mobile automatically.
          end: () =>
            `+=${window.innerWidth < MOBILE_BREAKPOINT ? scrollDistance * 0.55 : scrollDistance}`,
          pin,
          scrub: true,
          anticipatePin: 1,
          markers,
          onUpdate: (self) => setFrame(self.progress),
        });
      };

      // readyState >= 1 (HAVE_METADATA) means video.duration is already known.
      if (video.readyState >= 1) {
        start();
      } else {
        video.addEventListener("loadedmetadata", start, { once: true });
      }
    }, container);

    return () => ctx.revert(); // kills the ScrollTrigger + listeners, restores inline styles
  }, [containerRef, videoRef, scrollDistance, pin, markers]);
}
