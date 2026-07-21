"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useTransform, type Variants } from "framer-motion";
import { ShieldCheck, Dumbbell, Leaf, Award, Sparkles, type LucideIcon } from "lucide-react";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { initHeroScrollTimeline } from "./animations/hero";
import { useLenisContext } from "./LenisProvider";
import { BENEFITS, type Benefit } from "./lib/data";

const Hero3D = dynamic(() => import("./Hero3D").then((m) => m.Hero3D), { ssr: false });

const ICONS: Record<Benefit["icon"], LucideIcon> = {
  immunity: ShieldCheck,
  protein: Dumbbell,
  nutrition: Leaf,
  quality: Award,
  digestion: Sparkles,
};

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.2 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const HEADLINE_LINES = ["PURE", "COW COLOSTRUM", "MILK POWDER"];

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const benefitsContainerRef = useRef<HTMLDivElement | null>(null);
  const benefitItemsRef = useRef<Array<HTMLElement | null>>([]);
  const progressRef = useRef(0);
  const { parallaxX, parallaxY } = useMouseParallax(sectionRef);
  const { scrollTo } = useLenisContext();

  const glowX = useTransform(parallaxX, [-1, 1], [-16, 16]);
  const glowY = useTransform(parallaxY, [-1, 1], [-12, 12]);

  useIsomorphicLayoutEffect(
    () =>
      initHeroScrollTimeline({
        sectionRef,
        contentRef,
        benefitsContainerRef,
        benefitItemsRef,
        progressRef,
      }),
    []
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex h-svh w-full items-center overflow-hidden bg-[var(--cp-bg)] px-6 sm:px-10 lg:px-20"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative flex min-h-[22rem] flex-col justify-center text-left sm:min-h-[24rem] lg:min-h-[26rem]">
          {/* Phase 1 — headline, badge, subtitle, CTAs. Fades out early in the pin. */}
          <motion.div
            ref={contentRef}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="absolute inset-0 flex flex-col justify-center"
          >
            <motion.span
              variants={itemVariants}
              className="mb-6 inline-flex w-fit items-center rounded-full border border-[var(--cp-primary)]/30 bg-[var(--cp-primary)]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--cp-secondary)]"
            >
              100% Natural
            </motion.span>

            <h1 className="font-heading text-5xl font-semibold leading-[1.04] text-[var(--cp-secondary)] sm:text-6xl lg:text-7xl">
              {HEADLINE_LINES.map((line) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span variants={itemVariants} className="block">
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-md text-base text-[var(--cp-secondary)]/80 sm:text-lg"
            >
              Natural immunity support with premium quality Cow Colostrum Milk Powder.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <motion.a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#products");
                }}
                whileHover={{ y: -3 }}
                whileTap={{ y: 0 }}
                className="flex items-center justify-center rounded-full bg-[var(--cp-primary)] px-9 py-4 text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-[0_10px_28px_-8px_rgba(204,119,34,0.6)] transition-shadow duration-300 hover:shadow-[0_16px_38px_-6px_rgba(204,119,34,0.8)]"
              >
                Shop Now
              </motion.a>
              <motion.a
                href="#why-choose-us"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#why-choose-us");
                }}
                whileHover={{ y: -3 }}
                whileTap={{ y: 0 }}
                className="flex items-center justify-center rounded-full border border-[var(--cp-secondary)]/30 px-9 py-4 text-xs font-bold uppercase tracking-widest text-[var(--cp-secondary)] transition-colors duration-300 hover:bg-[var(--cp-primary)]/10"
              >
                Learn More
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Phase 2 — benefits, revealed one by one in the same slot as the pin continues. */}
          <div
            ref={benefitsContainerRef}
            className="absolute inset-0 flex flex-col justify-center gap-3 opacity-0 sm:gap-4 lg:gap-5"
          >
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[var(--cp-primary)]">
              Why It Matters
            </p>
            {BENEFITS.map((benefit, i) => {
              const Icon = ICONS[benefit.icon];
              return (
                <div
                  key={benefit.key}
                  ref={(el) => {
                    benefitItemsRef.current[i] = el;
                  }}
                  className="flex items-start gap-4 opacity-0"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--cp-primary)]/15 sm:h-10 sm:w-10 lg:h-11 lg:w-11">
                    <Icon className="h-4 w-4 text-[var(--cp-primary)] sm:h-5 sm:w-5" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-[var(--cp-secondary)]">
                      {benefit.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--cp-secondary)]/70">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative flex h-[30vh] items-center justify-center sm:h-[38vh] lg:h-[70vh]">
          {/* Glow behind jar — primary color only */}
          <motion.div
            style={{ x: glowX, y: glowY }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-[70%] w-[70%] rounded-full bg-[var(--cp-primary)]/25 blur-3xl"
          />
          <Hero3D progressRef={progressRef} className="relative z-10 h-full w-full" />
        </div>
      </div>
    </section>
  );
}
