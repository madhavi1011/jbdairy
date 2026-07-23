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
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl sm:rounded-[2rem] border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.04] p-4 sm:p-8 shadow-[0_10px_30px_-18px_rgba(129,89,0,0.35)] transition-shadow duration-300 hover:shadow-[0_24px_50px_-15px_rgba(129,89,0,0.4)]"
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product);
        }}
        aria-label={`${wishlisted ? "Remove" : "Add"} ${product.name} to wishlist`}
        className={`absolute right-4 top-4 sm:right-6 sm:top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm transition-all hover:scale-110 ${
          wishlisted
            ? "bg-[var(--cp-primary)] text-[var(--cp-bg)]"
            : "bg-[var(--cp-bg)]/80 text-[var(--cp-secondary)]"
        }`}
      >
        <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
      </button>

      {product.soldOut ? (
        <span className="absolute left-4 top-4 sm:left-6 sm:top-6 z-20 rounded-full bg-[var(--cp-secondary)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--cp-bg)]">
          Sold Out
        </span>
      ) : (
        product.isNew && (
          <span className="absolute left-4 top-4 sm:left-6 sm:top-6 z-20 rounded-full bg-[var(--cp-secondary)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--cp-bg)]">
            New
          </span>
        )
      )}

      <Link href={`/product/${product.id}`} className="flex flex-col flex-1 outline-none">
        <div className="relative mx-auto flex h-32 sm:h-64 w-full items-center justify-center overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full rounded-2xl object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
          ) : (
            <JarGraphic className="h-full w-auto drop-shadow-xl transition-transform duration-500 ease-out group-hover:scale-110" />
          )}
        </div>

        {product.rating > 0 && (
          <div className="mt-6 flex items-center gap-1 text-[var(--cp-primary)]">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span className="text-xs font-medium text-[var(--cp-secondary)]/70">
              {product.rating.toFixed(1)} ({product.reviews})
            </span>
          </div>
        )}

        <h3 className="mt-2 font-heading text-lg sm:text-xl font-semibold text-[var(--cp-secondary)] transition-colors group-hover:text-[var(--cp-primary)]">
          {product.name}
        </h3>
        {product.tagline && (
          <p className="mt-1 text-xs sm:text-sm text-[var(--cp-secondary)]/70">{product.tagline}</p>
        )}
      </Link>

      <div className="mt-auto pt-4 flex items-center justify-between relative z-10">
        <span className="font-heading text-xl sm:text-2xl font-semibold text-[var(--cp-secondary)]">
          ₹{product.price}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            if (onQuickView) onQuickView(product);
          }}
          className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[var(--cp-primary)] transition-opacity hover:opacity-70 z-10"
        >
          <Eye className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Quick View</span>
          <span className="sm:hidden">View</span>
        </button>
      </div>

      <div className="mt-3 sm:mt-6 flex flex-col sm:flex-row gap-2 sm:gap-3 relative z-10">
        <motion.button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            if (!inCart && !product.soldOut) addToCart(product);
          }}
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
          disabled={inCart || product.soldOut}
          className="flex h-12 w-full sm:flex-1 items-center justify-center gap-2 rounded-full border border-[var(--cp-primary)] bg-[var(--cp-bg)] text-xs font-bold uppercase tracking-widest text-[var(--cp-primary)] transition-colors duration-300 hover:bg-[var(--cp-primary)] hover:text-[var(--cp-bg)] disabled:opacity-60"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          {product.soldOut ? "Sold Out" : inCart ? "In Cart" : "Add To Cart"}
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
          className="flex h-12 w-full sm:flex-1 items-center justify-center rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-[0_10px_28px_-8px_rgba(204,119,34,0.6)] transition-all hover:bg-[var(--cp-secondary)] disabled:opacity-60"
        >
          Buy Now
        </motion.button>
      </div>
    </motion.div>
  );
}
