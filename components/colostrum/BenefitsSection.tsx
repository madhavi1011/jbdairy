"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Dumbbell, Leaf, Award, Sparkles, type LucideIcon } from "lucide-react";
import { BENEFITS, type Benefit } from "./lib/data";

const ICONS: Record<Benefit["icon"], LucideIcon> = {
  immunity: ShieldCheck,
  protein: Dumbbell,
  nutrition: Leaf,
  quality: Award,
  digestion: Sparkles,
};

export function BenefitsSection() {
  return (
    <section className="bg-[var(--cp-bg)] py-16 px-6 sm:px-10 lg:px-20 border-b border-[var(--cp-secondary)]/5">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 text-center md:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[var(--cp-primary)]">
            Why It Matters
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-[var(--cp-secondary)] sm:text-4xl">
            The Power of Colostrum
          </h2>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 lg:gap-12">
          {BENEFITS.map((benefit, i) => {
            const Icon = ICONS[benefit.icon];
            return (
              <motion.div
                key={benefit.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--cp-primary)]/15 lg:h-12 lg:w-12">
                  <Icon className="h-5 w-5 text-[var(--cp-primary)] lg:h-6 lg:w-6" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[var(--cp-secondary)]">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--cp-secondary)]/70 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
