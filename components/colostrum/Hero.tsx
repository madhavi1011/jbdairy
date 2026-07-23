"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { useLenisContext } from "./LenisProvider";
import { useStore } from "@/contexts/StoreContext";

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
  const { scrollTo } = useLenisContext();
  const { introFinished, setIntroFinished } = useStore();

  return (
    <section
      id="home"
      className="relative flex min-h-[90svh] sm:min-h-0 sm:h-svh py-24 sm:py-0 w-full items-center overflow-hidden px-6 sm:px-10 lg:px-20"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          src="/loadvid.mp4"
          autoPlay
          muted
          playsInline
          onEnded={() => setIntroFinished(true)}
          onError={() => setIntroFinished(true)}
          className="h-full w-full object-cover"
        />
        {/* Fallback backgrounds just in case video doesn't load */}
        <div 
          className="absolute inset-0 -z-10 hidden sm:block bg-cover bg-center"
          style={{ backgroundImage: "url('/bgimage2.png')" }}
        />
        <div 
          className="absolute inset-0 -z-10 block sm:hidden bg-cover bg-center"
          style={{ backgroundImage: "url('/mbg.png')" }}
        />
      </div>

      {/* Overlay to ensure text remains readable */}
      <div className="absolute inset-0 z-0 bg-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={introFinished ? "visible" : "hidden"}
          className="flex flex-col justify-center text-left drop-shadow-[0_6px_16px_rgba(92,58,33,0.95)]"
        >
          <motion.span
            variants={itemVariants}
            className="mb-6 inline-flex w-fit items-center rounded-full border border-white/50 bg-black/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-white backdrop-blur-md"
          >
            100% Natural
          </motion.span>

          <h1 className="font-heading text-4xl font-semibold leading-[1.04] text-white drop-shadow-[0_4px_16px_rgba(92,58,33,0.95)] sm:text-5xl md:text-6xl lg:text-7xl">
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
            className="mt-6 max-w-md text-base text-white/95 drop-shadow-[0_2px_8px_rgba(92,58,33,0.95)] sm:text-lg font-medium"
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
              className="flex items-center justify-center rounded-full border border-white/70 bg-black/10 px-9 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:bg-white/20"
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
