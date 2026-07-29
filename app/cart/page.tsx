"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  Tag,
  CheckCircle2,
  Truck,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
  X,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/contexts/StoreContext";

// Available Coupon Codes
const VALID_COUPONS: Record<string, { code: string; type: "percent" | "flat"; value: number; label: string }> = {
  JAYBHAVANI10: { code: "JAYBHAVANI10", type: "percent", value: 10, label: "10% OFF Special Discount" },
  WELCOME10: { code: "WELCOME10", type: "percent", value: 10, label: "10% OFF Welcome Offer" },
  FAMILY20: { code: "FAMILY20", type: "percent", value: 20, label: "20% OFF Family Saver" },
  FESTIVE25: { code: "FESTIVE25", type: "percent", value: 25, label: "25% OFF Festive Special" },
  PURECOLOSTRUM: { code: "PURECOLOSTRUM", type: "flat", value: 200, label: "₹200 Instant Off" },
  FREESHIP: { code: "FREESHIP", type: "flat", value: 99, label: "Free Shipping Coupon" },
};

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, updateCartQuantity } = useStore();

  // Coupon State
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; type: "percent" | "flat"; value: number; label: string } | null>(null);
  const [couponError, setCouponError] = useState("");

  // Sync applied coupon from localStorage
  useEffect(() => {
    const savedCode = localStorage.getItem("appliedCouponCode");
    if (savedCode) {
      const code = savedCode.trim().toUpperCase();
      if (VALID_COUPONS[code]) {
        setAppliedCoupon(VALID_COUPONS[code]);
      }
    }
  }, []);

  // Calculations
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Discount Calculation
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === "percent") {
      discountAmount = Math.round((subtotal * appliedCoupon.value) / 100);
    } else {
      discountAmount = Math.min(subtotal, appliedCoupon.value);
    }
  }

  // Shipping Charges calculation (Free above ₹1000)
  const freeShippingThreshold = 1000;
  const isFreeShippingEligible = subtotal >= freeShippingThreshold;
  const shippingCharges = isFreeShippingEligible || appliedCoupon?.code === "FREESHIP" ? 0 : 99;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  // GST 5% calculation on discounted subtotal
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const gstAmount = Math.round(taxableAmount * 0.05);

  // Grand Total
  const totalAmount = taxableAmount + shippingCharges + gstAmount;

  const handleApplyCoupon = (codeToApply?: string) => {
    const code = (codeToApply || couponCode).trim().toUpperCase();
    if (!code) {
      setCouponError("Please enter a valid coupon code.");
      return;
    }
    const coupon = VALID_COUPONS[code];
    if (coupon) {
      setAppliedCoupon(coupon);
      localStorage.setItem("appliedCouponCode", code);
      setCouponError("");
      if (!codeToApply) setCouponCode("");
    } else {
      setCouponError("Invalid coupon code. Try 'JAYBHAVANI10', 'WELCOME10', or 'PURECOLOSTRUM'.");
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    localStorage.removeItem("appliedCouponCode");
    setCouponError("");
  };

  return (
    <div className="min-h-screen bg-[var(--cp-bg)] pt-20 pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header & Back Button */}
        <div className="mb-4 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              onClick={() => router.back()}
              className="mb-2 flex items-center gap-1 text-xs font-semibold text-[var(--cp-secondary)]/70 hover:text-[var(--cp-primary)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Continue Shopping
            </button>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[var(--cp-secondary)]">
              Shopping Cart ({cart.length} {cart.length === 1 ? "item" : "items"})
            </h1>
          </div>

          {/* Free Shipping Progress Alert */}
          {cart.length > 0 && (
            <div className="rounded-2xl border border-[var(--cp-primary)]/20 bg-white/70 p-3.5 sm:max-w-md shadow-sm">
              {isFreeShippingEligible ? (
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Congratulations! You qualify for <strong>FREE Express Shipping</strong> 🎉</span>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[var(--cp-secondary)] mb-1">
                    <span>Free Shipping Goal:</span>
                    <span className="font-bold text-[var(--cp-primary)]">Add ₹{amountNeededForFreeShipping} more</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[var(--cp-secondary)]/10 overflow-hidden">
                    <div
                      className="h-full bg-[var(--cp-primary)] rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {cart.length === 0 ? (
          /* Empty Cart View */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto flex flex-col items-center justify-center rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-white/70 p-12 text-center shadow-sm max-w-2xl my-12"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--cp-primary)]/10 text-[var(--cp-primary)] mb-6">
              <ShoppingBag className="h-10 w-10 stroke-[1.5]" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[var(--cp-secondary)]">Your cart is currently empty</h2>
            <p className="mt-2 text-sm text-[var(--cp-secondary)]/70 max-w-sm">
              Discover our 100% pure cow colostrum powder, fresh colostrum milk, and authentic sweets.
            </p>
            <Link
              href="/products"
              className="mt-8 rounded-full bg-[var(--cp-primary)] px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all hover:scale-105"
            >
              Explore Products
            </Link>
          </motion.div>
        ) : (
          /* Cart Grid Layout: Products List (Left) + Order Summary (Right) */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

            {/* Left Column: Product List */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-6 shadow-sm">

                {/* Table Header */}
                <div className="hidden sm:flex items-center justify-between border-b border-[var(--cp-secondary)]/10 pb-4 text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]/60">
                  <span>Product Details</span>
                  <div className="flex items-center gap-16">
                    <span>Quantity</span>
                    <span>Total</span>
                  </div>
                </div>

                {/* Cart Items List: 2 Columns on Mobile (<sm), Flex list on Desktop (>=sm) */}
                <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-col sm:gap-0 sm:divide-y sm:divide-[var(--cp-secondary)]/10">
                  <AnimatePresence>
                    {cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="p-3 sm:p-0 sm:py-5 first:pt-0 sm:first:pt-2 last:pb-0 rounded-2xl sm:rounded-none border sm:border-0 border-[var(--cp-secondary)]/15 bg-[var(--cp-bg)]/50 sm:bg-transparent flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 relative"
                      >
                        {/* Image & Product Info */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 flex-1">
                          <div className="relative h-28 sm:h-20 w-full sm:w-20 shrink-0 overflow-hidden rounded-xl sm:rounded-2xl border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.04] p-2 flex items-center justify-center">
                            {item.image ? (
                              <img src={item.image} alt={item.name} className="h-full w-full object-cover rounded-lg sm:rounded-xl" />
                            ) : (
                              <ShoppingBag className="h-8 w-8 text-[var(--cp-primary)]" />
                            )}

                            {/* Remove button absolute top right on mobile card */}
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="sm:hidden absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-100 text-red-600 hover:bg-red-500 hover:text-white transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="flex flex-col min-w-0">
                            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[var(--cp-primary)]">
                              {item.category}
                            </span>
                            <h3 className="font-heading text-xs sm:text-base font-bold text-[var(--cp-secondary)] truncate">
                              {item.name}
                            </h3>
                            <span className="text-[10px] sm:text-xs font-semibold text-[var(--cp-secondary)]/70 mt-0.5">
                              ₹{item.price.toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>

                        {/* Quantity Controls & Line Item Total */}
                        <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-6 border-t sm:border-t-0 border-[var(--cp-secondary)]/10 pt-2 sm:pt-0">

                          {/* Quantity Decrement / Increment */}
                          <div className="flex items-center rounded-lg sm:rounded-xl border border-[var(--cp-secondary)]/20 bg-white p-0.5 sm:p-1 shadow-sm">
                            <button
                              onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                              className="flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded text-[var(--cp-secondary)] transition-colors hover:bg-[var(--cp-primary)]/10"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            </button>
                            <span className="w-6 sm:w-8 text-center text-xs font-bold text-[var(--cp-secondary)]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                              className="flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded text-[var(--cp-secondary)] transition-colors hover:bg-[var(--cp-primary)]/10"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            </button>
                          </div>

                          {/* Line Item Total Price */}
                          <div className="font-heading text-xs sm:text-lg font-bold text-[var(--cp-secondary)] text-right">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </div>

                          {/* Remove Item Button (Desktop view) */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition-colors hover:bg-red-500 hover:text-white"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Coupon Code Input Section */}
              <div className="rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="h-4 w-4 text-[var(--cp-primary)]" />
                  <h4 className="font-heading text-sm font-bold text-[var(--cp-secondary)] uppercase tracking-wider">
                    Have a Promo Code or Coupon?
                  </h4>
                </div>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <div>
                        <p className="text-xs font-bold text-emerald-900">
                          Coupon <strong>'{appliedCoupon.code}'</strong> Applied!
                        </p>
                        <p className="text-[11px] font-medium text-emerald-700">{appliedCoupon.label}</p>
                      </div>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1"
                    >
                      <X className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter coupon code (e.g. JAYBHAVANI10)..."
                        className="flex-1 rounded-xl border border-[var(--cp-secondary)]/20 bg-white px-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)] uppercase font-semibold"
                      />
                      <button
                        onClick={() => handleApplyCoupon()}
                        className="rounded-xl bg-[var(--cp-secondary)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--cp-bg)] hover:bg-[var(--cp-primary)] transition-colors shadow-sm"
                      >
                        Apply
                      </button>
                    </div>

                    {couponError && (
                      <p className="mt-2 text-xs font-medium text-red-600">{couponError}</p>
                    )}

                    {/* Quick Suggestion Tags */}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold text-[var(--cp-secondary)]/60">Try:</span>
                      {Object.keys(VALID_COUPONS).map((code) => (
                        <button
                          key={code}
                          onClick={() => handleApplyCoupon(code)}
                          className="rounded-lg border border-[var(--cp-primary)]/20 bg-[var(--cp-primary)]/5 px-2.5 py-1 text-[11px] font-bold text-[var(--cp-primary)] hover:bg-[var(--cp-primary)] hover:text-white transition-colors"
                        >
                          {code}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Order Summary & Checkout */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-6 rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-6 shadow-sm">

                <h3 className="font-heading text-xl font-bold text-[var(--cp-secondary)] border-b border-[var(--cp-secondary)]/10 pb-4">
                  Order Summary
                </h3>

                {/* Line Items Breakdown */}
                <div className="space-y-3.5 text-xs text-[var(--cp-secondary)]/80">
                  <div className="flex items-center justify-between">
                    <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
                    <span className="font-bold text-[var(--cp-secondary)]">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex items-center justify-between text-emerald-700 font-semibold">
                      <span>Coupon Discount ({appliedCoupon.code}):</span>
                      <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <Truck className="h-3.5 w-3.5 text-[var(--cp-primary)]" /> Shipping Charges:
                    </span>
                    <span className="font-bold">
                      {shippingCharges === 0 ? (
                        <span className="text-emerald-700 uppercase font-extrabold">FREE</span>
                      ) : (
                        `₹${shippingCharges}`
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>GST Tax (5%):</span>
                    <span className="font-bold text-[var(--cp-secondary)]">
                      ₹{gstAmount.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="border-t border-[var(--cp-secondary)]/10 pt-4 flex items-baseline justify-between">
                    <div>
                      <span className="font-heading text-lg font-bold text-[var(--cp-secondary)]">Total Amount:</span>
                      <p className="text-[10px] text-[var(--cp-secondary)]/50">Includes GST & Shipping</p>
                    </div>
                    <span className="font-heading text-3xl font-extrabold text-[var(--cp-secondary)]">
                      ₹{totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={() => router.push("/checkout")}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-[0_10px_28px_-8px_rgba(204,119,34,0.6)] transition-all hover:bg-[var(--cp-secondary)] hover:shadow-lg hover:-translate-y-0.5"
                >
                  <span>Proceed To Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                {/* Trust Badges */}
                <div className="rounded-2xl bg-[var(--cp-primary)]/[0.04] p-4 text-[11px] text-[var(--cp-secondary)]/70 space-y-2">
                  <div className="flex items-center gap-2 font-medium">
                    <ShieldCheck className="h-4 w-4 text-[var(--cp-primary)] shrink-0" />
                    <span>100% Safe & Secure Payment Options</span>
                  </div>
                  <div className="flex items-center gap-2 font-medium">
                    <Sparkles className="h-4 w-4 text-[var(--cp-primary)] shrink-0" />
                    <span>Guaranteed Fresh First-Day Milking Quality</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
