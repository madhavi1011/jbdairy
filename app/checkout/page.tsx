"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  MapPin,
  CreditCard,
  ClipboardCheck,
  Minus,
  Plus,
  Trash2,
  Tag,
  Gift,
  Truck,
  Wallet,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Check,
} from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import type { PromoCode } from "@/lib/admin-data";

type Step = "cart" | "address" | "payment" | "review";
type PaymentMethod = "cod" | "upi" | "card";

type Address = {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

const EMPTY_ADDRESS: Address = { id: "", name: "", phone: "", address: "", city: "", state: "", pincode: "" };

const STEPS: { id: Step; label: string; icon: typeof ShoppingBag }[] = [
  { id: "cart", label: "Cart", icon: ShoppingBag },
  { id: "address", label: "Address", icon: MapPin },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "review", label: "Review", icon: ClipboardCheck },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, updateCartQuantity, removeFromCart, placeOrder } = useStore();
  const [step, setStep] = useState<Step>("cart");
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState("");
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState<Address>(EMPTY_ADDRESS);

  useEffect(() => {
    const saved = localStorage.getItem("checkoutAddresses");
    const savedAddresses: Address[] = saved ? JSON.parse(saved) : [];

    const regAddress = localStorage.getItem("userAddress");
    let combined = savedAddresses;
    if (regAddress && !savedAddresses.some((a) => a.id === "default")) {
      const defaultAddress: Address = {
        id: "default",
        name: localStorage.getItem("userName") || "",
        phone: localStorage.getItem("userPhone") || "",
        address: regAddress,
        city: localStorage.getItem("userCity") || "",
        state: localStorage.getItem("userState") || "",
        pincode: localStorage.getItem("userPincode") || "",
      };
      combined = [defaultAddress, ...savedAddresses];
    }

    setAddresses(combined);
    if (combined.length > 0) setSelectedAddressId(combined[0].id);
  }, []);

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || null;
  const stepIndex = STEPS.findIndex((s) => s.id === step);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount =
    promoApplied && appliedPromo
      ? appliedPromo.type === "percent"
        ? Math.min(
            Math.round((subtotal * appliedPromo.discount) / 100),
            appliedPromo.maxDiscount ?? Number.POSITIVE_INFINITY
          )
        : Math.min(appliedPromo.discount, subtotal)
      : 0;
  const giftWrapFee = giftWrap ? 50 : 0;
  const shipping = subtotal > 0 && subtotal - discount < 500 ? 49 : 0;
  const total = subtotal - discount + shipping + giftWrapFee;

  const handleAddressFormChange = (field: keyof Address, value: string) => {
    setAddressForm((prev) => ({ ...prev, [field]: value }));
  };

  const goTo = (s: Step) => setStep(s);

  const handleApplyPromo = async () => {
    const code = promoCode.trim();
    setPromoError("");
    if (!code) return;

    try {
      const res = await fetch(`/api/admin/promo-codes?code=${encodeURIComponent(code)}`);
      const promo: PromoCode | null = await res.json();

      if (!promo || !promo.active) {
        setPromoApplied(false);
        setAppliedPromo(null);
        setPromoError("Invalid promo code");
        return;
      }
      if (promo.expiry && new Date(promo.expiry) < new Date()) {
        setPromoError("This promo code has expired");
        return;
      }
      if (promo.usageLimit && promo.usedCount >= promo.usageLimit) {
        setPromoError("This promo code has reached its usage limit");
        return;
      }
      if (promo.minOrder && subtotal < promo.minOrder) {
        setPromoError(`Minimum order of ₹${promo.minOrder} required for this code`);
        return;
      }

      setAppliedPromo(promo);
      setPromoApplied(true);
    } catch {
      setPromoError("Could not validate promo code");
    }
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    const newAddress: Address = { ...addressForm, id: Date.now().toString() };
    setAddresses((prev) => {
      const updated = [...prev, newAddress];
      localStorage.setItem("checkoutAddresses", JSON.stringify(updated));
      return updated;
    });
    setSelectedAddressId(newAddress.id);
    setShowAddressForm(false);
    setAddressForm(EMPTY_ADDRESS);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAddress) return;
    localStorage.setItem("userName", selectedAddress.name);
    localStorage.setItem("userPhone", selectedAddress.phone);
    localStorage.setItem("userAddress", selectedAddress.address);
    localStorage.setItem("userCity", selectedAddress.city);
    localStorage.setItem("userState", selectedAddress.state);
    localStorage.setItem("userPincode", selectedAddress.pincode);
    placeOrder({
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        imageColor: item.imageColor,
      })),
      total,
      address: selectedAddress,
      payment,
    });

    if (appliedPromo) {
      fetch(`/api/admin/promo-codes/${appliedPromo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ increment: 1 }),
      }).catch(() => {});
    }

    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-bg-primary pt-8 pb-20">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <div className="flex min-h-[450px] flex-col items-center justify-center rounded-[2.5rem] bg-bg-card p-12 text-center shadow-sm">
            <CheckCircle2 className="mb-6 h-14 w-14 text-accent-secondary stroke-[1.5]" />
            <h1 className="mb-3 font-heading text-3xl font-medium text-text-primary">
              Order placed successfully!
            </h1>
            <p className="mb-10 max-w-md text-sm text-text-secondary">
              Thank you, {selectedAddress?.name.split(" ")[0] || "friend"}. Your order will be delivered to{" "}
              {selectedAddress?.city || "your address"} soon. Payment method:{" "}
              {payment === "cod" ? "Cash on Delivery" : payment === "upi" ? "UPI" : "Card"}.
            </p>
            <div className="flex gap-4">
              <Link
                href="/products"
                className="rounded-full bg-accent-primary px-8 py-3.5 text-xs font-bold tracking-widest text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
              >
                CONTINUE SHOPPING
              </Link>
              <Link
                href="/account"
                className="rounded-full border border-text-primary px-8 py-3.5 text-xs font-bold tracking-widest text-text-primary transition-all hover:-translate-y-0.5"
              >
                VIEW ACCOUNT
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-bg-primary pt-8 pb-20">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <div className="flex min-h-[450px] flex-col items-center justify-center rounded-[2.5rem] bg-bg-card p-12 text-center shadow-sm">
            <ShoppingBag className="mb-6 h-12 w-12 text-accent-secondary stroke-[1.5]" />
            <h2 className="mb-3 font-heading text-2xl font-medium text-text-primary">
              Your cart is empty
            </h2>
            <p className="mb-10 text-sm text-text-secondary">
              Add products to your cart before checking out.
            </p>
            <Link
              href="/products"
              className="rounded-full bg-accent-primary px-8 py-3.5 text-xs font-bold tracking-widest text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
            >
              EXPLORE PRODUCTS
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary pt-8 pb-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <button
          onClick={() => router.push("/cart")}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-card shadow-sm">
            <ArrowLeft className="h-4 w-4" />
          </div>
          Back to cart
        </button>

        <h1 className="mb-8 font-heading text-4xl font-medium text-text-primary">Checkout</h1>

        {/* Stepper */}
        <div className="mb-8 flex items-center gap-2 lg:gap-3">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === stepIndex;
            const isDone = i < stepIndex;
            return (
              <div key={s.id} className="flex flex-1 items-center gap-2 lg:flex-initial lg:gap-3">
                <button
                  type="button"
                  onClick={() => (isDone ? goTo(s.id) : undefined)}
                  aria-label={s.label}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors lg:h-auto lg:w-auto lg:gap-2 lg:px-5 lg:py-2.5 ${
                    isActive || isDone
                      ? "bg-accent-secondary text-text-on-accent"
                      : "cursor-default bg-bg-card text-text-secondary shadow-sm"
                  }`}
                >
                  {isDone ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  <span className="hidden lg:inline">{s.label}</span>
                </button>
                {i < STEPS.length - 1 && <div className="h-px flex-1 bg-border-theme lg:w-12 lg:flex-initial" />}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">
          {/* Left: Step content */}
          <div className="flex flex-col gap-6">
            {step === "cart" && (
              <div className="rounded-[2rem] bg-bg-card p-8 shadow-sm">
                <h2 className="mb-6 font-heading text-xl font-medium text-text-primary">Your Items</h2>
                <div className="flex flex-col gap-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-4 rounded-2xl border border-border-theme p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-4 sm:contents">
                        <div className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${item.imageColor}`}>
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-cover" />
                          ) : null}
                        </div>
                        <div className="flex flex-1 flex-col overflow-hidden">
                          <span className="truncate text-sm font-semibold text-text-primary">{item.name}</span>
                          <div className="mt-2 flex items-center gap-2 rounded-full border border-border-theme px-1.5 py-1 w-fit">
                            <button
                              onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-4 text-center text-xs font-semibold text-text-primary">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-4 sm:contents">
                        <span className="text-sm font-bold text-text-primary">₹{item.price * item.quantity}</span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-text-secondary hover:bg-bg-hover hover:text-accent-secondary transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => goTo("address")}
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-accent-secondary px-10 py-4 text-xs font-bold tracking-widest text-text-on-accent transition-all hover:-translate-y-0.5 hover:bg-button-hover hover:shadow-lg"
                >
                  CONTINUE TO ADDRESS
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {step === "address" && (
              <div className="rounded-[2rem] bg-bg-card p-8 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <Truck className="h-5 w-5 text-accent-secondary" />
                  <h2 className="font-heading text-xl font-medium text-text-primary">Delivery Address</h2>
                </div>

                {addresses.length > 0 && (
                  <div className="flex flex-col gap-4">
                    {addresses.map((addr) => {
                      const isSelected = addr.id === selectedAddressId;
                      return (
                        <button
                          type="button"
                          key={addr.id}
                          onClick={() => setSelectedAddressId(addr.id)}
                          className={`flex flex-col items-start gap-2 rounded-2xl border px-6 py-5 text-left transition-colors ${
                            isSelected ? "border-text-primary bg-bg-primary" : "border-border-theme"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                                isSelected ? "border-text-primary" : "border-border-theme"
                              }`}
                            >
                              {isSelected && <span className="h-2 w-2 rounded-full bg-text-primary" />}
                            </span>
                            <span className="text-sm font-bold text-text-primary">
                              {addr.name} · {addr.phone}
                            </span>
                          </div>
                          <div className="pl-7 text-sm text-text-secondary">
                            <p>{addr.city}</p>
                            <p>
                              {addr.address}, {addr.city}, {addr.state} — {addr.pincode}
                            </p>
                          </div>
                          {addr.id === "default" && (
                            <span className="ml-7 mt-1 rounded-full bg-bg-hover px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                              Default
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {!showAddressForm ? (
                  <button
                    type="button"
                    onClick={() => setShowAddressForm(true)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border-theme py-4 text-sm font-semibold text-text-secondary transition-colors hover:border-accent-secondary hover:text-text-primary"
                  >
                    <Plus className="h-4 w-4" />
                    Add New Address
                  </button>
                ) : (
                  <form onSubmit={handleSaveAddress} className="mt-4 rounded-2xl border border-border-theme p-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        required
                        type="text"
                        placeholder="Full Name"
                        value={addressForm.name}
                        onChange={(e) => handleAddressFormChange("name", e.target.value)}
                        className="rounded-full border border-border-theme bg-bg-primary px-5 py-3.5 text-sm text-text-primary outline-none transition-colors focus:border-accent-secondary"
                      />
                      <input
                        required
                        type="tel"
                        placeholder="Phone Number"
                        value={addressForm.phone}
                        onChange={(e) => handleAddressFormChange("phone", e.target.value)}
                        className="rounded-full border border-border-theme bg-bg-primary px-5 py-3.5 text-sm text-text-primary outline-none transition-colors focus:border-accent-secondary"
                      />
                      <input
                        required
                        type="text"
                        placeholder="Street Address"
                        value={addressForm.address}
                        onChange={(e) => handleAddressFormChange("address", e.target.value)}
                        className="rounded-full border border-border-theme bg-bg-primary px-5 py-3.5 text-sm text-text-primary outline-none transition-colors focus:border-accent-secondary sm:col-span-2"
                      />
                      <input
                        required
                        type="text"
                        placeholder="City"
                        value={addressForm.city}
                        onChange={(e) => handleAddressFormChange("city", e.target.value)}
                        className="rounded-full border border-border-theme bg-bg-primary px-5 py-3.5 text-sm text-text-primary outline-none transition-colors focus:border-accent-secondary"
                      />
                      <input
                        required
                        type="text"
                        placeholder="State"
                        value={addressForm.state}
                        onChange={(e) => handleAddressFormChange("state", e.target.value)}
                        className="rounded-full border border-border-theme bg-bg-primary px-5 py-3.5 text-sm text-text-primary outline-none transition-colors focus:border-accent-secondary"
                      />
                      <input
                        required
                        type="text"
                        placeholder="Pincode"
                        value={addressForm.pincode}
                        onChange={(e) => handleAddressFormChange("pincode", e.target.value)}
                        className="rounded-full border border-border-theme bg-bg-primary px-5 py-3.5 text-sm text-text-primary outline-none transition-colors focus:border-accent-secondary sm:col-span-2"
                      />
                    </div>
                    <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddressForm(false);
                          setAddressForm(EMPTY_ADDRESS);
                        }}
                        className="w-full rounded-full border border-text-primary px-6 py-3 text-xs font-bold tracking-widest text-text-primary transition-all hover:-translate-y-0.5 sm:w-auto"
                      >
                        CANCEL
                      </button>
                      <button
                        type="submit"
                        className="flex-1 rounded-full bg-accent-secondary px-6 py-3 text-xs font-bold tracking-widest text-text-on-accent transition-all hover:-translate-y-0.5 hover:bg-button-hover"
                      >
                        SAVE ADDRESS
                      </button>
                    </div>
                  </form>
                )}

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => goTo("cart")}
                    className="w-full rounded-full border border-text-primary px-8 py-4 text-xs font-bold tracking-widest text-text-primary transition-all hover:-translate-y-0.5 sm:w-auto"
                  >
                    BACK
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedAddress) goTo("payment");
                    }}
                    disabled={!selectedAddress}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-accent-secondary px-10 py-4 text-xs font-bold tracking-widest text-text-on-accent transition-all hover:-translate-y-0.5 hover:bg-button-hover hover:shadow-lg disabled:opacity-50 disabled:hover:translate-y-0"
                  >
                    CONTINUE TO PAYMENT
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === "payment" && (
              <div className="rounded-[2rem] bg-bg-card p-8 shadow-sm">
                <h2 className="mb-6 font-heading text-xl font-medium text-text-primary">Payment Method</h2>
                <div className="flex flex-col gap-3">
                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border px-5 py-4 transition-colors ${
                      payment === "cod" ? "border-accent-secondary bg-bg-primary" : "border-border-theme"
                    }`}
                  >
                    <input type="radio" name="payment" checked={payment === "cod"} onChange={() => setPayment("cod")} className="accent-[#CC7722]" />
                    <Wallet className="h-5 w-5 text-accent-secondary" />
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-text-primary">Cash on Delivery</span>
                      <span className="text-xs text-text-secondary">Pay when your order arrives</span>
                    </div>
                  </label>

                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border px-5 py-4 transition-colors ${
                      payment === "upi" ? "border-accent-secondary bg-bg-primary" : "border-border-theme"
                    }`}
                  >
                    <input type="radio" name="payment" checked={payment === "upi"} onChange={() => setPayment("upi")} className="accent-[#CC7722]" />
                    <Smartphone className="h-5 w-5 text-accent-secondary" />
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-text-primary">UPI</span>
                      <span className="text-xs text-text-secondary">Google Pay, PhonePe, Paytm</span>
                    </div>
                  </label>

                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border px-5 py-4 transition-colors ${
                      payment === "card" ? "border-accent-secondary bg-bg-primary" : "border-border-theme"
                    }`}
                  >
                    <input type="radio" name="payment" checked={payment === "card"} onChange={() => setPayment("card")} className="accent-[#CC7722]" />
                    <CreditCard className="h-5 w-5 text-accent-secondary" />
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-text-primary">Credit / Debit Card</span>
                      <span className="text-xs text-text-secondary">Visa, Mastercard, Rupay</span>
                    </div>
                  </label>
                </div>
                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => goTo("address")}
                    className="w-full rounded-full border border-text-primary px-8 py-4 text-xs font-bold tracking-widest text-text-primary transition-all hover:-translate-y-0.5 sm:w-auto"
                  >
                    BACK
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo("review")}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-accent-secondary px-10 py-4 text-xs font-bold tracking-widest text-text-on-accent transition-all hover:-translate-y-0.5 hover:bg-button-hover hover:shadow-lg"
                  >
                    REVIEW ORDER
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === "review" && (
              <form onSubmit={handlePlaceOrder} className="flex flex-col gap-6">
                <div className="rounded-[2rem] bg-bg-card p-8 shadow-sm">
                  <h2 className="mb-4 font-heading text-xl font-medium text-text-primary">Delivery Address</h2>
                  <p className="text-sm text-text-primary font-semibold">{selectedAddress?.name}</p>
                  <p className="text-sm text-text-secondary">+91 {selectedAddress?.phone}</p>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {selectedAddress?.address}, {selectedAddress?.city}, {selectedAddress?.state} {selectedAddress?.pincode}
                  </p>
                </div>
                <div className="rounded-[2rem] bg-bg-card p-8 shadow-sm">
                  <h2 className="mb-4 font-heading text-xl font-medium text-text-primary">Payment</h2>
                  <p className="text-sm font-semibold text-text-primary">
                    {payment === "cod" ? "Cash on Delivery" : payment === "upi" ? "UPI" : "Credit / Debit Card"}
                  </p>
                </div>
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => goTo("payment")}
                    className="w-full rounded-full border border-text-primary px-8 py-4 text-xs font-bold tracking-widest text-text-primary transition-all hover:-translate-y-0.5 sm:w-auto"
                  >
                    BACK
                  </button>
                  <button
                    type="submit"
                    className="flex w-full flex-1 items-center justify-center gap-2 rounded-full bg-accent-secondary px-10 py-4 text-xs font-bold tracking-widest text-text-on-accent transition-all hover:-translate-y-0.5 hover:bg-button-hover hover:shadow-lg"
                  >
                    PLACE ORDER
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="h-fit lg:sticky lg:top-8">
            <div className="rounded-[2rem] bg-bg-card p-8 shadow-sm">
              <h2 className="mb-6 flex items-center gap-3 font-heading text-xl font-medium text-text-primary">
                <ShoppingBag className="h-5 w-5 text-accent-secondary" />
                Order Summary
              </h2>

              <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="truncate pr-3 text-text-secondary">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="shrink-0 font-medium text-text-primary">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-border-theme pt-6">
                <div className="flex flex-1 items-center gap-2 rounded-full border border-border-theme px-4 py-3">
                  <Tag className="h-4 w-4 text-accent-secondary" />
                  <input
                    type="text"
                    placeholder="Promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-transparent text-sm text-text-primary outline-none placeholder:text-text-secondary"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="rounded-full bg-accent-primary/30 px-5 py-3 text-xs font-bold text-text-primary transition-colors hover:bg-accent-primary/50"
                >
                  Apply
                </button>
              </div>
              {promoApplied && appliedPromo ? (
                <p className="mt-2 text-xs font-semibold text-accent-secondary">
                  Code {appliedPromo.code.toUpperCase()} applied!
                </p>
              ) : promoError ? (
                <p className="mt-2 text-xs font-semibold text-accent-secondary">{promoError}</p>
              ) : (
                <p className="mt-2 text-xs text-text-secondary">Have a promo code? Apply it above.</p>
              )}

              <label className="mt-4 flex items-center justify-between rounded-2xl bg-bg-primary px-5 py-4">
                <span className="flex items-center gap-3 text-sm font-semibold text-text-primary">
                  <Gift className="h-4 w-4 text-accent-secondary" />
                  Gift Packing
                </span>
                <span className="flex items-center gap-3">
                  {giftWrap && <span className="text-xs font-medium text-text-secondary">+₹50</span>}
                  <button
                    type="button"
                    onClick={() => setGiftWrap((v) => !v)}
                    className={`relative h-6 w-11 rounded-full transition-colors ${giftWrap ? "bg-accent-secondary" : "bg-border-theme"}`}
                    aria-label="Toggle gift packing"
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-bg-card shadow-sm transition-transform ${
                        giftWrap ? "translate-x-5" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </span>
              </label>

              <div className="mt-6 flex flex-col gap-3 border-t border-border-theme pt-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Subtotal</span>
                  <span className="font-medium text-text-primary">₹{subtotal}</span>
                </div>
                {promoApplied && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Discount</span>
                    <span className="font-medium text-accent-secondary">-₹{discount}</span>
                  </div>
                )}
                {giftWrap && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Gift wrap</span>
                    <span className="font-medium text-text-primary">₹{giftWrapFee}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Shipping</span>
                  <span className="font-medium text-text-primary">{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                </div>
                <div className="flex items-center justify-between border-t border-border-theme pt-3">
                  <span className="font-heading text-lg font-medium text-text-primary">Total</span>
                  <span className="font-heading text-2xl font-bold text-text-primary">₹{total}</span>
                </div>
              </div>

              <p className="mt-6 flex items-center justify-center gap-2 text-xs text-text-secondary">
                <ShieldCheck className="h-4 w-4 text-accent-secondary" />
                Secure checkout, 100% safe
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
