"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Tag, Copy, Check, Gift, Clock, Sparkles, ArrowRight, Star, Quote, ChevronLeft, ChevronRight, MessageSquareQuote, ChevronDown, ChevronUp } from "lucide-react";

const OFFERS = [
  {
    id: "welcome10",
    code: "WELCOME10",
    discount: "10% OFF",
    title: "First Order Discount",
    description: "Get flat 10% discount on your first order of Jay Bhavani Pure Colostrum Powder.",
    validity: "Valid for new users",
    bgGradient: "from-amber-600 to-amber-700",
  },
  {
    id: "bundle20",
    code: "FAMILY20",
    discount: "20% OFF",
    title: "Family Super Saver Pack",
    description: "Buy 2 or more Colostrum jars and get an additional 20% instant discount at checkout.",
    validity: "On orders above ₹2,499",
    bgGradient: "from-[var(--cp-secondary)] to-[#5c3e00]",
  },
  {
    id: "freeship",
    code: "FREESHIP",
    discount: "FREE SHIPPING",
    title: "Free Express Delivery",
    description: "Complimentary express shipping across all states in India on orders over ₹499.",
    validity: "Automatic at checkout",
    bgGradient: "from-[var(--cp-primary)] to-amber-600",
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh Patel",
    role: "Verified Buyer • Ahmedabad",
    rating: 5,
    comment:
      "Jay Bhavani Cow Colostrum has completely transformed my daily immunity. My energy levels stay high all day, and the purity of this powder is incomparable to anything else in the market!",
    date: "2 days ago",
  },
  {
    id: 2,
    name: "Sunita Sharma",
    role: "Mother of Two • Jaipur",
    rating: 5,
    comment:
      "My entire family takes one scoop every morning. Great natural dairy taste and authentic packaging. We've noticed far fewer seasonal colds this monsoon season!",
    date: "1 week ago",
  },
  {
    id: 3,
    name: "Dr. Vikramaditya Joshi",
    role: "Ayurvedic Practitioner • Mumbai",
    rating: 5,
    comment:
      "I recommend Jay Bhavani Colostrum to all my wellness clients. Lab-tested IgG potency, 100% natural cold processing, and unadulterated grass-fed cow sourcing.",
    date: "3 weeks ago",
  },
];

