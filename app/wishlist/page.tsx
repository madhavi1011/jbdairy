"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Trash2, ArrowRight, Star, Check, ArrowLeft, Sparkles } from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import type { Product } from "@/lib/products-data";

export default function WishlistPage() {
  const router = useRouter();
  const { wishlist, addToCart, toggleWishlist, isInCart } = useStore();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleMoveToCart = (product: Product) => {
    if (!isInCart(product.id)) {
      addToCart(product);
    }
    toggleWishlist(product);
    showToast(`'${product.name}' moved to your Cart! 🛒`);
  };

  const handleRemove = (product: Product) => {
    toggleWishlist(product);
    showToast(`Removed '${product.name}' from Saved Products.`);
  };

  return (
    <div className="min-h-screen bg-[var(--cp-bg)] pt-20 pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Toast Alert */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-24 right-6 z-[100] rounded-2xl bg-[var(--cp-secondary)] px-5 py-3 text-xs font-bold text-white shadow-xl flex items-center gap-2 border border-white/20"
            >
              <Sparkles className="h-4 w-4 text-[var(--cp-primary)]" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Header */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              onClick={() => router.back()}
              className="mb-2 flex items-center gap-1 text-xs font-semibold text-[var(--cp-secondary)]/70 hover:text-[var(--cp-primary)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
            <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[var(--cp-secondary)] flex items-center gap-2.5 sm:gap-3">
              <Heart className="h-6 w-6 sm:h-7 sm:w-7 text-[var(--cp-primary)] fill-[var(--cp-primary)]" />
              Saved Products ({wishlist.length})
            </h1>
          </div>
          {wishlist.length > 0 && (
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-bold text-[var(--cp-primary)] hover:underline"
            >
              Explore More Products <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {wishlist.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto flex flex-col items-center justify-center rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-white/70 p-8 sm:p-12 text-center shadow-sm max-w-2xl my-8 sm:my-12"
          >
            <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[var(--cp-primary)]/10 text-[var(--cp-primary)] mb-4 sm:mb-6">
              <Heart className="h-8 w-8 sm:h-10 sm:w-10 stroke-[1.5]" />
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[var(--cp-secondary)]">No saved products yet</h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--cp-secondary)]/70 max-w-sm">
              Tap the heart icon on any product to save it here for later.
            </p>
            <Link
              href="/products"
              className="mt-6 sm:mt-8 rounded-full bg-[var(--cp-primary)] px-6 py-3 sm:px-8 sm:py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all hover:scale-105"
            >
              Explore Products
            </Link>
          </motion.div>
        ) : (
          /* Saved Products Grid: 2 Columns on Mobile */
          <div className="grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {wishlist.map((product) => {
                const inCart = isInCart(product.id);
                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-[2rem] border border-[var(--cp-secondary)]/10 bg-white p-3 sm:p-5 shadow-sm transition-all hover:shadow-xl hover:border-[var(--cp-primary)]/30"
                  >
                    {/* Top Image & Remove Icon */}
                    <div>
                      <div className="relative mb-2.5 sm:mb-4 aspect-square w-full overflow-hidden rounded-xl sm:rounded-2xl bg-[var(--cp-primary)]/[0.04] p-2 sm:p-6 flex items-center justify-center">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover rounded-lg sm:rounded-xl transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <ShoppingBag className="h-12 w-12 sm:h-20 sm:w-20 text-[var(--cp-primary)]/40" />
                        )}

                        {/* Category Badge */}
                        <span className="absolute left-2 top-2 sm:left-3 sm:top-3 z-10 rounded-full bg-[var(--cp-primary)]/15 px-2 py-0.5 sm:px-3 sm:py-1 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-[var(--cp-primary)] backdrop-blur-md">
                          {product.category}
                        </span>
                      </div>

                      {/* Name & Tagline */}
                      <Link href={`/product/${product.id}`} className="block group-hover:text-[var(--cp-primary)] transition-colors">
                        <h3 className="font-heading text-xs sm:text-lg font-bold text-[var(--cp-secondary)] line-clamp-1">
                          {product.name}
                        </h3>
                      </Link>

                      {product.tagline && (
                        <p className="mt-0.5 text-[10px] sm:text-xs font-semibold text-[var(--cp-primary)] line-clamp-1">
                          {product.tagline}
                        </p>
                      )}

                      {/* Rating */}
                      <div className="mt-1.5 sm:mt-2 flex items-center gap-1 text-amber-500 text-[10px] sm:text-xs">
                        <div className="flex fill-current">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="font-bold text-[var(--cp-secondary)]">{product.rating.toFixed(1)}</span>
                      </div>

                      {/* Price */}
                      <div className="mt-2 sm:mt-3 flex items-baseline gap-1 sm:gap-2">
                        <span className="font-heading text-sm sm:text-2xl font-bold text-[var(--cp-secondary)]">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[10px] sm:text-xs text-[var(--cp-secondary)]/40 line-through">
                            ₹{product.originalPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons: Move to Cart & Remove */}
                    <div className="mt-3 sm:mt-6 grid grid-cols-2 gap-1.5 sm:gap-2 pt-2.5 sm:pt-3 border-t border-[var(--cp-secondary)]/10">

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => handleRemove(product)}
                        className="flex h-9 sm:h-11 items-center justify-center gap-1 rounded-full border border-red-200 bg-red-50/50 text-[9px] sm:text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-500 hover:text-white transition-colors"
                      >
                        <Trash2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                        <span className="truncate">Remove</span>
                      </button>

                      {/* Move to Cart Button */}
                      <button
                        type="button"
                        disabled={product.soldOut}
                        onClick={() => handleMoveToCart(product)}
                        className="flex h-9 sm:h-11 items-center justify-center gap-1 rounded-full bg-[var(--cp-primary)] text-[9px] sm:text-xs font-bold uppercase tracking-wider text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all disabled:opacity-60"
                      >
                        <ShoppingBag className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                        <span className="truncate">Cart</span>
                      </button>

                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

      </div>
    </div>
  );
}
