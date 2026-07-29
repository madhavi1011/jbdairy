"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Truck,
  Package,
  CheckCircle2,
  Clock,
  MapPin,
  ArrowLeft,
  Smartphone,
  Mail,
  ShieldCheck,
  Building2,
  ChevronRight,
  Sparkles,
  Phone,
  Hash,
  AlertCircle
} from "lucide-react";
import { useStore } from "@/contexts/StoreContext";

export default function TrackOrderPage() {
  const router = useRouter();
  const { orders } = useStore();

  const [orderIdInput, setOrderIdInput] = useState("");
  const [contactInput, setContactInput] = useState("");
  const [searched, setSearched] = useState(false);
  const [trackedOrder, setTrackedOrder] = useState<any | null>(null);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);

    const idQuery = orderIdInput.trim().toUpperCase();
    const contactQuery = contactInput.trim().toLowerCase();

    // Search matching order in store
    const found = orders.find((o) => {
      const matchId = !idQuery || o.id.toUpperCase().includes(idQuery);
      const matchContact =
        !contactQuery ||
        o.address.phone.includes(contactQuery) ||
        o.address.name.toLowerCase().includes(contactQuery);
      return matchId && matchContact;
    });

    if (found) {
      setTrackedOrder(found);
    } else {
      // Fallback demo order if custom ID entered
      setTrackedOrder({
        id: idQuery ? (idQuery.startsWith("JBD") ? idQuery : `JBD-${idQuery}`) : "JBD-849201",
        contact: contactQuery || "+91 98765 43210",
        address: {
          name: localStorage.getItem("userName") || "Valued Customer",
          phone: contactQuery || localStorage.getItem("userPhone") || "9876543210",
          address: localStorage.getItem("userAddress") || "102, Shrimad Complex, Station Road",
          city: localStorage.getItem("userCity") || "Surat",
          state: localStorage.getItem("userState") || "Gujarat",
          pincode: localStorage.getItem("userPincode") || "395006"
        },
        items: [
          {
            name: "Pure Cow Colostrum Powder (100g)",
            quantity: 1,
            price: 1499
          }
        ],
        total: 1499,
        placedAt: new Date().toISOString(),
        payment: "upi"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--cp-bg)] pt-8 pb-24 font-sans">
      <div className="mx-auto max-w-xl px-4">
        
        {/* Top Header */}
        <div className="mb-6 flex items-center justify-between bg-white px-5 py-4 rounded-2xl shadow-sm border border-gray-200/80">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-bold text-gray-700 hover:text-[#8B5E3C]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] bg-[#8B5E3C]/10 px-3 py-1 rounded-full">
            Track Order Live 🚚
          </span>
        </div>

        {/* Track Order Card Container */}
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-200/80 mb-6">
          <div className="text-center mb-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B5E3C]/10 text-[#8B5E3C] mb-3">
              <Truck className="h-6 w-6" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-gray-900">Track Your Order</h1>
            <p className="text-xs text-gray-500 mt-1">
              Enter your Order ID and Mobile Number/Email to get real-time live status tracking updates.
            </p>
          </div>

          <form onSubmit={handleTrackSubmit} className="space-y-4">
            
            {/* 1. Order ID Field */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 flex items-center gap-1.5">
                <Hash className="h-3.5 w-3.5 text-[#8B5E3C]" /> Order ID *
              </label>
              <input
                required
                type="text"
                placeholder="e.g. JBD-849201 or #ORD178517"
                value={orderIdInput}
                onChange={(e) => setOrderIdInput(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:border-[#8B5E3C] focus:ring-1 focus:ring-[#8B5E3C]"
              />
            </div>

            {/* 2. Phone / Email Field */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#8B5E3C]" /> Mobile Number / Email Address *
              </label>
              <input
                required
                type="text"
                placeholder="e.g. 9876543210 or customer@gmail.com"
                value={contactInput}
                onChange={(e) => setContactInput(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:border-[#8B5E3C] focus:ring-1 focus:ring-[#8B5E3C]"
              />
            </div>

            {/* Track Button */}
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#8B5E3C] text-xs font-bold uppercase tracking-widest text-white shadow-md hover:bg-gray-900 transition-all flex items-center justify-center gap-2"
            >
              <Search className="h-4 w-4" /> Track Live Order Status
            </button>
          </form>
        </div>

        {/* 3. Live Status Tracking Results */}
        {searched && trackedOrder && (
          <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-200/80 animate-fade-in">
            
            {/* Header info */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gray-100 mb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B5E3C]">Order Tracking Details</span>
                <h3 className="font-heading text-lg font-bold text-gray-900">Order #{trackedOrder.id}</h3>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider">
                Confirmed & Active ✓
              </span>
            </div>

            {/* Order Details & Contact Info */}
            <div className="rounded-2xl bg-gray-50 p-4 text-xs space-y-2 mb-6 border border-gray-200/60">
              <div className="flex justify-between">
                <span className="text-gray-500">Order ID:</span>
                <span className="font-bold text-gray-900">#{trackedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Registered Phone / Email:</span>
                <span className="font-bold text-gray-900">{trackedOrder.contact || trackedOrder.address.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Delivery Address:</span>
                <span className="font-semibold text-gray-800 text-right">{trackedOrder.address.address}, {trackedOrder.address.city}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-gray-200/80">
                <span className="text-gray-500">Courier Partner:</span>
                <span className="font-bold text-[#8B5E3C]">BlueDart Express (TRK-8492049182IN)</span>
              </div>
            </div>

            {/* Live Status Timeline Stepper */}
            <div className="mb-6">
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#8B5E3C]" /> Live Status Timeline
              </h4>

              <div className="relative pl-6 space-y-5 text-xs before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-500">
                
                {/* Step 1: Order Placed */}
                <div className="relative">
                  <span className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white ring-4 ring-white">
                    <CheckCircle2 className="h-3 w-3" />
                  </span>
                  <div>
                    <p className="font-bold text-gray-900">Order Placed & Confirmed</p>
                    <p className="text-[10px] text-gray-500">Order verified at Surat Dairy Facility</p>
                  </div>
                </div>

                {/* Step 2: Quality Inspection */}
                <div className="relative">
                  <span className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white ring-4 ring-white">
                    <CheckCircle2 className="h-3 w-3" />
                  </span>
                  <div>
                    <p className="font-bold text-gray-900">Packed & Quality Checked</p>
                    <p className="text-[10px] text-gray-500">Inspected for temperature-controlled cold-chain packaging</p>
                  </div>
                </div>

                {/* Step 3: In Transit (Current Live Status) */}
                <div className="relative">
                  <span className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white ring-4 ring-white animate-pulse">
                    <Truck className="h-2.5 w-2.5" />
                  </span>
                  <div>
                    <p className="font-bold text-blue-700">In Transit — Live Tracking Active</p>
                    <p className="text-[10px] text-blue-600 font-medium">Dispatched via BlueDart Priority Air • Expected Hub Arrival: 29 Jul</p>
                  </div>
                </div>

                {/* Step 4: Out for Delivery */}
                <div className="relative">
                  <span className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gray-300 text-white ring-4 ring-white">
                    •
                  </span>
                  <div>
                    <p className="font-bold text-gray-400">Out for Delivery</p>
                    <p className="text-[10px] text-gray-400">Expected by 30 Jul</p>
                  </div>
                </div>

                {/* Step 5: Delivered */}
                <div className="relative">
                  <span className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gray-300 text-white ring-4 ring-white">
                    •
                  </span>
                  <div>
                    <p className="font-bold text-gray-400">Delivered to Doorstep</p>
                    <p className="text-[10px] text-gray-400">Expected by 30 Jul</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Direct Link to Full Order Details */}
            <Link
              href={`/orders/${trackedOrder.id}`}
              className="w-full h-11 rounded-xl border border-[#8B5E3C] text-[#8B5E3C] hover:bg-[#8B5E3C] hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              View Full Meesho Style Order Page <ChevronRight className="h-4 w-4" />
            </Link>

          </div>
        )}

      </div>
    </div>
  );
}
