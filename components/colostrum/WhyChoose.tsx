"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { TIMELINE_STEPS } from "./lib/data";

export function WhyChoose() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dotRefs = useRef<Array<HTMLDivElement | null>>([]);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    const stepCount = TIMELINE_STEPS.length;

    // Line must run exactly from the first dot's center to the last dot's center — not
    // the container's padded edges — so it visually stops right on the final point.
    const measureLine = () => {
      const firstDot = dotRefs.current[0];
      const lastDot = dotRefs.current[stepCount - 1];
      if (!firstDot || !lastDot) return;

      const listRect = list.getBoundingClientRect();
      const firstRect = firstDot.getBoundingClientRect();
      const lastRect = lastDot.getBoundingClientRect();

      const top = firstRect.top + firstRect.height / 2 - listRect.top;
      const bottom = lastRect.top + lastRect.height / 2 - listRect.top;

      gsap.set([trackRef.current, fillRef.current], { top, height: bottom - top });
    };

    const ctx = gsap.context(() => {
      measureLine();
      gsap.set(fillRef.current, { scaleY: 0, transformOrigin: "top" });
      dotRefs.current.forEach((dot) => gsap.set(dot, { scale: 0.7, opacity: 0.35 }));
      stepRefs.current.forEach((step) => gsap.set(step, { opacity: 0.35 }));

      ScrollTrigger.create({
        trigger: section,
        // No pin — the section scrolls with the page like normal; the line just fills
        // in step as it passes through the viewport.
        start: "top 75%",
        end: "bottom 55%",
        scrub: true,
        onRefresh: measureLine,
        onUpdate: (self) => {
          // Live, scroll-locked: the fill's scale tracks scroll position exactly, so it
          // grows downward as you scroll and retreats just as directly on scroll-up.
          gsap.set(fillRef.current, { scaleY: self.progress });

          stepRefs.current.forEach((step, i) => {
            const threshold = i / (stepCount - 1);
            const active = self.progress >= threshold - 0.02;
            gsap.to(step, { opacity: active ? 1 : 0.35, duration: 0.3, overwrite: "auto" });
            gsap.to(dotRefs.current[i], {
              scale: active ? 1 : 0.7,
              opacity: active ? 1 : 0.35,
              backgroundColor: active ? "var(--cp-primary)" : "var(--cp-secondary)",
              duration: 0.3,
              overwrite: "auto",
            });
          });
        },
      });

      window.addEventListener("resize", measureLine);
    }, section);

    return () => {
      window.removeEventListener("resize", measureLine);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="relative flex min-h-0 w-full items-center overflow-hidden bg-[var(--cp-bg)] px-6 py-16 sm:px-10 sm:py-20 lg:px-20 lg:py-28 lg:min-h-svh"
    >
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-16 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[var(--cp-primary)]">
            From Farm To Jar
          </p>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-[var(--cp-secondary)] sm:text-5xl">
            Why Choose Us
          </h2>
        </div>

        <div ref={listRef} className="relative flex flex-col gap-y-12 md:gap-y-16">
          {/* Track (static, dim) — left-aligned under the dots on mobile, centered on desktop */}
          <div
            ref={trackRef}
            className="absolute left-2 w-px bg-[var(--cp-secondary)]/15 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Fill (live, scroll-linked) */}
          <div
            ref={fillRef}
            className="absolute left-2 w-px bg-[var(--cp-primary)] md:left-1/2 md:-translate-x-1/2"
          />

          {TIMELINE_STEPS.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div
                key={step.key}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className="relative pl-10 md:flex md:items-center md:gap-0 md:pl-0"
              >
                <div className={`hidden md:block md:flex-1 md:pr-10 ${isLeft ? "text-right" : "opacity-0"}`}>
                  {isLeft && (
                    <>
                      <h3 className="font-heading text-2xl font-semibold text-[var(--cp-secondary)]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--cp-secondary)]/70">{step.description}</p>
                    </>
                  )}
                </div>

                <div
                  ref={(el) => {
                    dotRefs.current[i] = el;
                  }}
                  className="absolute left-0 top-1 z-10 h-4 w-4 shrink-0 rounded-full md:static md:top-auto"
                  style={{ backgroundColor: "var(--cp-secondary)" }}
                />

                <div className={`hidden md:block md:flex-1 md:pl-10 ${!isLeft ? "" : "opacity-0"}`}>
                  {!isLeft && (
                    <>
                      <h3 className="font-heading text-2xl font-semibold text-[var(--cp-secondary)]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--cp-secondary)]/70">{step.description}</p>
                    </>
                  )}
                </div>

                <div className="md:hidden">
                  <h3 className="font-heading text-xl font-semibold text-[var(--cp-secondary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--cp-secondary)]/70">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
