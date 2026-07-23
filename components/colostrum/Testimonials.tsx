"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Review } from "@/lib/admin-data";

const AUTOPLAY_MS = 5000;

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<Review[]>([]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    fetch("/api/admin/reviews")
      .then((res) => (res.ok ? res.json() : []))
      .then((rows: Review[]) => setTestimonials(rows.filter((r) => r.showOn === "Homepage")))
      .catch(() => setTestimonials([]));
  }, []);

  useEffect(() => {
    if (paused || testimonials.length === 0) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, testimonials.length]);

  if (testimonials.length === 0) return null;

  const testimonial = testimonials[index];

  return (
    <section id="testimonials" className="relative bg-[var(--cp-bg)] px-6 py-16 sm:px-10 sm:py-20 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[var(--cp-primary)]">
            Loved By Many
          </p>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-[var(--cp-secondary)] sm:text-5xl">
            Testimonials
          </h2>
        </motion.div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative"
        >
          <div className="overflow-hidden rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.06] p-10 shadow-[0_20px_50px_-25px_rgba(129,89,0,0.4)] backdrop-blur-md sm:p-14">
            <Quote className="h-8 w-8 text-[var(--cp-primary)]/40" />

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mt-6 font-heading text-xl leading-relaxed text-[var(--cp-secondary)] sm:text-2xl">
                  "{testimonial.reviewText}"
                </p>

                <div className="mt-8 flex items-center gap-1 text-[var(--cp-primary)]">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="mt-4 font-heading text-base font-semibold text-[var(--cp-secondary)]">
                  {testimonial.author}
                </p>
                {testimonial.role && (
                  <p className="text-xs uppercase tracking-widest text-[var(--cp-secondary)]/60">
                    {testimonial.role}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--cp-primary)]/10 text-[var(--cp-secondary)] transition-transform hover:scale-110"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-[var(--cp-primary)]" : "w-1.5 bg-[var(--cp-secondary)]/25"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--cp-primary)]/10 text-[var(--cp-secondary)] transition-transform hover:scale-110"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
