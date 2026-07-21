"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "@/lib/gsap";

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 43) % 100}%`,
  top: `${(i * 31) % 100}%`,
  size: 3 + (i % 3),
  duration: 3 + (i % 4) * 0.5,
  delay: (i % 5) * 0.25,
}));

/**
 * Short opening experience for the immersive landing page — fade in from the brand
 * background, logo + glow + soft particles, then a clean transition into the Hero.
 * No spinner, no video. Distinct (and much shorter) than the site-wide brand
 * IntroAnimation, which this route opts out of.
 */
export function IntroExperience() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setVisible(false);
        },
      });

      tl.fromTo(
        glowRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.9, ease: "power2.out" },
        0
      );
      tl.to(overlayRef.current, { opacity: 0, duration: 0.6, ease: "power1.inOut" }, 1.6);
    });

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [reducedMotion]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="colostrum-premium fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[var(--cp-bg)]"
      role="status"
      aria-label="Loading"
    >
      {/* Glow behind center */}
      <div
        ref={glowRef}
        className="absolute h-[50vmax] w-[50vmax] rounded-full bg-[var(--cp-primary)]/25 blur-3xl"
      />

      {/* Soft floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-[var(--cp-primary)]/50"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -16, 0], opacity: [0.15, 0.7, 0.15] }}
            transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
          />
        ))}
      </div>

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <circle cx="32" cy="32" r="30" fill="none" stroke="var(--cp-primary)" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="24" fill="var(--cp-primary)" fillOpacity="0.15" />
          <path
            d="M32 16 C24 26 20 34 20 40 a12 12 0 0 0 24 0 c0 -6 -4 -14 -12 -24 z"
            fill="var(--cp-secondary)"
          />
        </svg>
        <p className="mt-4 font-heading text-sm font-semibold uppercase tracking-[0.3em] text-[var(--cp-secondary)]">
          Colostrum
        </p>
      </motion.div>
    </div>
  );
}
