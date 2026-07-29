"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
  Clock,
  Zap,
  Globe,
  Mail,
  User,
  Phone,
  Building,
} from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import type { PromoCode } from "@/lib/admin-data";

type Step = "cart" | "address" | "payment" | "review";
type PaymentMethod = "upi" | "card" | "netbanking" | "cod";
type DeliveryMethod = "standard" | "priority" | "sameday";

export type CustomerDetails = {
  name: string;
  mobile: string;
  email: string;
  address: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
  deliveryMethod: DeliveryMethod;
};

const EMPTY_CUSTOMER_DETAILS: CustomerDetails = {
  name: "",
  mobile: "",
  email: "",
  address: "",
  country: "India",
  state: "Gujarat",
  city: "",
  pincode: "",
  deliveryMethod: "standard",
};

const INDIAN_STATES = [
  "Gujarat",
  "Maharashtra",
  "Delhi",
  "Rajasthan",
  "Karnataka",
  "Punjab",
  "Tamil Nadu",
  "Uttar Pradesh",
  "West Bengal",
  "Telangana",
  "Madhya Pradesh",
  "Kerala",
  "Haryana",
  "Andhra Pradesh",
  "Bihar",
  "Goa",
  "Himachal Pradesh",
  "Odisha",
  "Other State",
];

const COUNTRIES = [
  "India",
  "United Arab Emirates",
  "United States",
  "United Kingdom",
  "Canada",
  "Singapore",
];

const STEPS: { id: Step; label: string; icon: typeof ShoppingBag }[] = [
  { id: "cart", label: "Cart Summary", icon: ShoppingBag },
  { id: "address", label: "Customer Details", icon: MapPin },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "review", label: "Review & Confirm", icon: ClipboardCheck },
];

