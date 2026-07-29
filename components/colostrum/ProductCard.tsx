"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Star, Eye, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useStore } from "@/contexts/StoreContext";
import { JarGraphic } from "./JarGraphic";
import type { Product } from "@/lib/products-data";

interface ProductCardProps {
  product: Product;
  index: number;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, index, onQuickView }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, isInCart, addToCart } = useStore();
  const router = useRouter();

  const wishlisted = isWishlisted(product.id);
  const inCart = isInCart(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-[2rem] border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.04] p-3 sm:p-8 shadow-[0_10px_30px_-18px_rgba(129,89,0,0.35)] transition-shadow duration-300 hover:shadow-[0_24px_50px_-15px_rgba(129,89,0,0.4)]"
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product);
        }}
        aria-label={`${wishlisted ? "Remove" : "Add"} ${product.name} to wishlist`}
        className={`absolute right-2.5 top-2.5 sm:right-6 sm:top-6 z-20 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full backdrop-blur-sm transition-all hover:scale-110 ${
          wishlisted
            ? "bg-[var(--cp-primary)] text-[var(--cp-bg)]"
            : "bg-[var(--cp-bg)]/80 text-[var(--cp-secondary)]"
        }`}
      >
        <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${wishlisted ? "fill-current" : ""}`} />
      </button>

        {/* Badges */}
        <div className="absolute left-2.5 top-2.5 sm:left-6 sm:top-6 z-20 flex flex-col gap-1 items-start">
          {product.soldOut ? (
            <span className="rounded-full bg-[var(--cp-secondary)] px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[var(--cp-bg)]">
              Sold Out
            </span>
          ) : (
            product.isNew && (
              <span className="rounded-full bg-[var(--cp-primary)] px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[var(--cp-bg)]">
                New
              </span>
            )
          )}
          {product.originalPrice && product.originalPrice > product.price && !product.soldOut && (
            <span className="rounded-full bg-emerald-700 px-2 py-0.5 text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-white shadow-sm">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </span>
          )}
        </div>

        <Link href={`/product/${product.id}`} className="flex flex-col flex-1 outline-none">
          <div className="relative mx-auto flex h-32 sm:h-60 w-full items-center justify-center overflow-hidden">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full rounded-xl sm:rounded-2xl object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
            ) : (
              <JarGraphic className="h-full w-auto drop-shadow-xl transition-transform duration-500 ease-out group-hover:scale-110" />
            )}
          </div>

          <div className="mt-2.5 sm:mt-4 flex items-center justify-between">
            {product.brand && (
              <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--cp-primary)]">
                {product.brand}
              </span>
            )}
            {product.rating > 0 && (
              <div className="flex items-center gap-0.5 sm:gap-1 text-[var(--cp-primary)] ml-auto">
                <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" />
                <span className="text-[11px] sm:text-xs font-semibold text-[var(--cp-secondary)]">
                  {product.rating.toFixed(1)} <span className="font-normal text-[10px] sm:text-xs opacity-60">({product.reviews})</span>
                </span>
              </div>
            )}
          </div>

          <h3 className="mt-1 font-heading text-xs sm:text-xl font-semibold text-[var(--cp-secondary)] transition-colors group-hover:text-[var(--cp-primary)] line-clamp-1">
            {product.name}
          </h3>
          {product.tagline && (
            <p className="mt-0.5 text-[10px] sm:text-xs text-[var(--cp-secondary)]/70 line-clamp-2">{product.tagline}</p>
          )}
        </Link>

        <div className="mt-auto pt-2.5 sm:pt-4 flex items-center justify-between relative z-10">
          <div className="flex items-baseline gap-1 sm:gap-2">
            <span className="font-heading text-sm sm:text-2xl font-bold text-[var(--cp-secondary)]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[10px] sm:text-sm text-[var(--cp-secondary)]/40 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            if (onQuickView) onQuickView(product);
          }}
          className="flex items-center gap-1 text-[9px] sm:text-xs font-bold uppercase tracking-wider text-[var(--cp-primary)] transition-opacity hover:opacity-70 z-10"
        >
          <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          <span className="hidden sm:inline">Quick View</span>
          <span className="sm:hidden">View</span>
        </button>
      </div>

      <div className="mt-2.5 sm:mt-4 grid grid-cols-2 gap-1.5 sm:gap-2 relative z-10">
        <motion.button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            if (!inCart && !product.soldOut) addToCart(product);
          }}
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
          disabled={inCart || product.soldOut}
          className="flex h-9 sm:h-12 w-full items-center justify-center gap-1 rounded-full border border-[var(--cp-primary)] bg-[var(--cp-bg)] px-1 text-[9px] sm:text-xs font-bold uppercase tracking-wider text-[var(--cp-primary)] whitespace-nowrap transition-colors duration-300 hover:bg-[var(--cp-primary)] hover:text-[var(--cp-bg)] disabled:opacity-60"
        >
          <ShoppingBag className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
          <span className="truncate">{product.soldOut ? "Sold Out" : inCart ? "In Cart" : "Cart"}</span>
        </motion.button>
        
        <motion.button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            if (!product.soldOut) {
              if (!inCart) addToCart(product);
              router.push('/checkout');
            }
          }}
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
          disabled={product.soldOut}
          className="flex h-9 sm:h-12 w-full items-center justify-center rounded-full bg-[var(--cp-primary)] px-1 text-[9px] sm:text-xs font-bold uppercase tracking-wider text-[var(--cp-bg)] whitespace-nowrap shadow-[0_10px_28px_-8px_rgba(204,119,34,0.6)] transition-all hover:bg-[var(--cp-secondary)] disabled:opacity-60"
        >
          <span className="truncate">Buy Now</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
