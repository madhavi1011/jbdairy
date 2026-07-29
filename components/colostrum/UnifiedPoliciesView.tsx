"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  RotateCcw,
  Truck,
  Lock,
  FileText,
  Cookie,
  MapPin,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Clock,
  CircleDollarSign,
  Database,
  UserCheck,
  Info,
  Sliders,
  Save,
  Check,
  Sparkles,
  ChevronRight,
  ShieldAlert,
  Building2,
  Search,
  BookOpen,
  ShoppingBag,
  Heart,
  Phone,
  HelpCircle
} from "lucide-react";

export type PolicyTab = "return" | "shipping" | "privacy" | "terms" | "cookie" | "sitemap";

interface PolicyMenuItem {
  id: PolicyTab;
  label: string;
  shortLabel: string;
  icon: any;
  href: string;
  description: string;
}

const MENU_ITEMS: PolicyMenuItem[] = [
  {
    id: "return",
    label: "Return & Replacement Policy",
    shortLabel: "Return Policy",
    icon: RotateCcw,
    href: "/return-policy",
    description: "7-Day Easy Returns & Doorstep Replacement Guarantee",
  },
  {
    id: "shipping",
    label: "Shipping Policy",
    shortLabel: "Shipping Policy",
    icon: Truck,
    href: "/shipping-policy",
    description: "Same-Day Dispatch & Priority Express Delivery Across India",
  },
  {
    id: "privacy",
    label: "Privacy Policy",
    shortLabel: "Privacy Policy",
    icon: Lock,
    href: "/privacy-policy",
    description: "100% Data Protection & Bank-Grade 256-Bit SSL Encryption",
  },
  {
    id: "terms",
    label: "Terms & Conditions",
    shortLabel: "Terms & Conditions",
    icon: FileText,
    href: "/terms-of-service",
    description: "E-Commerce Terms of Service & Colostrum Quality Standards",
  },
  {
    id: "cookie",
    label: "Cookie Policy",
    shortLabel: "Cookie Policy",
    icon: Cookie,
    href: "/cookie-policy",
    description: "Cookie Preferences & Session Storage Settings",
  },
  {
    id: "sitemap",
    label: "Sitemap",
    shortLabel: "Sitemap",
    icon: MapPin,
    href: "/sitemap",
    description: "Complete Site Directory & Fast Navigation Links",
  },
];

interface Props {
  initialTab?: PolicyTab;
}