export function OffersSection() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 28, seconds: 45 });
  const reviewScrollRef = useRef<HTMLDivElement>(null);

  // Live Timer Countdown Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const scrollReviews = (direction: "left" | "right") => {
    if (reviewScrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      reviewScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="offers" className="relative w-full bg-[var(--cp-bg)] px-4 py-10 sm:px-10 sm:py-20 border-t border-[var(--cp-secondary)]/10">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-6 sm:mb-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--cp-primary)]/30 bg-[var(--cp-primary)]/10 px-3.5 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[var(--cp-primary)]">
            <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            Special Deals & Promo Codes
          </div>
          <h2 className="mt-2.5 sm:mt-4 font-heading text-3xl font-semibold text-[var(--cp-secondary)] sm:text-5xl">
            Exclusive Offers
          </h2>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--cp-secondary)]/70">
            Use these promo codes at checkout to unlock instant discounts and savings.
          </p>
        </div>

        {/* 1. High-Converting Discount Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mb-8 sm:mb-16 overflow-hidden rounded-3xl border border-[var(--cp-primary)]/30 bg-gradient-to-r from-[var(--cp-secondary)] via-[#634500] to-[var(--cp-secondary)] p-5 text-white shadow-2xl sm:p-12 lg:p-14"
        >
          {/* Ambient Glows */}
          <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-[var(--cp-primary)]/20 blur-3xl pointer-events-none" />
          <div className="absolute -right-12 -bottom-12 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            
            {/* Banner Left Details */}
            <div className="lg:col-span-8 flex flex-col items-start text-left">
              {/* Badge & Timer */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cp-primary)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                  <Sparkles className="h-4 w-4" />
                  Limited Time Mega Sale
                </span>
                <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-mono font-bold text-amber-200 backdrop-blur-md border border-white/10">
                  <Clock className="h-3.5 w-3.5 text-amber-300" />
                  Ends in {String(timeLeft.hours).padStart(2, "0")}h : {String(timeLeft.minutes).padStart(2, "0")}m : {String(timeLeft.seconds).padStart(2, "0")}s
                </span>
              </div>

              {/* Main Banner Heading */}
              <h3 className="mt-6 font-heading text-4xl font-extrabold text-[var(--cp-bg)] sm:text-5xl lg:text-6xl leading-tight">
                FLAT 25% OFF <span className="text-amber-300 font-serif">FESTIVE DEAL</span>
              </h3>

              <p className="mt-3 max-w-xl text-sm text-[var(--cp-bg)]/80 sm:text-base leading-relaxed">
                Unlock instant 25% discount on all Pure Cow Colostrum Milk Powder packs & family bundles. Sourced fresh from grass-fed cows with 100% IgG guarantee.
              </p>

              {/* Code Box & CTA Row */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 w-full">
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-amber-300/60 bg-black/30 px-5 py-3.5 backdrop-blur-md gap-4 min-w-[220px]">
                  <div>
                    <p className="text-[9px] uppercase tracking-widest text-white/60 font-semibold">Promo Code</p>
                    <p className="font-mono text-base font-bold text-amber-300">FESTIVE25</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("FESTIVE25")}
                    className="flex items-center gap-1 rounded-xl bg-white/20 hover:bg-white/30 px-3 py-1.5 text-xs font-bold uppercase text-white backdrop-blur-md transition-all active:scale-95 border border-white/20"
                  >
                    {copiedCode === "FESTIVE25" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--cp-primary)] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-xl transition-all duration-300 hover:bg-amber-600 hover:shadow-amber-600/40 active:scale-95 whitespace-nowrap"
                >
                  Claim Discount Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Banner Right: 3 Offer Action Cards / Lines */}
            <div className="lg:col-span-4 flex flex-col justify-center gap-3 w-full max-w-sm mx-auto">
              {OFFERS.map((offer, idx) => (
                <button
                  key={offer.id}
                  type="button"
                  onClick={() => handleCopy(offer.code)}
                  className="group relative flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 p-3.5 sm:p-4 backdrop-blur-md shadow-xl transition-all duration-300 hover:bg-white/20 hover:border-amber-300/60 hover:scale-[1.02] active:scale-95 text-left w-full"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--cp-primary)] text-white shadow-md group-hover:bg-amber-500 transition-colors">
                      <Gift className="h-5 w-5 text-amber-200" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">{offer.discount}</span>
                        <span className="text-[10px] font-mono font-semibold bg-black/40 text-amber-200 px-2 py-0.5 rounded border border-amber-300/30">{offer.code}</span>
                      </div>
                      <p className="text-xs font-medium text-white/90 truncate max-w-[150px] sm:max-w-[190px] mt-0.5">
                        {offer.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex h-8 px-3 items-center justify-center rounded-xl bg-white/15 text-[10px] font-bold uppercase text-white backdrop-blur-sm border border-white/20 group-hover:bg-amber-500 group-hover:border-amber-400 transition-all shrink-0 ml-2">
                    {copiedCode === offer.code ? (
                      <span className="flex items-center gap-1 text-emerald-300 font-bold">
                        <Check className="h-3.5 w-3.5" /> Copied
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        Copy <Copy className="h-3 w-3 opacity-70" />
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>

          </div>
        </motion.div>

        {/* 3. Customer Testimonials Section */}
        <div className="mt-8 sm:mt-20 overflow-hidden rounded-3xl border border-[var(--cp-secondary)]/15 bg-white/80 p-4 sm:p-10 backdrop-blur-md shadow-xl">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[var(--cp-primary)]/10 px-3 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-[var(--cp-primary)]">
                <MessageSquareQuote className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Customer Testimonials
              </div>
              <h3 className="mt-2.5 sm:mt-4 font-heading text-2xl sm:text-4xl font-bold text-[var(--cp-secondary)]">
                What Our Customers Say
              </h3>
              <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[var(--cp-secondary)]/70">
                Trusted by over 10,000+ happy families across India for pure dairy wellness.
              </p>
            </div>

            {/* Horizontal Scroll Testimonial Cards Carousel */}
            <div className="relative mt-5 sm:mt-8">
              <div
                ref={reviewScrollRef}
                className="flex overflow-x-auto gap-4 sm:gap-6 snap-x snap-mandatory scrollbar-none py-2 px-1 scroll-smooth"
              >
                {TESTIMONIALS.map((review) => (
                  <motion.div
                    key={review.id}
                    whileHover={{ y: -4 }}
                    className="w-[270px] sm:w-[360px] shrink-0 snap-center rounded-2xl sm:rounded-3xl bg-[var(--cp-bg)] p-5 sm:p-8 shadow-sm border border-[var(--cp-secondary)]/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Quote className="h-5 w-5 sm:h-7 sm:w-7 text-[var(--cp-primary)] opacity-40" />
                        <div className="flex items-center gap-0.5">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-amber-500 text-amber-500" />
                          ))}
                        </div>
                      </div>

                      <p className="mt-3 font-heading text-xs sm:text-base font-medium text-[var(--cp-secondary)] leading-relaxed">
                        "{review.comment}"
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[var(--cp-secondary)]/10 pt-3 flex items-center justify-between">
                      <div>
                        <p className="font-heading text-xs sm:text-sm font-bold text-[var(--cp-secondary)]">
                          {review.name}
                        </p>
                        <p className="text-[10px] sm:text-xs text-[var(--cp-primary)] font-semibold">
                          {review.role}
                        </p>
                      </div>
                      <span className="text-[10px] sm:text-xs text-[var(--cp-secondary)]/50">
                        {review.date}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Left/Right Navigation Arrow Controls */}
              <div className="mt-4 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollReviews("left")}
                  aria-label="Previous review"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--cp-secondary)]/20 bg-white text-[var(--cp-secondary)] shadow-sm transition-all hover:bg-[var(--cp-primary)] hover:text-white active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReviews("right")}
                  aria-label="Next review"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--cp-secondary)]/20 bg-white text-[var(--cp-secondary)] shadow-sm transition-all hover:bg-[var(--cp-primary)] hover:text-white active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
