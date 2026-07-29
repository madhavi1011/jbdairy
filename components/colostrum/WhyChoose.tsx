"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FeaturedProduct } from "./FeaturedProduct";
import { CategoriesSection } from "./CategoriesSection";
import { OffersSection } from "./OffersSection";
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Award,
  Mail,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Heart,
} from "lucide-react";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// Why Choose Us Core Feature Cards
const WHY_CHOOSE_FEATURES = [
  {
    id: "free-shipping",
    icon: Truck,
    title: "Free Shipping",
    tagline: "Express & Reliable Delivery",
    description:
      "Complimentary express shipping on all orders over ₹499. Carefully packaged and delivered fresh directly to your doorstep anywhere across India.",
    highlights: ["Free on orders ₹499+", "Express dispatch", "Real-time tracking"],
    badge: "Fast Delivery",
  },
  {
    id: "secure-payment",
    icon: ShieldCheck,
    title: "Secure Payment",
    tagline: "100% Encrypted Transactions",
    description: "Your financial safety is guaranteed. We process transactions via top-tier 256-bit encrypted gateways with UPI, Cards, NetBanking & COD.",
    highlights: ["256-Bit SSL", "UPI, Cards & NetBanking", "Cash on Delivery"],
    badge: "100% Safe",
  },
  {
    id: "easy-returns",
    icon: RotateCcw,
    title: "Easy Returns",
    tagline: "Hassle-Free Satisfaction Guarantee",
    description: "Not completely satisfied with your order? Enjoy our seamless 7-day return and replacement policy with instant customer assistance.",
    highlights: ["7-Day returns", "Instant refund support", "Zero hassle process"],
    badge: "Buyer Protection",
  },
  {
    id: "quality-guarantee",
    icon: Award,
    title: "Quality Guarantee",
    tagline: "100% Pure & Lab Verified",
    description: "Sourced from grass-fed cows within the first golden hours. Cold-processed and lab-tested for peak IgG antibody potency with no preservatives.",
    highlights: ["100% Pure Colostrum", "Lab-tested for IgG", "Zero additives"],
    badge: "Certified Pure",
  },
];

// Instagram Feed Mock Data
const INSTAGRAM_POSTS = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=600&q=80",
    likes: "1.4k",
    comments: "84",
    caption: "Golden morning ritual with Jay Bhavani Pure Cow Colostrum. 🥛✨",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=600&q=80",
    likes: "2.1k",
    comments: "142",
    caption: "Straight from grass-fed cows on pristine pastures. Pure goodness! 🌿🐄",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80",
    likes: "980",
    comments: "67",
    caption: "Boost your natural immunity every single day with rich antibodies. 💪",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80",
    likes: "1.8k",
    comments: "105",
    caption: "Fresh batches packed in air-tight luxury jars ready for your family! 📦❤️",
  },
];

export function WhyChoose() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail("");
    }, 800);
  };

  return (
    <section id="why-choose-us" className="relative w-full bg-[var(--cp-bg)] px-4 py-10 sm:px-10 sm:py-20 border-t border-[var(--cp-secondary)]/10">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-8 sm:mb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--cp-primary)]/30 bg-[var(--cp-primary)]/10 px-3.5 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[var(--cp-primary)]">
            <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            The Jay Bhavani Standard
          </div>
          <h2 className="mt-2.5 sm:mt-4 font-heading text-3xl font-semibold text-[var(--cp-secondary)] sm:text-5xl lg:text-6xl">
            Why Choose Us
          </h2>
          <p className="mx-auto mt-2 sm:mt-4 max-w-2xl text-xs sm:text-lg text-[var(--cp-secondary)]/70">
            We prioritize purity, security, and exceptional service to bring you India's finest cold-processed cow colostrum.
          </p>
        </div>

        {/* 1. Core Trust Feature Cards Grid (2 Columns on Mobile, 4 Columns on Desktop) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {WHY_CHOOSE_FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[var(--cp-secondary)]/15 bg-[var(--cp-bg)] p-4 sm:p-7 backdrop-blur-sm transition-all duration-300 hover:border-[var(--cp-primary)] hover:shadow-xl hover:shadow-[var(--cp-primary)]/10"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div className="flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-[var(--cp-primary)]/10 text-[var(--cp-primary)] transition-colors duration-300 group-hover:bg-[var(--cp-primary)] group-hover:text-white shrink-0">
                      <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
                    </div>
                    <span className="rounded-full bg-[var(--cp-secondary)]/10 px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px] font-semibold text-[var(--cp-secondary)] group-hover:bg-[var(--cp-primary)]/10 group-hover:text-[var(--cp-primary)] truncate max-w-full">
                      {feature.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="mt-3 sm:mt-6 font-heading text-base sm:text-2xl font-semibold text-[var(--cp-secondary)] group-hover:text-[var(--cp-primary)] leading-snug">
                    {feature.title}
                  </h3>
                  <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs font-semibold text-[var(--cp-primary)]">
                    {feature.tagline}
                  </p>

                  {/* Description */}
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-[var(--cp-secondary)]/70 leading-relaxed line-clamp-4 sm:line-clamp-none">
                    {feature.description}
                  </p>
                </div>

                {/* Bullet Highlights */}
                <div className="mt-4 sm:mt-6 border-t border-[var(--cp-secondary)]/10 pt-3 sm:pt-4">
                  <ul className="flex flex-col gap-1.5 sm:gap-2">
                    {feature.highlights.map((item, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-[var(--cp-secondary)]/80">
                        <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[var(--cp-primary)] shrink-0" />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Featured Product Section */}
        <div className="mt-8 sm:mt-20">
          <FeaturedProduct />
        </div>

        {/* Product Categories Section */}
        <div className="mt-8 sm:mt-20">
          <CategoriesSection />
        </div>

        {/* Offers & Deals Section (Placed Right Below Categories) */}
        <div className="mt-8 sm:mt-20">
          <OffersSection />
        </div>

        {/* 2. Instagram Feed (Optional) */}
        <div className="mt-10 sm:mt-24 rounded-3xl border border-[var(--cp-secondary)]/15 bg-white/40 p-4 sm:p-12 backdrop-blur-md">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--cp-primary)]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--cp-primary)]">
                <InstagramIcon className="h-4 w-4" />
                Instagram Feed
              </div>
              <h3 className="mt-3 font-heading text-3xl font-semibold text-[var(--cp-secondary)] sm:text-4xl">
                Follow Us On Instagram
              </h3>
              <p className="mt-2 text-sm text-[var(--cp-secondary)]/70">
                Join our community <span className="font-semibold text-[var(--cp-primary)]">@jaybhavanidairy</span> and stay updated with wellness insights.
              </p>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--cp-secondary)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[var(--cp-primary)] hover:shadow-lg"
            >
              <InstagramIcon className="h-4 w-4" />
              Follow @jaybhavanidairy
            </a>
          </div>

          {/* Instagram Photos Grid */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {INSTAGRAM_POSTS.map((post) => (
              <motion.div
                key={post.id}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-square overflow-hidden rounded-2xl bg-[var(--cp-secondary)]/10"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col justify-between bg-black/60 p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex justify-end">
                    <InstagramIcon className="h-5 w-5 text-white/90" />
                  </div>
                  <div>
                    <div className="flex items-center gap-4 text-xs font-bold">
                      <span className="flex items-center gap-1">
                        <Heart className="h-4 w-4 fill-white text-white" />
                        {post.likes}
                      </span>
                    </div>
                    <p className="mt-2 text-xs line-clamp-2 text-white/90 font-light">
                      {post.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
