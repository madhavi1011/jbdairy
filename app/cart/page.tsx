"use client";

import Link from "next/link";
import { ShoppingBag, X, Minus, Plus } from "lucide-react";
import { useStore } from "@/contexts/StoreContext";

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity } = useStore();

  const totalAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-bg-primary pt-8 pb-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10 text-center">
          <h1 className="mb-2 flex items-center justify-center gap-3 font-heading text-4xl font-medium text-text-primary">
            <ShoppingBag className="h-6 w-6 text-accent-secondary stroke-[2.5]" />
            Your Cart
          </h1>
          <p className="text-sm text-text-secondary">
            {cart.length} {cart.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {cart.length === 0 ? (
          /* Empty State Card */
          <div className="mx-auto flex w-full max-w-4xl min-h-[450px] flex-col items-center justify-center rounded-[2.5rem] bg-bg-card p-12 text-center shadow-sm">
            <div className="flex max-w-md flex-col items-center">
              {/* Bag Icon */}
              <ShoppingBag className="mb-6 h-12 w-12 text-accent-secondary stroke-[1.5]" />
              
              <h2 className="mb-3 font-heading text-2xl font-medium text-text-primary">
                Your cart is empty
              </h2>
              
              <p className="mb-10 text-sm text-text-secondary">
                Looks like you haven't added anything to your cart yet.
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
          <div className="mx-auto w-full max-w-4xl bg-bg-card rounded-[2.5rem] p-8 shadow-sm">
            <div className="flex flex-col gap-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 border-b border-border-theme pb-6 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:gap-6"
                >
                  <div className="flex items-center gap-4 sm:contents">
                    {/* Image */}
                    <div className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br sm:h-24 sm:w-24 ${item.imageColor} flex items-center justify-center`}>
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-cover" />
                      ) : (
                        <span className="text-text-primary/40 font-heading text-xs font-semibold">Image</span>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="truncate font-heading text-lg font-medium text-text-primary">
                        {item.name}
                      </h3>
                      <p className="text-sm text-text-secondary line-clamp-1">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:contents">
                    {/* Quantity */}
                    <div className="flex shrink-0 items-center gap-3 rounded-full border border-border-theme px-2 py-1.5">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-4 text-center text-sm font-semibold text-text-primary">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Price & Action */}
                    <div className="flex shrink-0 items-center gap-4 sm:gap-6">
                      <span className="font-heading text-lg font-bold text-text-primary">
                        ₹{item.price * item.quantity}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border-theme text-text-secondary hover:text-accent-secondary hover:border-accent-secondary transition-colors"
                        aria-label="Remove item"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-border-theme flex flex-col items-end gap-4">
               <div className="flex items-center gap-4 text-lg">
                 <span className="font-medium text-text-secondary">Subtotal:</span>
                 <span className="font-heading text-2xl font-bold text-text-primary">₹{totalAmount}</span>
               </div>
               <p className="text-xs text-text-secondary">Taxes and shipping calculated at checkout</p>
               <Link
                 href="/checkout"
                 className="mt-4 rounded-full bg-accent-secondary text-text-on-accent px-10 py-4 text-xs font-bold tracking-widest hover:bg-button-hover transition-colors"
               >
                 CHECKOUT
               </Link>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
