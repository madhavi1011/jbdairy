"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Package,
  MapPin,
  CheckCircle2,
  Clock,
  Truck,
  Printer,
  ShieldCheck,
  Building2,
  Smartphone,
  CreditCard,
  Wallet,
  ExternalLink,
  ChevronRight,
  HelpCircle,
  RefreshCw,
  ShoppingBag,
  Share2,
  PhoneCall,
  Check
} from "lucide-react";
import { useStore, type Order } from "@/contexts/StoreContext";

export default function OrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { orders } = useStore();
  const [order, setOrder] = useState<Order | null>(null);
  const [copied, setCopied] = useState(false);
  const [helpModal, setHelpModal] = useState(false);

  const orderIdParam = (params?.id as string) || "JBD-849201";

  useEffect(() => {
    if (!orderIdParam) return;

    const foundOrder = orders.find((o) => o.id === orderIdParam || o.id.includes(orderIdParam));

    if (foundOrder) {
      setOrder(foundOrder);
    } else {
      // Meesho style fallback order preview
      setOrder({
        id: orderIdParam.startsWith("JBD") ? orderIdParam : `JBD-${orderIdParam.slice(0, 6).toUpperCase()}`,
        items: [
          {
            id: "1",
            name: "Pure Cow Colostrum Powder (100% Natural Immunity Booster 100g)",
            price: 1499,
            quantity: 2,
            image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
            imageColor: "from-amber-100 to-amber-200"
          },
          {
            id: "2",
            name: "Fresh Colostrum Milk (Piyush 500ml Pack)",
            price: 349,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=80",
            imageColor: "from-amber-50 to-orange-100"
          }
        ],
        total: 3347,
        address: {
          name: localStorage.getItem("userName") || "Valued Customer",
          phone: localStorage.getItem("userPhone") || "9876543210",
          address: localStorage.getItem("userAddress") || "102, Shrimad Complex, Station Road",
          city: localStorage.getItem("userCity") || "Surat",
          state: localStorage.getItem("userState") || "Gujarat",
          pincode: localStorage.getItem("userPincode") || "395006"
        },
        payment: "upi",
        placedAt: new Date().toISOString()
      });
    }
  }, [orderIdParam, orders]);

  if (!order) {
    return (
      <div className="min-h-screen bg-[#F4F4F6] flex items-center justify-center p-6">
        <div className="text-center">
          <Clock className="h-8 w-8 text-[#8B5E3C] animate-spin mx-auto mb-3" />
          <p className="text-xs font-bold text-gray-700">Loading Meesho Style Order Details...</p>
        </div>
      </div>
    );
  }

  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 0; // Free on Meesho style
  const gstTax = Math.round(subtotal * 0.05);

  const handleCopyOrderId = () => {
    navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[var(--cp-bg)] pt-4 pb-20 font-sans">
      <div className="mx-auto max-w-2xl px-3 sm:px-4">

        {/* Meesho Style Header Bar */}
        <div className="mb-3 flex items-center justify-between bg-white px-4 py-3 rounded-2xl shadow-sm border border-gray-200/80">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-xs font-bold text-gray-700 hover:text-[#8B5E3C]"
          >
            <ArrowLeft className="h-4 w-4" /> Order Details
          </button>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyOrderId}
              className="flex items-center gap-1.5 text-[11px] font-bold text-[#8B5E3C] bg-[#8B5E3C]/10 px-3 py-1.5 rounded-full hover:bg-[#8B5E3C]/20 transition-all"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
              {copied ? "Copied ID!" : `ID: #${order.id}`}
            </button>
          </div>
        </div>

        {/* Meesho Banner Card: Expected Delivery Status */}
        <div className="mb-3 rounded-2xl bg-gradient-to-r from-emerald-800 to-emerald-900 p-4 text-white shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold leading-tight">Order Confirmed</h2>
                <p className="text-[11px] text-emerald-100 mt-0.5">
                  Expected Delivery by <strong>Thu, 30 Jul</strong>
                </p>
              </div>
            </div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-md">
              On Schedule
            </span>
          </div>
        </div>

        {/* Meesho Style Products & Vertical Tracking Card */}
        <div className="mb-3 rounded-2xl bg-white p-4 shadow-sm border border-gray-200/80">
          
          {/* Supplier Info */}
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#8B5E3C]/10 text-[#8B5E3C] text-[10px] font-bold">
                JB
              </span>
              <span className="text-xs font-bold text-gray-800">Seller: Jay Bhavani Dairy</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              Verified Brand ✓
            </span>
          </div>

          {/* Product Items List */}
          <div className="divide-y divide-gray-100">
            {order.items.map((item) => (
              <div key={item.id} className="py-3 flex items-start gap-3">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-1">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover rounded-lg" />
                  ) : (
                    <ShoppingBag className="h-8 w-8 text-gray-400 mx-auto my-auto" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-gray-800 line-clamp-2 leading-snug">
                    {item.name}
                  </h3>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-gray-500 font-medium">Qty: {item.quantity}</span>
                    <span className="font-extrabold text-gray-900">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Track Order Info Box: Order ID, Phone/Email & Live Status */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between mb-3 bg-gray-50 p-2.5 rounded-xl border border-gray-200/60 text-xs">
              <div>
                <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">Order ID:</span>
                <span className="font-bold text-gray-900">#{order.id}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">Phone / Email:</span>
                <span className="font-bold text-gray-900">+91 {order.address.phone}</span>
              </div>
            </div>

            <h4 className="text-xs font-bold text-gray-800 mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5"><Truck className="h-4 w-4 text-[#8B5E3C]" /> Live Status Tracker</span>
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">Live Status: In Transit</span>
            </h4>

            <div className="relative pl-6 space-y-4 text-xs before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-500">
              
              {/* Step 1: Placed */}
              <div className="relative">
                <span className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white ring-4 ring-white">
                  <Check className="h-2.5 w-2.5" />
                </span>
                <div>
                  <p className="font-bold text-gray-800">Order Placed</p>
                  <p className="text-[10px] text-gray-500">{new Date(order.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
                </div>
              </div>

              {/* Step 2: Packed */}
              <div className="relative">
                <span className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white ring-4 ring-white">
                  <Check className="h-2.5 w-2.5" />
                </span>
                <div>
                  <p className="font-bold text-gray-800">Packed & Dispatched from Surat Hub</p>
                  <p className="text-[10px] text-gray-500">Cold-Chain Inspected • BlueDart Courier (TRK-8492049182IN)</p>
                </div>
              </div>

              {/* Step 3: Shipped */}
              <div className="relative">
                <span className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white ring-4 ring-white animate-pulse">
                  <Truck className="h-2.5 w-2.5" />
                </span>
                <div>
                  <p className="font-bold text-blue-700">In Transit — On the way to delivery hub</p>
                  <p className="text-[10px] text-blue-600 font-medium">Expected Arrival at Local Hub: 29 Jul</p>
                </div>
              </div>

              {/* Step 4: Delivery */}
              <div className="relative">
                <span className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gray-300 text-white ring-4 ring-white">
                  •
                </span>
                <div>
                  <p className="font-bold text-gray-400">Delivered</p>
                  <p className="text-[10px] text-gray-400">Expected by 30 Jul</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Meesho Style Delivery Address Box */}
        <div className="mb-3 rounded-2xl bg-white p-4 shadow-sm border border-gray-200/80">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-100 mb-3">
            <MapPin className="h-4 w-4 text-[#8B5E3C]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">Delivery Address</h3>
          </div>

          <div className="text-xs text-gray-700 space-y-1">
            <p className="font-bold text-sm text-gray-900">{order.address.name}</p>
            <p className="text-gray-600"><strong>Mobile:</strong> +91 {order.address.phone}</p>
            <p className="text-gray-600"><strong>Address:</strong> {order.address.address}</p>
            <p className="text-gray-600"><strong>Pincode:</strong> {order.address.city}, {order.address.state} — {order.address.pincode}</p>
          </div>
        </div>

        {/* Meesho Style Price & Payment Details */}
        <div className="mb-3 rounded-2xl bg-white p-4 shadow-sm border border-gray-200/80">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100 mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">Price Details (Items)</h3>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              {order.payment === "cod" ? "Pay on Delivery" : "Paid Online ✓"}
            </span>
          </div>

          <div className="space-y-2 text-xs text-gray-700">
            <div className="flex justify-between">
              <span className="text-gray-600">Item Total</span>
              <span className="font-semibold">₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">GST (5% Tax)</span>
              <span className="font-semibold">₹{gstTax.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery Charge</span>
              <span className="font-bold text-emerald-600">FREE</span>
            </div>

            <div className="pt-2 border-t border-gray-100 flex justify-between text-sm font-bold text-gray-900">
              <span>Total Amount</span>
              <span className="text-base text-[#8B5E3C]">₹{order.total.toLocaleString("en-IN")}</span>
            </div>

            <div className="mt-2 rounded-xl bg-gray-50 p-2.5 text-[11px] text-gray-600 flex items-center justify-between">
              <span>Payment Mode: <strong>{order.payment === "cod" ? "Cash on Delivery" : "Online Payment (UPI/Card)"}</strong></span>
              <span className="font-mono text-[10px] text-gray-400">TXN_{order.id.slice(0, 8)}</span>
            </div>
          </div>
        </div>

        {/* Meesho Style Bottom Actions: Need Help / Support */}
        <div className="mt-4">
          <button
            onClick={() => setHelpModal(true)}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#8B5E3C] py-3.5 text-xs font-bold text-white shadow-md hover:bg-gray-900 transition-all"
          >
            <HelpCircle className="h-4 w-4" /> Need Help / Support
          </button>
        </div>

        {/* Return & Exchange Guarantee Policy Note */}
        <div className="mt-4 rounded-xl border border-gray-200 bg-white p-3 text-center text-[11px] text-gray-500 flex items-center justify-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>7 Days Easy Return & Replacement Guarantee by <strong>Jay Bhavani Dairy</strong></span>
        </div>

      </div>

      {/* Help & Support Modal */}
      {helpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-[#8B5E3C]" /> Order Support
              </h3>
              <button onClick={() => setHelpModal(false)} className="text-xs font-bold text-gray-400">✕</button>
            </div>

            <div className="py-4 space-y-3 text-xs">
              <p className="text-gray-600">Have questions about order <strong>#{order.id}</strong>? Our support team is available 24/7.</p>
              
              <a
                href="https://wa.me/919876543210?text=Hi%20Jay%20Bhavani%20Dairy,%20I%20need%20help%20with%20my%20Order%20ID%20"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-600 py-2.5 text-white font-bold"
              >
                💬 WhatsApp Support
              </a>

              <a
                href="tel:9876543210"
                className="flex items-center justify-center gap-2 w-full rounded-xl border border-gray-300 py-2.5 text-gray-800 font-bold"
              >
                <PhoneCall className="h-4 w-4 text-[#8B5E3C]" /> Call Support (+91 98765 43210)
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
