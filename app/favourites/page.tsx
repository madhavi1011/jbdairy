"use client";

import Link from "next/link";
import { Heart, Star, Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/products-data";
import { useStore } from "@/contexts/StoreContext";

function FavouriteCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInCart } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const inCart = isInCart(product.id);

  const handleAddToCart = () => {
    if (inCart) return;
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-bg-card p-4 shadow-sm transition-all hover:shadow-xl hover:shadow-accent-primary/10">
      <div className="relative mb-5 aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-br">
        {product.image ? (
          <img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${product.imageColor}`}>
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-bg-card/40 shadow-sm backdrop-blur-sm">
              <span className="font-heading text-sm font-semibold text-text-primary/40">Product</span>
            </div>
          </div>
        )}
        {product.soldOut && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-text-primary px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-text-on-accent shadow-sm">
            Sold Out
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => toggleWishlist(product)}
        aria-label={`Remove ${product.name} from wishlist`}
        className="absolute left-6 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-accent-primary text-text-on-accent shadow-sm backdrop-blur-sm transition-all hover:scale-110"
      >
        <Heart className="h-4 w-4 fill-current" />
      </button>

      <div className="flex flex-1 flex-col px-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="h-[2.8rem] overflow-hidden font-heading text-lg font-medium leading-tight text-text-primary">
            {product.name}
          </h3>
          <span className="shrink-0 font-heading text-base font-semibold text-text-primary">₹{product.price}</span>
        </div>

        {product.rating > 0 && (
          <div className="mt-1 flex items-center gap-0.5 text-accent-primary">
            <Star className="h-3 w-3 fill-current" />
            <span className="ml-1 text-[10px] font-medium text-text-secondary">
              {product.rating.toFixed(1)} ({product.reviews})
            </span>
          </div>
        )}

        <p className="mt-2 h-[2.7rem] overflow-hidden text-[13px] leading-[1.35rem] text-text-secondary">
          {product.description}
        </p>

        <div className="mt-auto pt-6">
          {product.soldOut ? (
            <button
              type="button"
              disabled
              className="flex h-11 w-full cursor-not-allowed items-center justify-center rounded-full bg-bg-secondary text-[11px] font-bold tracking-widest text-text-secondary"
            >
              SOLD OUT
            </button>
          ) : (
            <button
              type="button"
              onClick={handleAddToCart}
              className={`flex h-11 w-full items-center justify-center gap-1.5 rounded-full text-[11px] font-bold tracking-widest shadow-sm transition-all ${
                justAdded || inCart
                  ? "bg-accent-primary/20 text-accent-secondary"
                  : "bg-accent-primary text-text-on-accent hover:-translate-y-0.5 hover:bg-button-hover"
              }`}
            >
              {justAdded || inCart ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  ADDED
                </>
              ) : (
                "ADD TO CART"
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FavouritesPage() {
  const { wishlist } = useStore();

  return (
    <div className="min-h-screen bg-bg-primary pt-8 pb-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10 text-center">
          <h1 className="mb-2 flex items-center justify-center gap-3 font-heading text-4xl font-medium text-text-primary">
            <Heart className="h-6 w-6 fill-accent-secondary text-accent-secondary" />
            Favourites
          </h1>
          <p className="text-sm text-text-secondary">
            {wishlist.length} {wishlist.length === 1 ? 'saved item' : 'saved items'}
          </p>
        </div>

        {wishlist.length === 0 ? (
          /* Empty State Card */
          <div className="mx-auto flex w-full max-w-4xl min-h-[450px] flex-col items-center justify-center rounded-[2.5rem] bg-bg-card p-12 text-center shadow-sm">
            <div className="flex max-w-md flex-col items-center">
              {/* Heart Icon Outline */}
              <Heart className="mb-6 h-12 w-12 text-accent-secondary stroke-[1.5]" />
              
              <h2 className="mb-3 font-heading text-2xl font-medium text-text-primary">
                No favourites yet
              </h2>
              
              <p className="mb-10 text-sm text-text-secondary">
                Tap the heart on any product to save it here.
              </p>
              
              <Link
                href="/products"
                className="rounded-full bg-accent-primary px-8 py-3.5 text-xs font-bold tracking-widest text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
              >
                EXPLORE PRODUCTS
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {wishlist.map((product) => (
              <FavouriteCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
      </div>
    </div>
  );
}
