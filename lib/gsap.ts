"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Plugin registration must run once, client-side only — SSR has no `window`/`document`
// for ScrollTrigger to measure against, and re-registering on every import is wasted work.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
