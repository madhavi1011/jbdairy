import type { Metadata } from "next";
import { AboutUs } from "@/components/colostrum/AboutUs";
import { ShieldCheck, Heart, Award, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Jay Bhavani Dairy",
  description:
    "Learn about Jay Bhavani Dairy's legacy of 100% pure cow colostrum, ethically sourced from grass-fed cows and cold-processed for natural immunity.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "100% Pure Sourcing",
    description: "Harvested exclusively from the first golden hours of calving with complete laboratory purity certification.",
  },
  {
    icon: Heart,
    title: "Ethical & Cruelty-Free",
    description: "Sourced from happy, grass-fed desi cows ensuring the calf always receives first feed.",
  },
  {
    icon: Award,
    title: "Cold-Processed Quality",
    description: "Advanced low-temperature bio-preservation technique keeping immunoglobulins (IgG) 100% bioactive.",
  },
  {
    icon: Sparkles,
    title: "Zero Preservatives",
    description: "Completely natural powder and fresh dairy with zero added sugars, artificial colors, or chemicals.",
  },
];

export default function AboutPage() {
  return (
    <div className="colostrum-premium relative bg-[var(--cp-bg)] min-h-screen flex flex-col justify-between">
      <main className="flex-1 pb-16">
        {/* Main About Us Component */}
        <AboutUs />

        {/* Core Values Section */}
        <section className="px-4 py-8 sm:px-10 sm:py-16 lg:px-20 bg-[var(--cp-bg)] border-t border-[var(--cp-secondary)]/10">
          <div className="mx-auto max-w-7xl">
            <div className="text-center mb-6 sm:mb-12">
              <h2 className="font-heading text-3xl font-semibold text-[var(--cp-secondary)] sm:text-4xl">
                Our Core Purity Values
              </h2>
              <p className="mt-2 text-sm text-[var(--cp-secondary)]/70">
                Why thousands of families trust Jay Bhavani Dairy every single day.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {VALUES.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl sm:rounded-3xl border border-[var(--cp-secondary)]/15 bg-[var(--cp-bg)] p-4 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-[var(--cp-primary)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[var(--cp-primary)]/10 text-[var(--cp-primary)] mb-3 sm:mb-4">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <h3 className="font-heading text-sm sm:text-xl font-bold text-[var(--cp-secondary)] leading-snug">
                        {val.title}
                      </h3>
                      <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs text-[var(--cp-secondary)]/70 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