const BUILTIN_PROMOS: Record<string, PromoCode> = {
  JAYBHAVANI10: { id: "p1", code: "JAYBHAVANI10", type: "percent", discount: 10, usedCount: 0, active: true },
  WELCOME10: { id: "p2", code: "WELCOME10", type: "percent", discount: 10, usedCount: 0, active: true },
  FAMILY20: { id: "p3", code: "FAMILY20", type: "percent", discount: 20, usedCount: 0, active: true },
  FESTIVE25: { id: "p4", code: "FESTIVE25", type: "percent", discount: 25, usedCount: 0, active: true },
  PURECOLOSTRUM: { id: "p5", code: "PURECOLOSTRUM", type: "flat", discount: 200, usedCount: 0, active: true },
  FREESHIP: { id: "p6", code: "FREESHIP", type: "flat", discount: 99, usedCount: 0, active: true },
};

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
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>(EMPTY_CUSTOMER_DETAILS);
  const [savedDetails, setSavedDetails] = useState<CustomerDetails | null>(null);

  // Auto-apply promo code from localStorage if user applied it in Cart page or Offers
  useEffect(() => {
    const savedCode = localStorage.getItem("appliedCouponCode");
    if (savedCode) {
      const code = savedCode.trim().toUpperCase();
      if (BUILTIN_PROMOS[code]) {
        setAppliedPromo(BUILTIN_PROMOS[code]);
        setPromoApplied(true);
        setPromoCode(code);
      } else {
        handleApplyPromo(code);
      }
    }
  }, []);

  useEffect(() => {
    // Fetch registered customer details from localStorage keys (from registration or profile)
    const name = localStorage.getItem("userName") || localStorage.getItem("name") || localStorage.getItem("fullName") || "";
    const mobile = localStorage.getItem("userPhone") || localStorage.getItem("phone") || localStorage.getItem("mobile") || "";
    const email = localStorage.getItem("userEmail") || localStorage.getItem("email") || "";
    const address = localStorage.getItem("userAddress") || localStorage.getItem("address") || "";
    const country = localStorage.getItem("userCountry") || localStorage.getItem("country") || "India";
    const state = localStorage.getItem("userState") || localStorage.getItem("state") || "Gujarat";
    const city = localStorage.getItem("userCity") || localStorage.getItem("city") || "";
    const pincode = localStorage.getItem("userPincode") || localStorage.getItem("pincode") || "";
    const deliveryMethod = (localStorage.getItem("userDeliveryMethod") as DeliveryMethod) || "standard";

    const fetchedDetails: CustomerDetails = {
      name,
      mobile,
      email,
      address,
      country,
      state,
      city,
      pincode,
      deliveryMethod,
    };

    setCustomerDetails(fetchedDetails);

    // If user has registered address or complete info, auto-set savedDetails so form is pre-filled & saved
    if (address || (name && mobile)) {
      setSavedDetails(fetchedDetails);
    } else {
      setShowAddressForm(true);
    }
  }, []);

  // Auto-fetch Country, State, City from 6-digit Pincode
  const [isLoadingPincode, setIsLoadingPincode] = useState(false);
  const [pincodeFetchMessage, setPincodeFetchMessage] = useState("");

  useEffect(() => {
    const pin = customerDetails.pincode.trim();
    if (pin.length === 6 && /^\d+$/.test(pin)) {
      setIsLoadingPincode(true);
      setPincodeFetchMessage("Fetching City, State & Country...");
      fetch(`https://api.postalpincode.in/pincode/${pin}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && data[0]?.Status === "Success" && data[0]?.PostOffice?.length > 0) {
            const postOffice = data[0].PostOffice[0];
            const fetchedCity = postOffice.District || postOffice.Block || postOffice.Name;
            const fetchedState = postOffice.State;
            const fetchedCountry = postOffice.Country || "India";

            setCustomerDetails((prev) => ({
              ...prev,
              city: fetchedCity,
              state: INDIAN_STATES.includes(fetchedState) ? fetchedState : prev.state,
              country: fetchedCountry,
            }));
            setPincodeFetchMessage(`Auto-filled: ${fetchedCity}, ${fetchedState}, ${fetchedCountry} ✓`);
          } else {
            setPincodeFetchMessage("Pincode not found or invalid.");
          }
        })
        .catch(() => {
          setPincodeFetchMessage("Could not auto-fetch location.");
        })
        .finally(() => {
          setIsLoadingPincode(false);
        });
    } else {
      setPincodeFetchMessage("");
    }
  }, [customerDetails.pincode]);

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
  
  // Delivery Fee calculation
  let deliveryFee = 0;
  if (customerDetails.deliveryMethod === "standard") {
    deliveryFee = subtotal >= 1000 ? 0 : 99;
  } else if (customerDetails.deliveryMethod === "priority") {
    deliveryFee = 149;
  } else if (customerDetails.deliveryMethod === "sameday") {
    deliveryFee = 249;
  }

  // GST (5%) calculation on net subtotal
  const gstAmount = Math.round(Math.max(0, subtotal - discount) * 0.05);

  const total = Math.max(0, subtotal - discount) + deliveryFee + giftWrapFee + gstAmount;

  const handleInputChange = (field: keyof CustomerDetails, value: string) => {
    setCustomerDetails((prev) => ({ ...prev, [field]: value }));
  };

  const goTo = (s: Step) => setStep(s);

  const handleApplyPromo = async (codeToApply?: string) => {
    const code = (codeToApply || promoCode).trim().toUpperCase();
    setPromoError("");
    if (!code) return;

    const builtin = BUILTIN_PROMOS[code];
    if (builtin) {
      setAppliedPromo(builtin);
      setPromoApplied(true);
      setPromoCode(code);
      localStorage.setItem("appliedCouponCode", code);
      return;
    }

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
      setPromoCode(code);
      localStorage.setItem("appliedCouponCode", code);
    } catch {
      setPromoError("Could not validate promo code");
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoApplied(false);
    setPromoCode("");
    setPromoError("");
    localStorage.removeItem("appliedCouponCode");
  };

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedDetails(customerDetails);
    setShowAddressForm(false);

    localStorage.setItem("userName", customerDetails.name);
    localStorage.setItem("userPhone", customerDetails.mobile);
    localStorage.setItem("userEmail", customerDetails.email);
    localStorage.setItem("userAddress", customerDetails.address);
    localStorage.setItem("userCountry", customerDetails.country);
    localStorage.setItem("userState", customerDetails.state);
    localStorage.setItem("userCity", customerDetails.city);
    localStorage.setItem("userPincode", customerDetails.pincode);
    localStorage.setItem("userDeliveryMethod", customerDetails.deliveryMethod);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!savedDetails) return;

    localStorage.setItem("userName", savedDetails.name);
    localStorage.setItem("userPhone", savedDetails.mobile);
    localStorage.setItem("userEmail", savedDetails.email);
    localStorage.setItem("userAddress", savedDetails.address);
    localStorage.setItem("userCountry", savedDetails.country);
    localStorage.setItem("userState", savedDetails.state);
    localStorage.setItem("userCity", savedDetails.city);
    localStorage.setItem("userPincode", savedDetails.pincode);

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
      address: {
        name: savedDetails.name,
        phone: savedDetails.mobile,
        address: `${savedDetails.address}, ${savedDetails.city}, ${savedDetails.state}, ${savedDetails.country} - ${savedDetails.pincode}`,
        city: savedDetails.city,
        state: savedDetails.state,
        pincode: savedDetails.pincode,
      },
      payment,
    });

    if (appliedPromo) {
      fetch(`/api/admin/promo-codes/${appliedPromo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ increment: 1 }),
      }).catch(() => {});
    }

    localStorage.removeItem("appliedCouponCode");
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[var(--cp-bg)] pt-12 pb-20">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-[450px] flex-col items-center justify-center rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-white p-12 text-center shadow-lg"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-6">
              <CheckCircle2 className="h-12 w-12 stroke-[1.5]" />
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[var(--cp-secondary)]">
              Order Placed Successfully! 🎉
            </h1>
            <p className="mt-4 max-w-md text-sm text-[var(--cp-secondary)]/80 leading-relaxed">
              Thank you, <strong>{savedDetails?.name}</strong>. Your order has been confirmed and will be dispatched shortly to <strong>{savedDetails?.city}, {savedDetails?.state}</strong>.
            </p>
            <div className="mt-4 rounded-2xl bg-[var(--cp-primary)]/10 px-4 py-2 text-xs font-semibold text-[var(--cp-primary)]">
              Delivery Method: {savedDetails?.deliveryMethod === "sameday" ? "Same-Day Express Dispatch 🚀" : savedDetails?.deliveryMethod === "priority" ? "Priority Air Courier ✈️" : "Standard Delivery 🚚"}
            </div>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link
                href="/products"
                className="rounded-full bg-[var(--cp-primary)] px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] transition-all hover:bg-[var(--cp-secondary)] shadow-md hover:scale-105"
              >
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--cp-bg)] pt-12 pb-20">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-white p-12 text-center shadow-sm">
            <ShoppingBag className="mb-6 h-12 w-12 text-[var(--cp-primary)]" />
            <h2 className="font-heading text-2xl font-bold text-[var(--cp-secondary)]">Your cart is empty</h2>
            <p className="mt-2 text-sm text-[var(--cp-secondary)]/70">Add products to your cart before checking out.</p>
            <Link
              href="/products"
              className="mt-6 rounded-full bg-[var(--cp-primary)] px-8 py-3 text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-md"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--cp-bg)] pt-20 pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Back Link */}
        <button
          onClick={() => router.push("/cart")}
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-[var(--cp-secondary)]/70 transition-colors hover:text-[var(--cp-primary)]"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm border border-[var(--cp-secondary)]/10">
            <ArrowLeft className="h-3.5 w-3.5" />
          </div>
          Back to Shopping Cart
        </button>

        <h1 className="mb-6 font-heading text-3xl sm:text-4xl font-bold text-[var(--cp-secondary)]">Checkout</h1>

        {/* Stepper Header */}
        <div className="mb-8 flex items-center gap-2 lg:gap-3 overflow-x-auto pb-2">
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
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all lg:h-auto lg:w-auto lg:gap-2 lg:px-4 lg:py-2 ${
                    isActive || isDone
                      ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-md"
                      : "cursor-default bg-white text-[var(--cp-secondary)]/60 border border-[var(--cp-secondary)]/10"
                  }`}
                >
                  {isDone ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  <span className="hidden lg:inline">{s.label}</span>
                </button>
                {i < STEPS.length - 1 && <div className="h-px flex-1 bg-[var(--cp-secondary)]/15 lg:w-8 lg:flex-initial" />}
              </div>
            );
          })}
        </div>

        {/* Main Checkout Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Column: Form / Steps */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* STEP 1: Cart Items Summary */}
            {step === "cart" && (
              <div className="rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="mb-6 font-heading text-xl font-bold text-[var(--cp-secondary)]">
                  Review Your Cart Items ({cart.length})
                </h2>
                <div className="flex flex-col gap-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[var(--cp-secondary)]/10 p-4 bg-[var(--cp-primary)]/[0.02]"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--cp-secondary)]/10 bg-white p-1 flex items-center justify-center">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="h-full w-full object-cover rounded-lg" />
                          ) : (
                            <ShoppingBag className="h-6 w-6 text-[var(--cp-primary)]" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-heading text-sm font-bold text-[var(--cp-secondary)]">{item.name}</h4>
                          <span className="text-xs text-[var(--cp-secondary)]/60">₹{item.price} × {item.quantity}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                        <div className="flex items-center rounded-xl border border-[var(--cp-secondary)]/20 bg-white p-1">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="flex h-7 w-7 items-center justify-center rounded text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-[var(--cp-secondary)]">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center rounded text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-heading text-base font-bold text-[var(--cp-secondary)]">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => goTo("address")}
                  className="mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all"
                >
                  <span>Continue to Customer Details</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* STEP 2: Customer Details & Shipping Address Form */}
            {step === "address" && (
              <div className="rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-6 sm:p-8 shadow-sm">
                <div className="mb-6 flex items-center justify-between border-b border-[var(--cp-secondary)]/10 pb-4">
                  <div className="flex items-center gap-2">
                    <User className="h-5 w-5 text-[var(--cp-primary)]" />
                    <h2 className="font-heading text-xl font-bold text-[var(--cp-secondary)]">
                      Customer Details & Delivery Address
                    </h2>
                  </div>
                  {!showAddressForm && savedDetails && (
                    <button
                      onClick={() => setShowAddressForm(true)}
                      className="text-xs font-bold text-[var(--cp-primary)] hover:underline"
                    >
                      Edit Saved Details
                    </button>
                  )}
                </div>

                {!showAddressForm && savedDetails ? (
                  /* Saved Details View Card */
                  <div className="rounded-2xl border border-[var(--cp-primary)]/20 bg-[var(--cp-primary)]/[0.04] p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-[var(--cp-secondary)]">{savedDetails.name}</h4>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                        Default Delivery Address
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[var(--cp-secondary)]/80">
                      <div className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-[var(--cp-primary)]" /> {savedDetails.mobile}</div>
                      <div className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-[var(--cp-primary)]" /> {savedDetails.email || "No email added"}</div>
                      <div className="flex items-center gap-1.5 sm:col-span-2"><MapPin className="h-3.5 w-3.5 text-[var(--cp-primary)] shrink-0" /> {savedDetails.address}, {savedDetails.city}, {savedDetails.state}, {savedDetails.country} — {savedDetails.pincode}</div>
                    </div>
                    
                    </div>
                  ) : (
                    /* Detailed Input Form */
                    <form onSubmit={handleSaveDetails} className="space-y-5">
                    
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      
                      {/* Name */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-3 h-4 w-4 text-[var(--cp-secondary)]/40" />
                          <input
                            required
                            type="text"
                            placeholder="Enter full name..."
                            value={customerDetails.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            className="w-full rounded-xl border border-[var(--cp-secondary)]/20 bg-white pl-10 pr-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-3 h-4 w-4 text-[var(--cp-secondary)]/40" />
                          <input
                            required
                            type="email"
                            placeholder="your.email@domain.com"
                            value={customerDetails.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            className="w-full rounded-xl border border-[var(--cp-secondary)]/20 bg-white pl-10 pr-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                          />
                        </div>
                      </div>

                      {/* Address */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                          Street / Flat / House Address *
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3.5 top-3 h-4 w-4 text-[var(--cp-secondary)]/40" />
                          <input
                            required
                            type="text"
                            placeholder="House / Flat No, Building Name, Street & Landmark..."
                            value={customerDetails.address}
                            onChange={(e) => handleInputChange("address", e.target.value)}
                            className="w-full rounded-xl border border-[var(--cp-secondary)]/20 bg-white pl-10 pr-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                          />
                        </div>
                      </div>

                      {/* Mobile */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                          Mobile Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-3 h-4 w-4 text-[var(--cp-secondary)]/40" />
                          <input
                            required
                            type="tel"
                            maxLength={10}
                            placeholder="10-digit mobile number..."
                            value={customerDetails.mobile}
                            onChange={(e) => handleInputChange("mobile", e.target.value.replace(/\D/g, ""))}
                            className="w-full rounded-xl border border-[var(--cp-secondary)]/20 bg-white pl-10 pr-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)] font-semibold"
                          />
                        </div>
                      </div>

                      {/* Pincode */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                          Pincode *
                        </label>
                        <input
                          required
                          type="text"
                          maxLength={6}
                          placeholder="6-digit PIN code..."
                          value={customerDetails.pincode}
                          onChange={(e) => handleInputChange("pincode", e.target.value.replace(/\D/g, ""))}
                          className="w-full rounded-xl border border-[var(--cp-secondary)]/20 bg-white px-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)] font-semibold"
                        />
                        {pincodeFetchMessage && (
                          <p className={`mt-1 text-[11px] font-medium ${pincodeFetchMessage.includes("Auto-filled") ? "text-emerald-700 font-bold" : "text-[var(--cp-primary)]"}`}>
                            {pincodeFetchMessage}
                          </p>
                        )}
                      </div>

                      {/* Country */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                          Country *
                        </label>
                        <div className="relative">
                          <Globe className="absolute left-3.5 top-3 h-4 w-4 text-[var(--cp-secondary)]/40" />
                          <input
                            required
                            type="text"
                            placeholder="India"
                            value={customerDetails.country}
                            onChange={(e) => handleInputChange("country", e.target.value)}
                            className="w-full rounded-xl border border-[var(--cp-secondary)]/20 bg-white pl-10 pr-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)] font-semibold"
                          />
                        </div>
                      </div>

                      {/* State */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                          State *
                        </label>
                        <div className="relative">
                          <Building className="absolute left-3.5 top-3 h-4 w-4 text-[var(--cp-secondary)]/40" />
                          <select
                            value={customerDetails.state}
                            onChange={(e) => handleInputChange("state", e.target.value)}
                            className="w-full rounded-xl border border-[var(--cp-secondary)]/20 bg-white pl-10 pr-4 py-2.5 text-xs font-semibold text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)] cursor-pointer"
                          >
                            {INDIAN_STATES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* City */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                          City / Town *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="City name..."
                          value={customerDetails.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                          className="w-full rounded-xl border border-[var(--cp-secondary)]/20 bg-white px-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                        />
                      </div>

                    </div>

                    {/* Delivery Method Selection */}
                    <div className="border-t border-[var(--cp-secondary)]/10 pt-5 mt-6">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-3">
                        Choose Delivery Method:
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        
                        {/* Standard */}
                        <label
                          className={`flex flex-col justify-between rounded-2xl border p-4 cursor-pointer transition-all ${
                            customerDetails.deliveryMethod === "standard"
                              ? "border-[var(--cp-primary)] bg-[var(--cp-primary)]/10 ring-2 ring-[var(--cp-primary)]/20 shadow-sm"
                              : "border-[var(--cp-secondary)]/15 bg-white hover:bg-white/80"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5 font-bold text-xs text-[var(--cp-secondary)]">
                              <Truck className="h-4 w-4 text-[var(--cp-primary)]" /> Standard
                            </div>
                            <input
                              type="radio"
                              name="deliveryMethod"
                              checked={customerDetails.deliveryMethod === "standard"}
                              onChange={() => handleInputChange("deliveryMethod", "standard")}
                              className="accent-[#CC7722]"
                            />
                          </div>
                          <p className="text-[11px] text-[var(--cp-secondary)]/70">Delivers in 3-5 Business Days</p>
                          <span className="mt-2 text-xs font-bold text-[var(--cp-secondary)]">
                            {subtotal >= 1000 ? "FREE Shipping" : "₹99"}
                          </span>
                        </label>

                        {/* Priority */}
                        <label
                          className={`flex flex-col justify-between rounded-2xl border p-4 cursor-pointer transition-all ${
                            customerDetails.deliveryMethod === "priority"
                              ? "border-[var(--cp-primary)] bg-[var(--cp-primary)]/10 ring-2 ring-[var(--cp-primary)]/20 shadow-sm"
                              : "border-[var(--cp-secondary)]/15 bg-white hover:bg-white/80"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5 font-bold text-xs text-[var(--cp-secondary)]">
                              <Clock className="h-4 w-4 text-[var(--cp-primary)]" /> Priority Air
                            </div>
                            <input
                              type="radio"
                              name="deliveryMethod"
                              checked={customerDetails.deliveryMethod === "priority"}
                              onChange={() => handleInputChange("deliveryMethod", "priority")}
                              className="accent-[#CC7722]"
                            />
                          </div>
                          <p className="text-[11px] text-[var(--cp-secondary)]/70">Guaranteed 1-2 Days Express</p>
                          <span className="mt-2 text-xs font-bold text-[var(--cp-secondary)]">₹149</span>
                        </label>

                        {/* Same Day */}
                        <label
                          className={`flex flex-col justify-between rounded-2xl border p-4 cursor-pointer transition-all ${
                            customerDetails.deliveryMethod === "sameday"
                              ? "border-[var(--cp-primary)] bg-[var(--cp-primary)]/10 ring-2 ring-[var(--cp-primary)]/20 shadow-sm"
                              : "border-[var(--cp-secondary)]/15 bg-white hover:bg-white/80"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5 font-bold text-xs text-[var(--cp-secondary)]">
                              <Zap className="h-4 w-4 text-amber-600" /> Same-Day
                            </div>
                            <input
                              type="radio"
                              name="deliveryMethod"
                              checked={customerDetails.deliveryMethod === "sameday"}
                              onChange={() => handleInputChange("deliveryMethod", "sameday")}
                              className="accent-[#CC7722]"
                            />
                          </div>
                          <p className="text-[11px] text-[var(--cp-secondary)]/70">Same-Day Local Dispatch</p>
                          <span className="mt-2 text-xs font-bold text-[var(--cp-secondary)]">₹249</span>
                        </label>

                      </div>
                    </div>

                    {/* Submit Address Form */}
                    <div className="flex gap-3 pt-2">
                      <button
                        type="submit"
                        className="flex-1 h-12 rounded-full bg-[var(--cp-secondary)] text-xs font-bold uppercase tracking-wider text-[var(--cp-bg)] hover:bg-[var(--cp-primary)] transition-colors shadow-md"
                      >
                        Save Customer Details & Address
                      </button>
                    </div>

                  </form>
                )}

                {/* Continue to Payment Button */}
                <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--cp-secondary)]/10 pt-6">
                  <button
                    type="button"
                    onClick={() => goTo("cart")}
                    className="h-12 px-6 rounded-full border border-[var(--cp-secondary)]/30 text-xs font-bold uppercase text-[var(--cp-secondary)] hover:bg-[var(--cp-secondary)]/5 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (savedDetails) goTo("payment");
                    }}
                    disabled={!savedDetails}
                    className="flex-1 h-12 flex items-center justify-center gap-2 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all disabled:opacity-50"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Payment Method Selection */}
            {step === "payment" && (
              <div className="rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-6 sm:p-8 shadow-sm">
                <div className="mb-6 flex items-center gap-2 border-b border-[var(--cp-secondary)]/10 pb-4">
                  <CreditCard className="h-5 w-5 text-[var(--cp-primary)]" />
                  <h2 className="font-heading text-xl font-bold text-[var(--cp-secondary)]">
                    Select Payment Method
                  </h2>
                </div>

                <div className="space-y-4">
                  
                  {/* 1. UPI */}
                  <label
                    className={`flex flex-col rounded-2xl border p-4 cursor-pointer transition-all ${
                      payment === "upi"
                        ? "border-[var(--cp-primary)] bg-[var(--cp-primary)]/10 ring-2 ring-[var(--cp-primary)]/20 shadow-sm"
                        : "border-[var(--cp-secondary)]/15 bg-white hover:bg-white/80"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Smartphone className="h-5 w-5 text-[var(--cp-primary)] shrink-0" />
                        <div>
                          <h4 className="font-bold text-sm text-[var(--cp-secondary)]">UPI Instant Payment</h4>
                          <p className="text-xs text-[var(--cp-secondary)]/70">Google Pay, PhonePe, Paytm, BHIM or any UPI ID</p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="payment"
                        checked={payment === "upi"}
                        onChange={() => setPayment("upi")}
                        className="accent-[#CC7722]"
                      />
                    </div>
                    {payment === "upi" && (
                      <div className="mt-3 border-t border-[var(--cp-primary)]/20 pt-3 flex flex-wrap gap-2 text-[11px] font-bold text-[var(--cp-primary)]">
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">Google Pay</span>
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">PhonePe</span>
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">Paytm</span>
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">BHIM UPI</span>
                      </div>
                    )}
                  </label>

                  {/* 2. Credit / Debit Card */}
                  <label
                    className={`flex flex-col rounded-2xl border p-4 cursor-pointer transition-all ${
                      payment === "card"
                        ? "border-[var(--cp-primary)] bg-[var(--cp-primary)]/10 ring-2 ring-[var(--cp-primary)]/20 shadow-sm"
                        : "border-[var(--cp-secondary)]/15 bg-white hover:bg-white/80"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CreditCard className="h-5 w-5 text-[var(--cp-primary)] shrink-0" />
                        <div>
                          <h4 className="font-bold text-sm text-[var(--cp-secondary)]">Credit / Debit Card</h4>
                          <p className="text-xs text-[var(--cp-secondary)]/70">Visa, Mastercard, RuPay, Maestro & American Express</p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="payment"
                        checked={payment === "card"}
                        onChange={() => setPayment("card")}
                        className="accent-[#CC7722]"
                      />
                    </div>
                    {payment === "card" && (
                      <div className="mt-3 border-t border-[var(--cp-primary)]/20 pt-3 flex flex-wrap gap-2 text-[11px] font-bold text-[var(--cp-primary)]">
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">Visa</span>
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">Mastercard</span>
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">RuPay</span>
                      </div>
                    )}
                  </label>

                  {/* 3. Net Banking */}
                  <label
                    className={`flex flex-col rounded-2xl border p-4 cursor-pointer transition-all ${
                      payment === "netbanking"
                        ? "border-[var(--cp-primary)] bg-[var(--cp-primary)]/10 ring-2 ring-[var(--cp-primary)]/20 shadow-sm"
                        : "border-[var(--cp-secondary)]/15 bg-white hover:bg-white/80"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Building className="h-5 w-5 text-[var(--cp-primary)] shrink-0" />
                        <div>
                          <h4 className="font-bold text-sm text-[var(--cp-secondary)]">Net Banking</h4>
                          <p className="text-xs text-[var(--cp-secondary)]/70">HDFC, ICICI, SBI, Axis, Kotak & 50+ Indian Banks</p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="payment"
                        checked={payment === "netbanking"}
                        onChange={() => setPayment("netbanking")}
                        className="accent-[#CC7722]"
                      />
                    </div>
                    {payment === "netbanking" && (
                      <div className="mt-3 border-t border-[var(--cp-primary)]/20 pt-3 flex flex-wrap gap-2 text-[11px] font-bold text-[var(--cp-primary)]">
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">HDFC Bank</span>
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">ICICI Bank</span>
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">SBI</span>
                        <span className="rounded-md bg-white px-2 py-1 border border-[var(--cp-primary)]/20">Axis Bank</span>
                      </div>
                    )}
                  </label>

                  {/* 4. Cash on Delivery (Optional) */}
                  <label
                    className={`flex items-center justify-between rounded-2xl border p-4 cursor-pointer transition-all ${
                      payment === "cod"
                        ? "border-[var(--cp-primary)] bg-[var(--cp-primary)]/10 ring-2 ring-[var(--cp-primary)]/20 shadow-sm"
                        : "border-[var(--cp-secondary)]/15 bg-white hover:bg-white/80"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Wallet className="h-5 w-5 text-[var(--cp-primary)] shrink-0" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-[var(--cp-secondary)]">Cash on Delivery (COD)</h4>
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-800">
                            Optional
                          </span>
                        </div>
                        <p className="text-xs text-[var(--cp-secondary)]/70">Pay cash upon delivery at your doorstep</p>
                      </div>
                    </div>
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === "cod"}
                      onChange={() => setPayment("cod")}
                      className="accent-[#CC7722]"
                    />
                  </label>

                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--cp-secondary)]/10 pt-6">
                  <button
                    type="button"
                    onClick={() => goTo("address")}
                    className="h-12 px-6 rounded-full border border-[var(--cp-secondary)]/30 text-xs font-bold uppercase text-[var(--cp-secondary)] hover:bg-[var(--cp-secondary)]/5 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo("review")}
                    className="flex-1 h-12 flex items-center justify-center gap-2 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all"
                  >
                    <span>Review & Confirm Order</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Review & Final Confirmation */}
            {step === "review" && (
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                
                {/* Customer Details Summary Card */}
                <div className="rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-6 sm:p-8 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--cp-secondary)]/10 pb-3">
                    <h3 className="font-heading text-lg font-bold text-[var(--cp-secondary)]">
                      Customer & Delivery Summary
                    </h3>
                    <button type="button" onClick={() => goTo("address")} className="text-xs font-bold text-[var(--cp-primary)] hover:underline">
                      Edit
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[var(--cp-secondary)]">
                    <div><strong>Name:</strong> {savedDetails?.name}</div>
                    <div><strong>Mobile:</strong> +91 {savedDetails?.mobile}</div>
                    <div><strong>Email:</strong> {savedDetails?.email}</div>
                    <div><strong>Country:</strong> {savedDetails?.country}</div>
                    <div className="sm:col-span-2"><strong>Delivery Address:</strong> {savedDetails?.address}, {savedDetails?.city}, {savedDetails?.state} — {savedDetails?.pincode}</div>
                    <div><strong>Delivery Method:</strong> {savedDetails?.deliveryMethod === "sameday" ? "Same-Day Dispatch (₹249)" : savedDetails?.deliveryMethod === "priority" ? "Priority Air (₹149)" : "Standard Delivery"}</div>
                    <div><strong>Payment Method:</strong> {payment === "upi" ? "UPI Instant Payment" : payment === "card" ? "Credit / Debit Card" : payment === "netbanking" ? "Net Banking" : "Cash on Delivery (COD)"}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => goTo("payment")}
                    className="h-12 px-6 rounded-full border border-[var(--cp-secondary)]/30 text-xs font-bold uppercase text-[var(--cp-secondary)] hover:bg-[var(--cp-secondary)]/5 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 h-14 flex items-center justify-center gap-2 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-[0_10px_28px_-8px_rgba(204,119,34,0.6)] transition-all hover:bg-[var(--cp-secondary)] hover:shadow-lg"
                  >
                    <span>Place Order Now</span>
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* Right Column: Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6 rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-6 shadow-sm">
              <h3 className="font-heading text-xl font-bold text-[var(--cp-secondary)] border-b border-[var(--cp-secondary)]/10 pb-4">
                Order Summary
              </h3>

              {/* Items List */}
              <div className="space-y-3 max-h-[200px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs text-[var(--cp-secondary)]">
                    <span className="truncate pr-2 font-medium">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-bold shrink-0">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>

              {/* Promo Code Input */}
              <div className="border-t border-[var(--cp-secondary)]/10 pt-4">
                {promoApplied && appliedPromo ? (
                  <div className="flex items-center justify-between rounded-xl bg-emerald-50/80 p-3 border border-emerald-200/80">
                    <div>
                      <p className="text-xs font-bold text-emerald-900">
                        Coupon <strong className="uppercase">'{appliedPromo.code}'</strong> Applied!
                      </p>
                      <p className="text-[11px] font-medium text-emerald-700">
                        {appliedPromo.type === "percent" ? `${appliedPromo.discount}% OFF` : `₹${appliedPromo.discount} OFF`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemovePromo}
                      className="rounded-lg bg-emerald-100 px-2.5 py-1 text-emerald-800 hover:bg-emerald-200 transition-colors text-xs font-bold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="PROMO CODE"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1 rounded-xl border border-[var(--cp-secondary)]/20 bg-white px-3 py-2 text-xs text-[var(--cp-secondary)] outline-none uppercase font-semibold placeholder:text-[var(--cp-secondary)]/40"
                      />
                      <button
                        type="button"
                        onClick={() => handleApplyPromo()}
                        className="rounded-xl bg-[var(--cp-secondary)] px-4 py-2 text-xs font-bold text-[var(--cp-bg)] hover:bg-[var(--cp-primary)] transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && (
                      <p className="mt-1 text-xs font-semibold text-red-600">{promoError}</p>
                    )}
                  </>
                )}
              </div>

              {/* Cost Calculation */}
              <div className="border-t border-[var(--cp-secondary)]/10 pt-4 space-y-2.5 text-xs text-[var(--cp-secondary)]/80">
                <div className="flex justify-between"><span>Subtotal</span><span className="font-bold">₹{subtotal.toLocaleString("en-IN")}</span></div>
                {discount > 0 && <div className="flex justify-between text-emerald-700 font-semibold"><span>Discount</span><span>-₹{discount}</span></div>}
                <div className="flex justify-between"><span>Delivery Charge</span><span className="font-bold">{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span></div>
                <div className="flex justify-between"><span>GST (5%)</span><span className="font-bold">₹{gstAmount.toLocaleString("en-IN")}</span></div>
                
                <div className="border-t border-[var(--cp-secondary)]/10 pt-3 flex justify-between items-baseline font-heading text-lg font-bold text-[var(--cp-secondary)]">
                  <span>Total Payable</span>
                  <span className="text-2xl font-extrabold">₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="rounded-2xl bg-[var(--cp-primary)]/[0.04] p-3 text-[11px] text-[var(--cp-secondary)]/70 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--cp-primary)] shrink-0" />
                <span>100% Encrypted & Secure Checkout</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
