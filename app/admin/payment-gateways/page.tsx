"use client";

import { useState } from "react";
import { CreditCard, CheckCircle2, ShieldCheck } from "lucide-react";

const INITIAL_GATEWAYS = [
  { id: "g1", name: "Razorpay (UPI, Credit/Debit Cards, NetBanking)", type: "Online Gateway", fee: "2.0% per transaction", status: "Active" },
  { id: "g2", name: "Cash on Delivery (COD)", type: "Offline / Pay on Delivery", fee: "₹50 COD handling charge", status: "Active" },
  { id: "g3", name: "PhonePe & Paytm Direct QR", type: "UPI Deep Link", fee: "0% UPI charges", status: "Active" },
];

export default function AdminPaymentGatewaysPage() {
  const [gateways] = useState(INITIAL_GATEWAYS);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
          <CreditCard className="h-6 w-6 text-[#D4AF37]" /> Payment Gateways Config
        </h2>
        <p className="text-xs text-[#8B5E3C]/70">Configure online payment providers, UPI deep links, and Cash on Delivery parameters</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
        {gateways.map((g) => (
          <div key={g.id} className="rounded-2xl bg-white p-3 sm:p-6 shadow-sm border border-[#8B5E3C]/15 space-y-2 sm:space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 sm:px-2.5 sm:py-0.5 text-[8px] sm:text-[10px] font-bold text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> {g.status}
                </span>
                <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5 text-[#8B5E3C]/50" />
              </div>
              <h3 className="font-heading text-xs sm:text-base font-bold text-[#8B5E3C] line-clamp-2 leading-snug">{g.name}</h3>
              <p className="text-[10px] sm:text-xs text-[#8B5E3C]/70 mt-1">{g.type}</p>
            </div>
            <p className="text-[10px] sm:text-xs font-bold text-[#8B5E3C] bg-[#F8F4EC] p-1.5 sm:p-2 rounded-xl border border-[#8B5E3C]/10 mt-2">{g.fee}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
