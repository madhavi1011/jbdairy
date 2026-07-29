"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Star, ShoppingBag, ShieldCheck, Zap, ArrowRight, CheckCircle2, Flame, Sparkles, TrendingUp } from "lucide-react";
import { useStore } from "@/contexts/StoreContext";

// Featured Products Categories & Data
const FEATURED_CATEGORIES = [
  {
    id: "best-seller",
    tabLabel: "Best Seller",
    icon: Flame,
    badge: "Best Seller",
    name: "Pure Cow Colostrum Milk Powder (250g)",
    price: 1499,
    originalPrice: 1899,
    discountPercent: "21% OFF",
    rating: 4.9,
    reviewsCount: 328,
    image: "/bottle.png",
    description:
      "Harvested exclusively from the first golden hours of calving. Rich in naturally occurring immunoglobulins (IgG), protein, and growth factors to fuel your daily immune defense and vitality.",
    highlights: [
      "High IgG Potency (Lab Verified)",
      "100% Natural & Cold Processed",
      "Zero Added Sugars or Preservatives",
      "Sourced from Grass-Fed Desi Cows",
    ],
  },
  {
    id: "new-arrival",
    tabLabel: "New Arrival",
    icon: Sparkles,
    badge: "New Arrival",
    name: "Pure A2 Desi Cow Ghee (500ml Glass Jar)",
    price: 850,
    originalPrice: 1050,
    discountPercent: "19% OFF",
    rating: 5.0,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1648412615569-424a1b0bd218?auto=format&fit=crop&w=600&q=80",
    description:
      "Crafted using the traditional Vedic Bilona method from grass-fed A2 Gir cow milk. Known for its rich golden granular texture, divine aroma, and deep digestive nourishment.",
    highlights: [
      "Vedic Bilona Churned Method",
      "100% Pure A2 Desi Cow Milk",
      "Rich Granular Texture & Divine Aroma",
      "Supports Gut Health & Immunity",
    ],
  },
  {
    id: "trending-product",
    tabLabel: "Trending Product",
    icon: TrendingUp,
    badge: "Trending",
    name: "Premium Kesar Pista Shrikhand (400g Pack)",
    price: 250,
    originalPrice: 320,
    discountPercent: "22% OFF",
    rating: 4.8,
    reviewsCount: 215,
    image: "https://images.unsplash.com/photo-1579543886561-125959da49e0?auto=format&fit=crop&w=600&q=80",
    description:
      "A rich, creamy dessert made from fresh strained curd, infused with pure Kashmiri saffron (Kesar), crunchy pistachios, and aromatic cardamom. A festive treat for every family.",
    highlights: [
      "Real Kashmiri Saffron & Pistachios",
      "Handcrafted Strained Creamy Curd",
      "No Artificial Flavoring or Colors",
      "Freshly Made Daily in Small Batches",
    ],
  },
];

