"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  LayoutDashboard,
  User,
  MapPin,
  Package,
  Heart,
  KeyRound,
  LogOut,
  ShoppingBag,
  Trash2,
  CheckCircle,
  Eye,
  EyeOff,
  Building,
  Sparkles,
  Phone,
  Mail,
  Wallet,
  Smartphone,
  CreditCard,
  Building2,
  Clock,
  ArrowRight
} from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import type { Product } from "@/lib/products-data";

type Tab = "dashboard" | "profile" | "addresses" | "orders" | "wishlist";

export default function AccountPage() {
  const router = useRouter();
  const { orders, wishlist, addToCart, toggleWishlist, isInCart } = useStore();
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Profile Form State
  const [userInfo, setUserInfo] = useState({
    name: "User",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  const [profileForm, setProfileForm] = useState({
    name: "",
    phone: "",
    email: "",
  });

  // Address Edit Form State
  const [addressForm, setAddressForm] = useState({
    address: "",
    pincode: "",
    city: "",
    state: "",
    country: "India",
  });
  const [isLoadingPincode, setIsLoadingPincode] = useState(false);
  const [pincodeMsg, setPincodeMsg] = useState("");

  // Change Password Form State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }

    const name = localStorage.getItem("userName") || localStorage.getItem("name") || "User";
    const phone = localStorage.getItem("userPhone") || localStorage.getItem("phone") || "";
    const email = localStorage.getItem("userEmail") || localStorage.getItem("email") || "";
    const address = localStorage.getItem("userAddress") || localStorage.getItem("address") || "";
    const city = localStorage.getItem("userCity") || localStorage.getItem("city") || "";
    const state = localStorage.getItem("userState") || localStorage.getItem("state") || "";
    const pincode = localStorage.getItem("userPincode") || localStorage.getItem("pincode") || "";
    const country = localStorage.getItem("userCountry") || localStorage.getItem("country") || "India";

    setUserInfo({ name, phone, email, address, city, state, pincode, country });
    setProfileForm({ name, phone, email });
    setAddressForm({ address, pincode, city, state, country });
  }, [router]);

  // Pincode auto-fetch effect for Address tab
  useEffect(() => {
    const pin = addressForm.pincode.trim();
    if (pin.length === 6 && /^\d+$/.test(pin)) {
      setIsLoadingPincode(true);
      const prefix3 = pin.substring(0, 3);
      const prefix2 = pin.substring(0, 2);
      let fastCity = "";
      let fastState = "";

      if (["395", "394"].includes(prefix3)) { fastCity = "Surat"; fastState = "Gujarat"; }
      else if (["380", "382"].includes(prefix3)) { fastCity = "Ahmedabad"; fastState = "Gujarat"; }
      else if (["390", "391"].includes(prefix3)) { fastCity = "Vadodara"; fastState = "Gujarat"; }
      else if (["360", "361"].includes(prefix3)) { fastCity = "Rajkot"; fastState = "Gujarat"; }
      else if (["364"].includes(prefix3)) { fastCity = "Bhavnagar"; fastState = "Gujarat"; }
      else if (["400", "401"].includes(prefix3)) { fastCity = "Mumbai"; fastState = "Maharashtra"; }
      else if (["411", "412"].includes(prefix3)) { fastCity = "Pune"; fastState = "Maharashtra"; }
      else if (prefix2 === "11") { fastCity = "Delhi"; fastState = "Delhi"; }
      else if (prefix2.startsWith("3")) { fastState = "Gujarat"; }
      else if (prefix2.startsWith("4")) { fastState = "Maharashtra"; }

      if (fastCity) setAddressForm(prev => ({ ...prev, city: fastCity }));
      if (fastState) setAddressForm(prev => ({ ...prev, state: fastState }));

      fetch(`https://api.postalpincode.in/pincode/${pin}`)
        .then(res => res.json())
        .then(data => {
          if (data && data[0]?.Status === "Success" && data[0]?.PostOffice?.length > 0) {
            const postOffice = data[0].PostOffice[0];
            const fetchedCity = postOffice.District || postOffice.Block || postOffice.Name;
            const fetchedState = postOffice.State;
            const fetchedCountry = postOffice.Country || "India";

            setAddressForm(prev => ({
              ...prev,
              city: fetchedCity,
              state: fetchedState,
              country: fetchedCountry
            }));
            setPincodeMsg(`Auto-filled: ${fetchedCity}, ${fetchedState}, ${fetchedCountry} ✓`);
          } else if (fastState) {
            setPincodeMsg(`Auto-filled: ${fastCity || fastState}, ${fastState}, India ✓`);
          } else {
            setPincodeMsg("Pincode not found.");
          }
        })
        .catch(() => {
          if (fastState) setPincodeMsg(`Auto-filled: ${fastCity || fastState}, ${fastState}, India ✓`);
        })
        .finally(() => setIsLoadingPincode(false));
    } else {
      setPincodeMsg("");
    }
  }, [addressForm.pincode]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("userName", profileForm.name);
    localStorage.setItem("userPhone", profileForm.phone);
    localStorage.setItem("userEmail", profileForm.email);
    setUserInfo(prev => ({ ...prev, name: profileForm.name, phone: profileForm.phone, email: profileForm.email }));
    window.dispatchEvent(new Event("login-status-change"));
    showToast("Profile details updated successfully! ✓");
  };

  const handleAddressSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("userAddress", addressForm.address);
    localStorage.setItem("userPincode", addressForm.pincode);
    localStorage.setItem("userCity", addressForm.city);
    localStorage.setItem("userState", addressForm.state);
    localStorage.setItem("userCountry", addressForm.country);
    setUserInfo(prev => ({
      ...prev,
      address: addressForm.address,
      pincode: addressForm.pincode,
      city: addressForm.city,
      state: addressForm.state,
      country: addressForm.country
    }));
    showToast("Delivery address updated successfully! ✓");
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    if (!passwordForm.currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters long.");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    showToast("Password changed successfully! 🔑");
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userPhone");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userAddress");
    localStorage.removeItem("userCity");
    localStorage.removeItem("userState");
    localStorage.removeItem("userPincode");
    localStorage.removeItem("userCountry");
    localStorage.removeItem("orders");
    window.dispatchEvent(new Event("login-status-change"));
    window.location.href = "/";
  };

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="min-h-screen bg-[var(--cp-bg)] pt-8 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Toast Alert */}
        {toastMessage && (
          <div className="fixed top-24 right-6 z-[100] rounded-2xl bg-[var(--cp-secondary)] px-5 py-3 text-xs font-bold text-white shadow-xl flex items-center gap-2 border border-white/20 animate-fade-in">
            <Sparkles className="h-4 w-4 text-[var(--cp-primary)]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Back Link */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--cp-secondary)]/70 hover:text-[var(--cp-primary)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Store
        </Link>

        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[280px_1fr]">

          {/* Sidebar Menu */}
          <div className="flex h-fit flex-col overflow-hidden rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-white p-6 shadow-sm">

            {/* Avatar & User Header */}
            <div className="mb-6 flex items-center gap-3.5 pb-6 border-b border-[var(--cp-secondary)]/10">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--cp-primary)] text-xl font-bold text-[var(--cp-bg)] shadow-md">
                {userInfo.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="truncate font-heading text-base font-bold text-[var(--cp-secondary)]">
                  {userInfo.name}
                </span>
                <span className="truncate text-xs font-semibold text-[var(--cp-primary)]">
                  {userInfo.phone ? `+91 ${userInfo.phone}` : userInfo.email || "Registered Customer"}
                </span>
              </div>
            </div>

            {/* Navigation Buttons */}
            <nav className="flex flex-col gap-1.5">

              <button
                type="button"
                onClick={() => setActiveTab("dashboard")}
                className={`flex w-full items-center gap-3.5 rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === "dashboard"
                  ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-sm"
                  : "text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10"
                  }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className={`flex w-full items-center gap-3.5 rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === "profile"
                  ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-sm"
                  : "text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10"
                  }`}
              >
                <User className="h-4 w-4" />
                Profile
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("addresses")}
                className={`flex w-full items-center gap-3.5 rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === "addresses"
                  ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-sm"
                  : "text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10"
                  }`}
              >
                <MapPin className="h-4 w-4" />
                Addresses
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("orders")}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === "orders"
                  ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-sm"
                  : "text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10"
                  }`}
              >
                <div className="flex items-center gap-3.5">
                  <Package className="h-4 w-4" />
                  Orders
                </div>
                {orders.length > 0 && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${activeTab === "orders" ? "bg-[var(--cp-bg)] text-[var(--cp-primary)]" : "bg-[var(--cp-primary)]/15 text-[var(--cp-primary)]"}`}>
                    {orders.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("wishlist")}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all ${activeTab === "wishlist"
                  ? "bg-[var(--cp-primary)] text-[var(--cp-bg)] shadow-sm"
                  : "text-[var(--cp-secondary)] hover:bg-[var(--cp-primary)]/10"
                  }`}
              >
                <div className="flex items-center gap-3.5">
                  <Heart className="h-4 w-4" />
                  Wishlist
                </div>
                {wishlist.length > 0 && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${activeTab === "wishlist" ? "bg-[var(--cp-bg)] text-[var(--cp-primary)]" : "bg-[var(--cp-primary)]/15 text-[var(--cp-primary)]"}`}>
                    {wishlist.length}
                  </span>
                )}
              </button>

              <div className="my-3 border-t border-[var(--cp-secondary)]/10" />

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3.5 rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>

            </nav>
          </div>

          {/* Main Tab Content */}
          <div className="flex min-h-[500px] flex-col rounded-[2.5rem] border border-[var(--cp-secondary)]/10 bg-white p-6 sm:p-10 shadow-sm">

            {/* 1. DASHBOARD TAB */}
            {activeTab === "dashboard" && (
              <div className="flex flex-col gap-6">
                <div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--cp-secondary)]">
                    Welcome back, {userInfo.name}! 👋
                  </h2>
                  <p className="mt-1 text-xs text-[var(--cp-secondary)]/70">
                    Here's a quick overview of your account activity at Jay Bhavani Dairy.
                  </p>
                </div>

                {/* Overview Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">

                  <div className="rounded-2xl border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/5 p-5 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">Total Orders</span>
                      <Package className="h-5 w-5 text-[var(--cp-primary)]" />
                    </div>
                    <span className="font-heading text-3xl font-bold text-[var(--cp-secondary)]">{orders.length}</span>
                  </div>

                  <div className="rounded-2xl border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/5 p-5 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">Total Spent</span>
                      <Wallet className="h-5 w-5 text-[var(--cp-primary)]" />
                    </div>
                    <span className="font-heading text-3xl font-bold text-[var(--cp-secondary)]">₹{totalSpent.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="rounded-2xl border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/5 p-5 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)]">Saved Wishlist</span>
                      <Heart className="h-5 w-5 text-[var(--cp-primary)]" />
                    </div>
                    <span className="font-heading text-3xl font-bold text-[var(--cp-secondary)]">{wishlist.length}</span>
                  </div>

                </div>





              </div>
            )}

            {/* 2. PROFILE TAB */}
            {activeTab === "profile" && (
              <form onSubmit={handleProfileSave} className="flex flex-col gap-6 max-w-xl">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-[var(--cp-secondary)] flex items-center gap-2">
                    <User className="h-6 w-6 text-[var(--cp-primary)]" /> Personal Profile
                  </h2>
                  <p className="mt-1 text-xs text-[var(--cp-secondary)]/70">
                    Update your account details and contact information.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3 h-4 w-4 text-[var(--cp-secondary)]/40" />
                      <input
                        required
                        type="text"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-2.5 pl-10 text-xs font-semibold text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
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
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value.replace(/\D/g, "") })}
                        className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-2.5 pl-10 text-xs font-semibold text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3 h-4 w-4 text-[var(--cp-secondary)]/40" />
                      <input
                        required
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-2.5 pl-10 text-xs font-semibold text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="h-12 w-fit px-8 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all"
                >
                  Save Profile Changes
                </button>
              </form>
            )}

            {/* 3. ADDRESSES TAB */}
            {activeTab === "addresses" && (
              <form onSubmit={handleAddressSave} className="flex flex-col gap-6 max-w-xl">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-[var(--cp-secondary)] flex items-center gap-2">
                    <MapPin className="h-6 w-6 text-[var(--cp-primary)]" /> Delivery Addresses
                  </h2>
                  <p className="mt-1 text-xs text-[var(--cp-secondary)]/70">
                    Manage your primary delivery address for instant checkout.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Street Address */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                      Street / Flat / House Address *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="House / Flat No, Street, Area..."
                      value={addressForm.address}
                      onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })}
                      className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                    />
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
                      value={addressForm.pincode}
                      onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value.replace(/\D/g, "") })}
                      className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-2.5 text-xs font-semibold text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                    />
                    {pincodeMsg && (
                      <p className={`mt-1 text-[11px] font-medium ${pincodeMsg.includes("Auto-filled") ? "text-emerald-700 font-bold" : "text-[var(--cp-primary)]"}`}>
                        {pincodeMsg}
                      </p>
                    )}
                  </div>

                  {/* Country & State */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                        Country *
                      </label>
                      <input
                        required
                        type="text"
                        value={addressForm.country}
                        onChange={(e) => setAddressForm({ ...addressForm, country: e.target.value })}
                        className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)] font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                        State *
                      </label>
                      <input
                        required
                        type="text"
                        value={addressForm.state}
                        onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                        className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)] font-semibold"
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--cp-secondary)] mb-1">
                      City / Town *
                    </label>
                    <input
                      required
                      type="text"
                      value={addressForm.city}
                      onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                      className="w-full rounded-xl border border-[var(--cp-secondary)]/20 px-4 py-2.5 text-xs text-[var(--cp-secondary)] outline-none focus:border-[var(--cp-primary)]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="h-12 w-fit px-8 rounded-full bg-[var(--cp-primary)] text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all"
                >
                  Save Address
                </button>
              </form>
            )}

            {/* 4. ORDERS TAB */}
            {activeTab === "orders" && (
              <div className="flex flex-col gap-6">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-[var(--cp-secondary)] flex items-center gap-2">
                    <Package className="h-6 w-6 text-[var(--cp-primary)]" /> Order History
                  </h2>
                  <p className="mt-1 text-xs text-[var(--cp-secondary)]/70">
                    Track and review all your past orders.
                  </p>
                </div>

                {orders.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Package className="h-12 w-12 text-[var(--cp-primary)]/40 mb-3" />
                    <h3 className="font-heading text-xl font-bold text-[var(--cp-secondary)]">No orders placed yet</h3>
                    <p className="mt-1 text-xs text-[var(--cp-secondary)]/60">Your placed orders will show up here.</p>
                    <Link
                      href="/products"
                      className="mt-6 rounded-full bg-[var(--cp-primary)] px-6 py-3 text-xs font-bold uppercase text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all"
                    >
                      Explore Products
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {orders.map((order) => {
                      const PaymentIcon = order.payment === "cod" ? Wallet : order.payment === "upi" ? Smartphone : order.payment === "netbanking" ? Building2 : CreditCard;
                      const paymentLabel = order.payment === "cod" ? "Cash on Delivery" : order.payment === "upi" ? "UPI" : order.payment === "netbanking" ? "Net Banking" : "Card";

                      return (
                        <div key={order.id} className="rounded-3xl border border-[var(--cp-secondary)]/10 bg-white p-5 hover:border-[var(--cp-primary)]/30 hover:shadow-md transition-all">

                          {/* Order Header Bar */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[var(--cp-secondary)]/10">
                            <Link href={`/orders/${order.id}`} className="group flex items-center gap-2">
                              <span className="font-heading text-base font-bold text-[var(--cp-secondary)] group-hover:text-[var(--cp-primary)] transition-colors">
                                Order #{order.id}
                              </span>
                              <span className="text-xs font-semibold text-[var(--cp-secondary)]/60">
                                • {new Date(order.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                              </span>
                            </Link>

                            <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" /> Order Placed
                            </span>
                          </div>

                          {/* Product Items List (Left: Image | Right: Name | Niche: Payment with Method) */}
                          <div className="divide-y divide-[var(--cp-secondary)]/10 py-1">
                            {order.items.map((item) => (
                              <Link
                                key={item.id}
                                href={`/orders/${order.id}`}
                                className="py-3 flex items-center gap-4 group/item hover:bg-[var(--cp-primary)]/[0.03] px-2 rounded-2xl transition-all"
                              >
                                {/* Left Side: Product Image */}
                                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--cp-secondary)]/10 bg-[var(--cp-primary)]/[0.04] p-1 flex items-center justify-center">
                                  {item.image ? (
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="h-full w-full object-cover rounded-xl transition-transform duration-300 group-hover/item:scale-105"
                                    />
                                  ) : (
                                    <ShoppingBag className="h-7 w-7 text-[var(--cp-primary)]" />
                                  )}
                                </div>

                                {/* Baju me: Product Name, Niche: Payment with method */}
                                <div className="flex flex-1 flex-col justify-center min-w-0">
                                  <div className="flex items-baseline justify-between gap-2">
                                    <h4 className="font-heading text-sm font-bold text-[var(--cp-secondary)] group-hover/item:text-[var(--cp-primary)] transition-colors truncate">
                                      {item.name} <span className="text-xs font-semibold text-[var(--cp-secondary)]/60">× {item.quantity}</span>
                                    </h4>
                                    <span className="font-heading text-sm font-bold text-[var(--cp-secondary)] shrink-0">
                                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                    </span>
                                  </div>

                                  <div className="mt-1 flex items-center justify-between text-xs text-[var(--cp-secondary)]/75">
                                    <span className="flex items-center gap-1.5 font-medium">
                                      <PaymentIcon className="h-3.5 w-3.5 text-[var(--cp-primary)] shrink-0" />
                                      <span>Payment Method: <strong className="text-[var(--cp-secondary)]">{paymentLabel}</strong></span>
                                    </span>
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>

                          {/* Footer Bar */}
                          <div className="pt-3.5 border-t border-[var(--cp-secondary)]/10 flex items-center justify-between">
                            <span className="text-xs font-semibold text-[var(--cp-secondary)]/70">
                              Total Order Amount: <strong className="font-heading text-base font-bold text-[var(--cp-secondary)]">₹{order.total.toLocaleString("en-IN")}</strong>
                            </span>
                            <Link
                              href={`/orders/${order.id}`}
                              className="rounded-full bg-[var(--cp-primary)] px-5 py-2 text-xs font-bold text-[var(--cp-bg)] shadow-sm hover:bg-[var(--cp-secondary)] transition-all"
                            >
                              View Order Details →
                            </Link>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 5. WISHLIST TAB */}
            {activeTab === "wishlist" && (
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-[var(--cp-secondary)] flex items-center gap-2">
                      <Heart className="h-6 w-6 text-[var(--cp-primary)] fill-[var(--cp-primary)]" /> Saved Wishlist ({wishlist.length})
                    </h2>
                    <p className="mt-1 text-xs text-[var(--cp-secondary)]/70">
                      Your saved favorite items.
                    </p>
                  </div>
                  <Link href="/wishlist" className="text-xs font-bold text-[var(--cp-primary)] hover:underline flex items-center gap-1">
                    Full Wishlist Page <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {wishlist.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Heart className="h-12 w-12 text-[var(--cp-primary)]/40 mb-3" />
                    <h3 className="font-heading text-xl font-bold text-[var(--cp-secondary)]">No saved products yet</h3>
                    <Link
                      href="/products"
                      className="mt-6 rounded-full bg-[var(--cp-primary)] px-6 py-3 text-xs font-bold uppercase text-[var(--cp-bg)] shadow-md hover:bg-[var(--cp-secondary)] transition-all"
                    >
                      Explore Products
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlist.map((product) => (
                      <div key={product.id} className="flex items-center gap-4 rounded-2xl border border-[var(--cp-secondary)]/10 p-3 bg-white">
                        <img src={product.image} alt={product.name} className="h-16 w-16 rounded-xl object-cover" />
                        <div className="flex-1 overflow-hidden">
                          <h4 className="font-bold text-xs text-[var(--cp-secondary)] truncate">{product.name}</h4>
                          <span className="font-heading text-sm font-bold text-[var(--cp-primary)]">₹{product.price}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <button
                            onClick={() => {
                              if (!isInCart(product.id)) addToCart(product);
                              toggleWishlist(product);
                              showToast(`Moved '${product.name}' to Cart! 🛒`);
                            }}
                            className="p-2 rounded-xl bg-[var(--cp-primary)] text-white hover:bg-[var(--cp-secondary)] transition-colors"
                            title="Move to Cart"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              toggleWishlist(product);
                              showToast(`Removed '${product.name}' from Wishlist.`);
                            }}
                            className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-500 hover:text-white transition-colors"
                            title="Remove"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
