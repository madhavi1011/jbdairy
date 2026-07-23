import type { Metadata } from "next";
import { LenisProvider } from "@/components/colostrum/LenisProvider";
import { Navbar } from "@/components/colostrum/Navbar";
import { Hero } from "@/components/colostrum/Hero";
import { BenefitsSection } from "@/components/colostrum/BenefitsSection";
import { AboutUs } from "@/components/colostrum/AboutUs";
import { WhyChoose } from "@/components/colostrum/WhyChoose";
import { Products } from "@/components/colostrum/Products";
import { Nutrition } from "@/components/colostrum/Nutrition";
import { Testimonials } from "@/components/colostrum/Testimonials";
import { FAQ } from "@/components/colostrum/FAQ";
import { Contact } from "@/components/colostrum/Contact";
import { Footer } from "@/components/colostrum/Footer";

export const metadata: Metadata = {
  title: "Pure Cow Colostrum Milk Powder | Colostrum",
  description:
    "Premium, natural Cow Colostrum Milk Powder - an immersive look at nutrition, sourcing and quality.",
};

export default function Home() {
  return (
    <LenisProvider>
      <div className="colostrum-premium relative bg-[var(--cp-bg)] pb-32 lg:pb-0">
        <Navbar />
        <main>
          <Hero />
          <BenefitsSection />
          <AboutUs />
          <WhyChoose />
          <Products />
          <Nutrition />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