export function FeaturedProduct() {
  const { addToCart } = useStore();
  const [activeTabId, setActiveTabId] = useState("best-seller");
  const [added, setAdded] = useState(false);

  const activeProduct = FEATURED_CATEGORIES.find((cat) => cat.id === activeTabId) || FEATURED_CATEGORIES[0];

  const handleAddToCart = () => {
    addToCart({
      id: activeProduct.id,
      name: activeProduct.name,
      price: activeProduct.price,
      description: activeProduct.description,
      category: activeProduct.tabLabel,
      imageColor: "from-amber-200 to-amber-400",
      image: activeProduct.image,
      rating: activeProduct.rating,
      reviews: activeProduct.reviewsCount,
      ingredients: [],
      soldOut: false,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section id="featured-product" className="relative w-full bg-[var(--cp-bg)] px-6 py-20 sm:px-10 lg:px-20 border-t border-[var(--cp-secondary)]/10">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--cp-primary)]/30 bg-[var(--cp-primary)]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[var(--cp-primary)]">
            <Zap className="h-3.5 w-3.5" />
            Curated Showcase
          </div>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-[var(--cp-secondary)] sm:text-5xl">
            Featured Products
          </h2>
          <p className="mt-2 text-sm text-[var(--cp-secondary)]/70">
            Explore our highest rated formulations sorted by popularity, fresh arrivals, and trending favorites.
          </p>

          {/* Interactive Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {FEATURED_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeTabId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTabId(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? "bg-[var(--cp-primary)] text-white shadow-lg shadow-[var(--cp-primary)]/20 scale-105"
                      : "bg-white/60 border border-[var(--cp-secondary)]/15 text-[var(--cp-secondary)] hover:bg-white hover:border-[var(--cp-primary)]/40"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-[var(--cp-primary)]"}`} />
                  {cat.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Card Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden rounded-3xl border border-[var(--cp-secondary)]/15 bg-[var(--cp-bg)] p-4 sm:p-12 backdrop-blur-md shadow-xl"
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
              
              {/* Left Image Column */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  transition={{ duration: 0.4 }}
                  className="relative flex aspect-[4/3] sm:aspect-square w-full max-w-sm items-center justify-center rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[var(--cp-primary)]/10 to-[var(--cp-secondary)]/10 p-4 sm:p-8 shadow-inner overflow-hidden"
                >
                  <div className="absolute h-32 w-32 sm:h-48 sm:w-48 rounded-full bg-[var(--cp-primary)]/20 blur-2xl sm:blur-3xl" />
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className="relative z-10 h-auto max-h-40 sm:max-h-72 w-auto object-contain drop-shadow-2xl rounded-2xl"
                  />
                  <span className="absolute top-3 left-3 sm:top-4 sm:left-4 rounded-full bg-[var(--cp-primary)] px-2.5 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                    {activeProduct.badge}
                  </span>
                </motion.div>
              </div>

              {/* Right Details Column */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                {/* Rating */}
                <div className="flex items-center gap-2 text-xs font-bold text-amber-600">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span>{activeProduct.rating}</span>
                  <span className="text-[var(--cp-secondary)]/50">({activeProduct.reviewsCount} reviews)</span>
                </div>

                {/* Title */}
                <h3 className="mt-2 sm:mt-3 font-heading text-xl sm:text-4xl font-bold text-[var(--cp-secondary)] leading-tight">
                  {activeProduct.name}
                </h3>

                {/* Pricing */}
                <div className="mt-2 sm:mt-4 flex items-baseline gap-2.5 sm:gap-3">
                  <span className="font-heading text-2xl sm:text-4xl font-bold text-[var(--cp-primary)]">
                    ₹{activeProduct.price}
                  </span>
                  <span className="text-sm sm:text-lg font-medium text-[var(--cp-secondary)]/40 line-through">
                    ₹{activeProduct.originalPrice}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-bold text-emerald-700">
                    Save {activeProduct.discountPercent}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-2 sm:mt-4 text-xs sm:text-sm text-[var(--cp-secondary)]/80 leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {activeProduct.description}
                </p>

                {/* Key Bullet Highlights (Desktop / Tablet view) */}
                <div className="mt-4 hidden sm:grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeProduct.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-[var(--cp-secondary)]">
                      <CheckCircle2 className="h-4 w-4 text-[var(--cp-primary)] shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-4 sm:mt-8 flex gap-2.5 sm:gap-4 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl sm:rounded-2xl bg-[var(--cp-primary)] px-4 py-3 sm:px-8 sm:py-4 text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-white shadow-lg transition-all duration-300 hover:bg-amber-600 active:scale-95 whitespace-nowrap"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    {added ? "Added!" : "Add To Cart"}
                  </button>

                  <a
                    href="/cart"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl sm:rounded-2xl border border-[var(--cp-secondary)]/20 bg-transparent px-4 py-3 sm:px-8 sm:py-4 text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-[var(--cp-secondary)] transition-all duration-300 hover:bg-[var(--cp-secondary)] hover:text-white whitespace-nowrap"
                  >
                    Buy Now
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </a>
                </div>

                {/* Trust Badge */}
                <div className="mt-4 sm:mt-6 flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-[var(--cp-secondary)]/60">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--cp-primary)]" />
                    100% Purity Certified
                  </span>
                  <span>•</span>
                  <span>Free Express Shipping</span>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
