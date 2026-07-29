"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ABOUT_STATS } from "./lib/data";

export function AboutUs() {
  return (
    <section id="about-us" className="relative bg-[var(--cp-bg)] px-4 pt-20 pb-8 sm:px-10 sm:py-20 lg:px-20 lg:py-28">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:gap-14 lg:flex-row lg:items-stretch">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex aspect-square w-full max-w-xs sm:max-w-md shrink-0 items-center justify-center overflow-hidden rounded-3xl sm:rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.05] shadow-[0_10px_30px_-18px_rgba(129,89,0,0.35)] lg:max-w-none lg:w-[45%]"
        >
          <div className="absolute h-[60%] w-[60%] rounded-full bg-[var(--cp-primary)]/20 blur-3xl" />
          <div className="relative z-10 h-full w-full">
            <Image 
              src="/about.png" 
              alt="About Jay Bhavani Dairy" 
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        <div className="flex flex-1 flex-col justify-center text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.35em] text-[var(--cp-primary)]"
          >
            About Us
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 sm:mt-4 font-heading text-2xl font-semibold text-[var(--cp-secondary)] sm:text-4xl"
          >
            Crafted With Care, Backed By Science
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-3 max-w-xl text-xs sm:text-base text-[var(--cp-secondary)]/70 lg:mx-0 leading-relaxed"
          >
            We started with one promise — pure, honest colostrum, sourced with
            respect for the animal and verified by science. Every jar is
            traced back to healthy, grass-fed cows and cold-processed to keep
            every antibody intact, so what reaches your table is exactly what
            nature made.
          </motion.p>

          <div className="mt-6 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-4">
            {ABOUT_STATS.map((stat, i) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.24 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-0.5 lg:items-start"
              >
                <p className="font-heading text-xl sm:text-2xl font-semibold text-[var(--cp-secondary)]">
                  {stat.value}
                </p>
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[var(--cp-secondary)]/60">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
