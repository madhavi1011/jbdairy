import type { Metadata } from "next";
import { LenisProvider } from "@/components/colostrum/LenisProvider";
import { Navbar } from "@/components/colostrum/Navbar";
import { Hero } from "@/components/colostrum/Hero";
import { BenefitsSection } from "@/components/colostrum/BenefitsSection";
import { WhyChoose } from "@/components/colostrum/WhyChoose";
import { FaqSection } from "@/components/colostrum/FaqSection";
import { Footer } from "@/components/colostrum/Footer";

export const metadata: Metadata = {
  title: "Pure Cow Colostrum Milk Powder | Jay Bhavani Dairy",
  description:
    "Premium, natural Cow Colostrum Milk Powder & Dairy Products - immune support, fresh quality, and transparent sourcing.",
};

export default async function Home() {
  return (
    <LenisProvider>
      <div className="colostrum-premium relative bg-[var(--cp-bg)] pb-32 lg:pb-0">
        <Navbar />
        <main>
          {/* 1. Hero Section */}
          <Hero />

          {/* 2. Why It Matters */}
          <BenefitsSection />

          {/* 3. Why Choose Us (Includes 4 Trust Badges, Featured Product, Categories, Offers, & Instagram Feed) */}
          <WhyChoose />

          {/* 4. Frequently Asked Questions (FAQ) */}
          <FaqSection />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
