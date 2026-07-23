"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Package,
  MapPin,
  Heart,
  User,
  LogOut,
  Box,
  Wallet,
  Smartphone,
  CreditCard
} from "lucide-react";
import { useStore } from "@/contexts/StoreContext";

type Tab = "orders" | "addresses" | "favourites" | "profile";

export default function AccountPage() {
  const router = useRouter();
  const { orders } = useStore();
  const [activeTab, setActiveTab] = useState<Tab>("orders");
  const [userInfo, setUserInfo] = useState({
    name: "User",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  useEffect(() => {
    // Redirect if not logged in
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }
    
    setUserInfo({
      name: localStorage.getItem("userName") || "User",
      phone: localStorage.getItem("userPhone") || "",
      address: localStorage.getItem("userAddress") || "",
      city: localStorage.getItem("userCity") || "",
      state: localStorage.getItem("userState") || "",
      pincode: localStorage.getItem("userPincode") || ""
    });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userPhone");
    localStorage.removeItem("userAddress");
    localStorage.removeItem("userCity");
    localStorage.removeItem("userState");
    localStorage.removeItem("userPincode");
    
    // Clear user-specific store data
    localStorage.removeItem("orders");
    
    window.dispatchEvent(new Event("login-status-change"));
    
    // Force a hard reload to clear the in-memory Zustand/Context store
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-bg-primary pt-8 pb-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        
        {/* Back Button */}
        <Link 
          href="/" 
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-card shadow-sm">
            <ArrowLeft className="h-4 w-4" />
          </div>
          Back
        </Link>

        {/* Page Title */}
        <h1 className="mb-10 font-heading text-4xl font-medium text-text-primary">
          My Account
        </h1>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[300px_1fr]">
          
          {/* Sidebar */}
          <div className="flex h-fit flex-col overflow-hidden rounded-[2rem] bg-bg-card shadow-sm">
            {/* User Info */}
            <div className="flex items-center gap-4 p-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-primary text-xl font-semibold text-text-on-accent">
                {userInfo.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="truncate font-semibold text-text-primary">
                  {userInfo.name}
                </span>
                <span className="text-sm text-text-secondary">
                  {userInfo.phone ? `+91 ${userInfo.phone}` : "No phone added"}
                </span>
              </div>
            </div>

            {/* Menu */}
            <nav className="flex flex-col px-4 pb-4 gap-2">
              <button
                onClick={() => setActiveTab("orders")}
                className={`flex w-full items-center gap-4 rounded-full px-5 py-4 text-sm font-semibold transition-colors ${
                  activeTab === "orders" 
                    ? "bg-accent-primary text-text-on-accent"
                    : "text-text-primary hover:bg-bg-hover"
                }`}
              >
                <Package className="h-5 w-5" />
                Orders
              </button>

              <button
                onClick={() => setActiveTab("addresses")}
                className={`flex w-full items-center gap-4 rounded-full px-5 py-4 text-sm font-semibold transition-colors ${
                  activeTab === "addresses" 
                    ? "bg-accent-primary text-text-on-accent"
                    : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                }`}
              >
                <MapPin className="h-5 w-5" />
                Addresses
              </button>

              <button
                onClick={() => setActiveTab("favourites")}
                className={`flex w-full items-center gap-4 rounded-full px-5 py-4 text-sm font-semibold transition-colors ${
                  activeTab === "favourites" 
                    ? "bg-accent-primary text-text-on-accent"
                    : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                }`}
              >
                <Heart className="h-5 w-5" />
                Favourites
              </button>

              <button
                onClick={() => setActiveTab("profile")}
                className={`flex w-full items-center gap-4 rounded-full px-5 py-4 text-sm font-semibold transition-colors ${
                  activeTab === "profile" 
                    ? "bg-accent-primary text-text-on-accent"
                    : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                }`}
              >
                <User className="h-5 w-5" />
                Profile
              </button>
              
              <div className="my-2 border-t border-border-theme"></div>

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-4 rounded-full px-5 py-4 text-sm font-semibold text-accent-secondary transition-colors hover:bg-bg-hover"
              >
                <LogOut className="h-5 w-5" />
                Sign Out
              </button>
            </nav>
          </div>

          {/* Main Content Area */}
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-[2rem] bg-bg-card p-12 text-center shadow-sm">
            {activeTab === "orders" && (
              orders.length === 0 ? (
                <div className="flex max-w-md flex-col items-center">
                  <Box className="mb-6 h-12 w-12 text-accent-secondary stroke-[1.5]" />
                  <h2 className="mb-3 font-heading text-2xl font-medium text-text-primary">
                    No orders yet
                  </h2>
                  <p className="mb-8 text-sm text-text-secondary">
                    Your placed orders will show up here.
                  </p>
                  <Link
                    href="/products"
                    className="rounded-full bg-accent-primary px-8 py-3.5 text-xs font-bold tracking-widest text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
                  >
                    EXPLORE PRODUCTS
                  </Link>
                </div>
              ) : (
                <div className="flex w-full flex-col gap-5 text-left">
                  {orders.map((order) => {
                    const PaymentIcon = order.payment === "cod" ? Wallet : order.payment === "upi" ? Smartphone : CreditCard;
                    const paymentLabel = order.payment === "cod" ? "Cash on Delivery" : order.payment === "upi" ? "UPI" : "Card";
                    return (
                      <div key={order.id} className="rounded-2xl border border-border-theme p-6">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="font-heading text-lg font-semibold text-text-primary">
                              Order #{order.id.slice(3)}
                            </p>
                            <p className="text-xs text-text-secondary">
                              {new Date(order.placedAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                          <span className="rounded-full bg-accent-primary/20 px-3 py-1 text-xs font-semibold text-accent-secondary">
                            Placed
                          </span>
                        </div>

                        <div className="flex flex-col gap-2">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex items-center justify-between text-sm">
                              <span className="truncate pr-3 text-text-secondary">
                                {item.name} × {item.quantity}
                              </span>
                              <span className="shrink-0 font-medium text-text-primary">
                                ₹{item.price * item.quantity}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-border-theme pt-4">
                          <span className="flex items-center gap-2 text-xs text-text-secondary">
                            <PaymentIcon className="h-4 w-4 text-accent-secondary" />
                            {paymentLabel}
                          </span>
                          <span className="font-heading text-lg font-bold text-text-primary">
                            ₹{order.total}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            )}
            
            {activeTab === "addresses" && (
              <div className="flex w-full max-w-md flex-col text-left">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="h-6 w-6 text-accent-secondary" />
                  <h2 className="font-heading text-2xl font-medium text-text-primary">
                    Saved Addresses
                  </h2>
                </div>
                
                {userInfo.address ? (
                  <div className="rounded-2xl border border-border-theme p-6 bg-bg-primary">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-block rounded-full bg-accent-primary/20 px-3 py-1 text-xs font-semibold text-accent-secondary">
                        HOME
                      </span>
                    </div>
                    <p className="font-semibold text-text-primary mb-1">{userInfo.name}</p>
                    <p className="text-sm text-text-secondary leading-relaxed mb-4">
                      {userInfo.address}<br />
                      {userInfo.city}, {userInfo.state} {userInfo.pincode}
                    </p>
                    <p className="text-sm font-medium text-text-primary">
                      +91 {userInfo.phone}
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-10 opacity-60">
                    <p className="text-sm text-text-secondary">No addresses saved yet.</p>
                  </div>
                )}
              </div>
            )}
            
            {activeTab !== "orders" && activeTab !== "addresses" && (
              <div className="flex max-w-md flex-col items-center opacity-60">
                <h2 className="mb-3 font-heading text-xl font-medium text-text-primary">
                  Coming Soon
                </h2>
                <p className="text-sm text-text-secondary">
                  This section is currently under development.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
