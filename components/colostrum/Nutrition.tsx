"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { gsap } from "@/lib/gsap";
import { revealRing } from "./animations/scroll";
import { NUTRITION_STATS } from "./lib/data";

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function NutritionRing({ label, value, delay }: { label: string; value: number; delay: number }) {
  const circleRef = useRef<SVGCircleElement | null>(null);
  const numberRef = useRef<HTMLSpanElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;

    const ctx = gsap.context(() => {
      revealRing(circle, CIRCUMFERENCE, value);

      const counter = { val: 0 };
      gsap.to(counter, {
        val: value,
        duration: 1.4,
        ease: "power3.out",
        delay,
        scrollTrigger: { trigger: circle, start: "top 80%", toggleActions: "play none none none" },
        onUpdate: () => {
          if (numberRef.current) numberRef.current.textContent = `${Math.round(counter.val)}%`;
        },
      });
    });

    return () => ctx.revert();
  }, [value, delay]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-32 w-32">
        <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={RADIUS}
            fill="none"
            stroke="var(--cp-secondary)"
            strokeOpacity="0.12"
            strokeWidth="8"
          />
          <circle
            ref={circleRef}
            cx="64"
            cy="64"
            r={RADIUS}
            fill="none"
            stroke="var(--cp-primary)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
          />
        </svg>
        <span
          ref={numberRef}
          className="absolute inset-0 flex items-center justify-center font-heading text-2xl font-semibold text-[var(--cp-secondary)]"
        >
          0%
        </span>
      </div>
      <p className="max-w-[9rem] text-center text-xs font-semibold uppercase tracking-wider text-[var(--cp-secondary)]/70">
        {label}
      </p>
    </div>
  );
}

export function Nutrition() {
  return (
    <section id="nutrition" className="relative bg-[var(--cp-bg)] px-6 py-16 sm:px-10 sm:py-20 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[var(--cp-primary)]">
            Inside Every Scoop
          </p>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-[var(--cp-secondary)] sm:text-5xl">
            Nutrition, Verified
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {NUTRITION_STATS.map((stat, i) => (
            <NutritionRing key={stat.key} label={stat.label} value={stat.value} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
