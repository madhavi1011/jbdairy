"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Only 3 exact categories for Jay Bhavani Dairy
const CATEGORIES = [
  {
    id: "colostrum-powder",
    name: "Colostrum Powder",
    image: "/powder.png",
    href: "/products?category=Colostrum+Powder",
  },
  {
    id: "colostrum-milk",
    name: "Colostrum Milk",
    image: "/bottle.png",
    href: "/products?category=Colostrum+Milk",
  },
  {
    id: "sweet",
    name: "Sweet",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    href: "/products?category=Sweet",
  },
];

export function CategoriesSection() {
  return (
    <section id="categories" className="relative w-full bg-[var(--cp-bg)] px-4 py-8 sm:px-10 sm:py-16 border-t border-[var(--cp-secondary)]/10">
      <div className="mx-auto max-w-7xl">
        {/* 1. Shop by Category Header */}
        <div className="mb-6 sm:mb-10 text-center md:text-left">
          <h2 className="font-heading text-3xl font-semibold text-[var(--cp-secondary)] sm:text-4xl lg:text-5xl">
            Shop by Category
          </h2>
        </div>

        {/* MOBILE VIEW: 3 Round Circular Categories Evenly Spaced in 1 Row (<sm) */}
        <div className="grid grid-cols-3 gap-2 sm:hidden py-1 text-center justify-items-center">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="flex flex-col items-center gap-2 group text-center w-full"
            >
              <div className="relative h-20 w-20 rounded-full p-0.5 border-2 border-[var(--cp-primary)] bg-white shadow-md transition-transform duration-300 active:scale-95 group-hover:scale-105 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <span className="text-[11px] font-bold text-[var(--cp-secondary)] leading-tight group-hover:text-[var(--cp-primary)]">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>

        {/* DESKTOP VIEW: 3-Column Card Grid (>=sm - Untouched) */}
        <div className="hidden sm:grid grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-[var(--cp-secondary)]/15 bg-white/70 shadow-sm transition-all duration-500 hover:border-[var(--cp-primary)] hover:shadow-xl"
            >
              <Link href={cat.href} className="block">
                {/* Category Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--cp-secondary)]/10">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Category Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <h3 className="font-heading text-xl font-bold text-white drop-shadow-md">
                      {cat.name}
                    </h3>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors group-hover:bg-[var(--cp-primary)]">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
