"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Wires Lenis smooth scroll into GSAP's ticker so ScrollTrigger stays in sync with
 * Lenis's virtual scroll position (the standard GSAP+Lenis integration recipe).
 * Scoped to whichever component mounts it — instantiated and torn down here, not
 * globally, so it never touches scroll behavior on the rest of the site.
 * Returns the live instance (null until ready, or permanently null under
 * prefers-reduced-motion) so callers can drive anchor-link scrollTo().
 */
export function useLenisScroll() {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const instance = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    instance.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return lenis;
}
