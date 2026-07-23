"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Eye, ShoppingBag, X, Star, PackageSearch } from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import type { Product } from "@/lib/products-data";
import { ProductCard } from "./ProductCard";

export function Products() {
  const router = useRouter();
  const { products, addToCart, toggleWishlist, isWishlisted, isInCart } = useStore();
  const [quickView, setQuickView] = useState<Product | null>(null);

  return (
    <section id="products" className="relative bg-[var(--cp-bg)] px-6 py-16 sm:px-10 sm:py-20 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[var(--cp-primary)]">
            The Range
          </p>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-[var(--cp-secondary)] sm:text-5xl">
            Choose Your Jar
          </h2>
        </motion.div>

        {products.length === 0 ? (
          <div className="mx-auto flex max-w-lg flex-col items-center rounded-[2rem] border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.04] px-8 py-16 text-center">
            <PackageSearch className="mb-4 h-10 w-10 text-[var(--cp-secondary)]/40" strokeWidth={1.5} />
            <h3 className="font-heading text-xl font-semibold text-[var(--cp-secondary)]">
              No products yet
            </h3>
            <p className="mt-2 text-sm text-[var(--cp-secondary)]/70">
              Check back soon — new jars are added here as they go live.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3">
            {products.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                onQuickView={setQuickView}
              />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {quickView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickView(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--cp-secondary)]/40 px-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-2xl grid-cols-1 gap-8 rounded-[2rem] bg-[var(--cp-bg)] p-8 shadow-2xl sm:grid-cols-2 sm:p-10"
            >
              <button
                type="button"
                onClick={() => setQuickView(null)}
                aria-label="Close quick view"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--cp-primary)]/10 text-[var(--cp-secondary)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center">
                {quickView.image ? (
                  <img
                    src={quickView.image}
                    alt={quickView.name}
                    className="h-56 w-56 rounded-2xl object-cover drop-shadow-xl"
                  />
                ) : (
                  <JarGraphic className="h-56 w-auto drop-shadow-xl" />
                )}
              </div>

              <div className="flex flex-col justify-center">
                <h3 className="font-heading text-2xl font-semibold text-[var(--cp-secondary)]">
                  {quickView.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--cp-secondary)]/70">
                  {quickView.description}
                </p>
                <p className="mt-4 font-heading text-2xl font-semibold text-[var(--cp-secondary)]">
                  ₹{quickView.price}
                </p>
                <button
                  type="button"
                  disabled={quickView.soldOut}
                  onClick={() => {
                    addToCart(quickView);
                    setQuickView(null);
                  }}
                  className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] disabled:opacity-60"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  {quickView.soldOut ? "Sold Out" : "Add To Cart"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