export function UnifiedPoliciesView({ initialTab = "return" }: Props) {
  const [activeTab, setActiveTab] = useState<PolicyTab>(initialTab);

  // Cookie Preference States
  const [cookieAnalytics, setCookieAnalytics] = useState(true);
  const [cookieMarketing, setCookieMarketing] = useState(false);
  const [cookieSaved, setCookieSaved] = useState(false);

  // Return Sub-Tabs
  const [returnSubTab, setReturnSubTab] = useState<"process" | "timeline" | "conditions">("process");

  // Shipping Sub-Tabs
  const [shippingSubTab, setShippingSubTab] = useState<"timeline" | "charges" | "areas">("timeline");

  // Privacy Sub-Tabs
  const [privacySubTab, setPrivacySubTab] = useState<"collection" | "security" | "rights">("collection");

  const currentMenu = MENU_ITEMS.find((m) => m.id === activeTab) || MENU_ITEMS[0];
  const IconComponent = currentMenu.icon;

  const handleSaveCookiePref = () => {
    setCookieSaved(true);
    setTimeout(() => setCookieSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[var(--cp-bg)] pt-4 pb-24 font-sans text-gray-800">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        
        {/* Top Header Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 bg-white px-5 py-4 rounded-2xl shadow-sm border border-gray-200/80">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-bold text-gray-700 hover:text-[#8B5E3C] transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#8B5E3C]" /> Back to Home
          </Link>
          
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] bg-[#8B5E3C]/10 px-3 py-1 rounded-full flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" /> Jay Bhavani Policy Hub
            </span>
          </div>
        </div>

        {/* Dynamic Page Banner */}
        <div className="mb-8 text-center bg-white p-8 rounded-3xl shadow-sm border border-gray-200/80">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8B5E3C]/10 text-[#8B5E3C] mb-3">
            <IconComponent className="h-7 w-7" />
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900">
            {currentMenu.label}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
            {currentMenu.description}
          </p>
        </div>

        {/* TOP MENU BUTTONS BAR (All 6 Policy Links) */}
        <div className="mb-10 rounded-3xl bg-white p-3 shadow-md border border-gray-200/80">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[#8B5E3C] px-3 py-1 mb-2 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" /> Select Policy Page / Section:
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {MENU_ITEMS.map((item) => {
              const ItemIcon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl p-3 text-center transition-all duration-300 ${
                    isActive
                      ? "bg-[#8B5E3C] text-white shadow-lg scale-[1.03] ring-2 ring-[#8B5E3C]/30"
                      : "bg-gray-50 text-gray-700 hover:bg-[#8B5E3C]/10 hover:text-[#8B5E3C] border border-gray-200/60"
                  }`}
                >
                  <ItemIcon className={`h-5 w-5 ${isActive ? "text-amber-200" : "text-[#8B5E3C]"}`} />
                  <span className="text-[11px] font-bold leading-tight">
                    {item.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CONTENT DISPLAY AREA */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            
            {/* 1. RETURN & REPLACEMENT POLICY */}
            {activeTab === "return" && (
              <motion.div
                key="return"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Sub Tab Navigation */}
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setReturnSubTab("process")}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                      returnSubTab === "process" ? "bg-[#8B5E3C] text-white shadow" : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    Return Process
                  </button>
                  <button
                    type="button"
                    onClick={() => setReturnSubTab("timeline")}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                      returnSubTab === "timeline" ? "bg-[#8B5E3C] text-white shadow" : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    Refund Timeline
                  </button>
                  <button
                    type="button"
                    onClick={() => setReturnSubTab("conditions")}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                      returnSubTab === "conditions" ? "bg-[#8B5E3C] text-white shadow" : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    Eligibility Conditions
                  </button>
                </div>

                <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-gray-200/80 space-y-6">
                  {returnSubTab === "process" && (
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <RotateCcw className="h-5 w-5 text-[#8B5E3C]" /> 7-Day Doorstep Replacement Guarantee
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                        We stand 100% behind the purity and quality of our cow colostrum products. If you receive a damaged, expired, or incorrect item, we arrange a <strong>Free Doorstep Reverse Pickup & Instant Replacement</strong> within 7 days.
                      </p>
                      
                      <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-4 space-y-2">
                        <h3 className="font-bold text-amber-950 text-xs uppercase tracking-wider">How to initiate a return:</h3>
                        <ol className="list-decimal pl-5 space-y-1.5 text-xs text-amber-900 font-medium">
                          <li>Go to <strong>My Account &gt; Orders</strong> or WhatsApp (+91 98765 43210).</li>
                          <li>Upload a photo or quick video showing the damaged/defective seal or package.</li>
                          <li>Free reverse pickup is dispatched from your doorstep within 24 hours.</li>
                        </ol>
                      </div>
                    </div>
                  )}

                  {returnSubTab === "timeline" && (
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <Clock className="h-5 w-5 text-emerald-600" /> Fast Refund Processing (24-48 Hours)
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                        Approved refunds are processed directly back to your original payment source or bank account:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
                          <span className="text-[10px] font-extrabold uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">UPI / Wallets</span>
                          <p className="text-xs text-gray-700 mt-2 font-medium">Credited within <strong>24 Hours</strong> of reverse pickup.</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                          <span className="text-[10px] font-extrabold uppercase text-gray-700 bg-gray-200 px-2 py-0.5 rounded-full">Cards & Netbanking</span>
                          <p className="text-xs text-gray-700 mt-2 font-medium">Bank credit takes <strong>2-4 business days</strong>.</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                          <span className="text-[10px] font-extrabold uppercase text-[#8B5E3C] bg-[#8B5E3C]/10 px-2 py-0.5 rounded-full">Cash on Delivery</span>
                          <p className="text-xs text-gray-700 mt-2 font-medium">Instant NEFT / UPI transfer link sent via SMS.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {returnSubTab === "conditions" && (
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <ShieldAlert className="h-5 w-5 text-amber-600" /> Return Guidelines & Cold-Chain Hygiene
                      </h2>
                      <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          Requests must be submitted within 7 days of package delivery.
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          Safety seal must be intact unless item was received damaged or leaking.
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          Fresh chilled liquid colostrum milk issues must be reported within 24 hours.
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* 2. SHIPPING POLICY */}
            {activeTab === "shipping" && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setShippingSubTab("timeline")}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                      shippingSubTab === "timeline" ? "bg-[#8B5E3C] text-white shadow" : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    Dispatch Timelines
                  </button>
                  <button
                    type="button"
                    onClick={() => setShippingSubTab("charges")}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                      shippingSubTab === "charges" ? "bg-[#8B5E3C] text-white shadow" : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    Delivery Charges
                  </button>
                  <button
                    type="button"
                    onClick={() => setShippingSubTab("areas")}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                      shippingSubTab === "areas" ? "bg-[#8B5E3C] text-white shadow" : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    Covered Pincodes
                  </button>
                </div>

                <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-gray-200/80 space-y-6">
                  {shippingSubTab === "timeline" && (
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <Truck className="h-5 w-5 text-[#8B5E3C]" /> Same-Day Cold Express Dispatch
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 mb-4">
                        All orders placed before <strong>2:00 PM</strong> are packed in insulated temperature-locking boxes and dispatched on the same day via BlueDart & Air Express.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
                          <h4 className="font-bold text-emerald-950 text-xs uppercase">Metro Cities (24-48 Hours)</h4>
                          <p className="text-xs text-emerald-900 mt-1">Surat, Ahmedabad, Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Kolkata.</p>
                        </div>
                        <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
                          <h4 className="font-bold text-gray-900 text-xs uppercase">Rest of India (2-4 Days)</h4>
                          <p className="text-xs text-gray-600 mt-1">Delivered via Express Air to Tier 2 & Tier 3 cities across all Indian states.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {shippingSubTab === "charges" && (
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <CircleDollarSign className="h-5 w-5 text-emerald-600" /> 100% Free Shipping & Zero COD Fee
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-5 border border-emerald-300 bg-emerald-50/60 rounded-2xl">
                          <h4 className="font-bold text-emerald-950 text-base">₹0 FREE Delivery</h4>
                          <p className="text-xs text-emerald-900 mt-1">Free express shipping automatically applied to every order at checkout.</p>
                        </div>
                        <div className="p-5 border border-amber-300 bg-amber-50/60 rounded-2xl">
                          <h4 className="font-bold text-amber-950 text-base">₹0 Extra COD Fee</h4>
                          <p className="text-xs text-amber-900 mt-1">Pay Cash on Delivery without paying any extra handling or surcharge fees.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {shippingSubTab === "areas" && (
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-blue-600" /> 19,000+ Pincodes Covered Across India
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 mb-4">
                        Our primary cold-chain dairy hubs operate in Surat & Bhavnagar, Gujarat, connecting to all 28 states and 8 UTs in India.
                      </p>
                      <Link
                        href="/track-order"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#8B5E3C] bg-[#8B5E3C]/10 px-4 py-2 rounded-xl hover:bg-[#8B5E3C] hover:text-white transition-all"
                      >
                        Track Your Live Order Status →
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* 3. PRIVACY POLICY */}
            {activeTab === "privacy" && (
              <motion.div
                key="privacy"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setPrivacySubTab("collection")}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                      privacySubTab === "collection" ? "bg-[#8B5E3C] text-white shadow" : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    Data Collection
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrivacySubTab("security")}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                      privacySubTab === "security" ? "bg-[#8B5E3C] text-white shadow" : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    256-Bit SSL Security
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrivacySubTab("rights")}
                    className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                      privacySubTab === "rights" ? "bg-[#8B5E3C] text-white shadow" : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    Your Rights & Erasure
                  </button>
                </div>

                <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-gray-200/80 space-y-6">
                  {privacySubTab === "collection" && (
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <Database className="h-5 w-5 text-[#8B5E3C]" /> Information We Collect & Zero Data Sale Guarantee
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 mb-3">
                        We collect only essential details (Name, Shipping Address, Mobile, Email) necessary for order dispatch and customer support.
                      </p>
                      <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs font-medium text-emerald-900">
                        🔒 <strong>Zero Third-Party Sales:</strong> We NEVER sell, lease, or share your contact details to third-party telemarketers or ad agencies.
                      </div>
                    </div>
                  )}

                  {privacySubTab === "security" && (
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <Lock className="h-5 w-5 text-emerald-600" /> Bank-Grade 256-Bit SSL Encryption
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 mb-3">
                        All transaction data and personal user profiles are protected under end-to-end SSL encryption and PCI-DSS certified payment gateways.
                      </p>
                    </div>
                  )}

                  {privacySubTab === "rights" && (
                    <div>
                      <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <UserCheck className="h-5 w-5 text-blue-600" /> Complete Ownership Over Your Data
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 mb-3">
                        You have full authority to request data access, update details, or initiate complete account erasure anytime by contacting our Privacy Officer at <strong>admin@jaybhavanidairy.com</strong>.
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* 4. TERMS & CONDITIONS */}
            {activeTab === "terms" && (
              <motion.div
                key="terms"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-gray-200/80 space-y-6">
                  <div>
                    <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-[#8B5E3C]" /> Terms of Service & E-Commerce Agreement
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                      By accessing or purchasing from Jay Bhavani Dairy (website, mobile application, or authorized distribution channels), you agree to be bound by these Terms of Service.
                    </p>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
                      <h4 className="font-bold text-gray-900 text-xs uppercase mb-1">1. Product Quality & Bio-Active IgG Grade</h4>
                      <p className="text-xs text-gray-600">
                        Jay Bhavani Bovine Colostrum is 100% natural, unadulterated first-milking cow colostrum processed under low-temperature freeze-drying. Natural color and taste variations may occur across seasonal harvests.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
                      <h4 className="font-bold text-gray-900 text-xs uppercase mb-1">2. Pricing, Offers & Orders</h4>
                      <p className="text-xs text-gray-600">
                        All prices are listed in Indian Rupees (INR) inclusive of GST. Jay Bhavani Dairy reserves the right to modify or discontinue promo codes without prior notice.
                      </p>
                    </div>

                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl">
                      <h4 className="font-bold text-gray-900 text-xs uppercase mb-1">3. Jurisdiction & Dispute Resolution</h4>
                      <p className="text-xs text-gray-600">
                        These terms are governed by the laws of India. Any legal proceedings shall fall under the exclusive jurisdiction of the courts in Surat/Bhavnagar, Gujarat.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5. COOKIE POLICY */}
            {activeTab === "cookie" && (
              <motion.div
                key="cookie"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-gray-200/80 space-y-6">
                  <div>
                    <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <Cookie className="h-5 w-5 text-amber-600" /> Cookie Usage & Local Storage Preferences
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      We use cookies to maintain your shopping cart, preserve your wishlist preferences, and optimize overall site loading speeds.
                    </p>
                  </div>

                  {cookieSaved && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600" /> Cookie preferences saved successfully!
                    </div>
                  )}

                  <div className="space-y-3">
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">Always Active</span>
                        <h4 className="font-bold text-xs text-gray-900 mt-1">Essential Cart & Session Cookies</h4>
                      </div>
                      <span className="text-xs text-gray-400 font-bold bg-gray-200 px-3 py-1 rounded-full">Required</span>
                    </div>

                    <div className="p-4 bg-white border border-gray-200 rounded-2xl flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-xs text-gray-900">Analytics & Performance Cookies</h4>
                        <p className="text-[11px] text-gray-500">Improves navigation & load speeds.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCookieAnalytics(!cookieAnalytics)}
                        className={`h-6 w-11 rounded-full p-0.5 transition-colors ${cookieAnalytics ? "bg-[#8B5E3C]" : "bg-gray-300"}`}
                      >
                        <div className={`h-5 w-5 rounded-full bg-white transition-transform ${cookieAnalytics ? "translate-x-5" : "translate-x-0"}`} />
                      </button>
                    </div>

                    <div className="p-4 bg-white border border-gray-200 rounded-2xl flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-xs text-gray-900">Marketing & Promotional Offers</h4>
                        <p className="text-[11px] text-gray-500">Shows special seasonal colostrum discounts.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCookieMarketing(!cookieMarketing)}
                        className={`h-6 w-11 rounded-full p-0.5 transition-colors ${cookieMarketing ? "bg-[#8B5E3C]" : "bg-gray-300"}`}
                      >
                        <div className={`h-5 w-5 rounded-full bg-white transition-transform ${cookieMarketing ? "translate-x-5" : "translate-x-0"}`} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveCookiePref}
                      className="w-full py-3 bg-[#8B5E3C] text-white text-xs font-bold uppercase rounded-xl shadow hover:bg-gray-900 transition-all flex items-center justify-center gap-2"
                    >
                      <Save className="h-4 w-4" /> Save Cookie Preferences
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 6. SITEMAP */}
            {activeTab === "sitemap" && (
              <motion.div
                key="sitemap"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-gray-200/80 space-y-6">
                  <div>
                    <h2 className="font-heading text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-[#8B5E3C]" /> Website Directory & Sitemap Navigation
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Explore all key sections, categories, customer account options, and legal policies of Jay Bhavani Dairy.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Products Category */}
                    <div className="p-5 border border-gray-200 bg-gray-50 rounded-2xl space-y-2">
                      <h3 className="font-bold text-xs uppercase tracking-wider text-[#8B5E3C] flex items-center gap-1.5">
                        <ShoppingBag className="h-4 w-4" /> Product Categories
                      </h3>
                      <ul className="space-y-1.5 text-xs text-gray-700">
                        <li><Link href="/products?category=Colostrum+Powder" className="hover:text-[#8B5E3C] hover:underline">• Pure Colostrum Powder</Link></li>
                        <li><Link href="/products?category=Colostrum+Milk" className="hover:text-[#8B5E3C] hover:underline">• Fresh Colostrum Milk</Link></li>
                        <li><Link href="/products?category=Sweet" className="hover:text-[#8B5E3C] hover:underline">• Desi Ghee & Sweets</Link></li>
                        <li><Link href="/products" className="hover:text-[#8B5E3C] hover:underline">• All Products Catalogue</Link></li>
                      </ul>
                    </div>

                    {/* Customer Account */}
                    <div className="p-5 border border-gray-200 bg-gray-50 rounded-2xl space-y-2">
                      <h3 className="font-bold text-xs uppercase tracking-wider text-[#8B5E3C] flex items-center gap-1.5">
                        <UserCheck className="h-4 w-4" /> Account & Support
                      </h3>
                      <ul className="space-y-1.5 text-xs text-gray-700">
                        <li><Link href="/orders" className="hover:text-[#8B5E3C] hover:underline">• My Orders & Order History</Link></li>
                        <li><Link href="/cart" className="hover:text-[#8B5E3C] hover:underline">• Shopping Cart</Link></li>
                        <li><Link href="/wishlist" className="hover:text-[#8B5E3C] hover:underline">• Wishlist</Link></li>
                        <li><Link href="/track-order" className="hover:text-[#8B5E3C] hover:underline">• Track Live Shipment</Link></li>
                        <li><Link href="/contact" className="hover:text-[#8B5E3C] hover:underline">• 24/7 Contact Support</Link></li>
                      </ul>
                    </div>

                    {/* Company & Legal */}
                    <div className="p-5 border border-gray-200 bg-gray-50 rounded-2xl space-y-2 sm:col-span-2 lg:col-span-1">
                      <h3 className="font-bold text-xs uppercase tracking-wider text-[#8B5E3C] flex items-center gap-1.5">
                        <BookOpen className="h-4 w-4" /> Company & Articles
                      </h3>
                      <ul className="space-y-1.5 text-xs text-gray-700">
                        <li><Link href="/about-us" className="hover:text-[#8B5E3C] hover:underline">• About Jay Bhavani Dairy</Link></li>
                        <li><Link href="/blog" className="hover:text-[#8B5E3C] hover:underline">• Health & Wellness Blog</Link></li>
                        <li><button type="button" onClick={() => setActiveTab("return")} className="text-left hover:text-[#8B5E3C] hover:underline">• Return & Replacement Policy</button></li>
                        <li><button type="button" onClick={() => setActiveTab("shipping")} className="text-left hover:text-[#8B5E3C] hover:underline">• Shipping Policy</button></li>
                        <li><button type="button" onClick={() => setActiveTab("privacy")} className="text-left hover:text-[#8B5E3C] hover:underline">• Privacy Policy</button></li>
                        <li><button type="button" onClick={() => setActiveTab("terms")} className="text-left hover:text-[#8B5E3C] hover:underline">• Terms & Conditions</button></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
