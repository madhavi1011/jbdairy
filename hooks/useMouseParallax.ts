"use client";

import { useEffect, type RefObject } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Tracks pointer position within `containerRef` and exposes it two ways:
 * - parallaxX/Y: normalized -1..1, spring-smoothed, for subtle multi-layer drift.
 * - cursorX/Y: raw px relative to the container, spring-smoothed, for a cursor-glow effect.
 * Skips entirely on touch devices and when the user prefers reduced motion.
 */
export function useMouseParallax(containerRef: RefObject<HTMLElement | null>) {
  const reducedMotion = useReducedMotion();

  const rawNormX = useMotionValue(0);
  const rawNormY = useMotionValue(0);
  const rawCursorX = useMotionValue(0);
  const rawCursorY = useMotionValue(0);

  const parallaxX = useSpring(rawNormX, { stiffness: 60, damping: 20, mass: 0.5 });
  const parallaxY = useSpring(rawNormY, { stiffness: 60, damping: 20, mass: 0.5 });
  const cursorX = useSpring(rawCursorX, { stiffness: 200, damping: 25, mass: 0.4 });
  const cursorY = useSpring(rawCursorY, { stiffness: 200, damping: 25, mass: 0.4 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      rawCursorX.set(relX);
      rawCursorY.set(relY);
      rawNormX.set((relX / rect.width) * 2 - 1);
      rawNormY.set((relY / rect.height) * 2 - 1);
    };

    el.addEventListener("pointermove", handlePointerMove);
    return () => el.removeEventListener("pointermove", handlePointerMove);
  }, [containerRef, reducedMotion, rawCursorX, rawCursorY, rawNormX, rawNormY]);

  return { parallaxX, parallaxY, cursorX, cursorY, reducedMotion: Boolean(reducedMotion) };
}
