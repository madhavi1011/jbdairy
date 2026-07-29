"use client";

import { useState } from "react";
import { Truck, CheckCircle2 } from "lucide-react";

const INITIAL_SHIPPING = [
  { id: "s1", partner: "Delhivery Express", zones: "Pan India (Metros)", rate: "FREE over ₹1,000 / ₹49 flat", minDays: 2, maxDays: 3, status: "Active" },
  { id: "s2", partner: "BlueDart Air Courier", zones: "Priority Tier-1 Cities", rate: "₹99 Flat Rate", minDays: 1, maxDays: 2, status: "Active" },
  { id: "s3", partner: "India Post Speed Post", zones: "Remote & Rural Pincodes", rate: "₹59 Standard", minDays: 3, maxDays: 5, status: "Active" },
];

export default function AdminShippingPage() {
  const [shipping] = useState(INITIAL_SHIPPING);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
            <Truck className="h-6 w-6 text-[#D4AF37]" /> Shipping Methods & Rates
          </h2>
          <p className="text-xs text-[#8B5E3C]/70">Configure logistics courier partners, express delivery zones, and free shipping triggers</p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#8B5E3C]/15">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F4EC] text-[#8B5E3C] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Courier Partner</th>
                <th className="px-4 py-3">Delivery Zones</th>
                <th className="px-4 py-3">Rate Rule</th>
                <th className="px-4 py-3">Estimated Time</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#8B5E3C]/10">
              {shipping.map((s) => (
                <tr key={s.id} className="hover:bg-[#F8F4EC]/40">
                  <td className="px-4 py-3.5 font-bold text-[#8B5E3C]">{s.partner}</td>
                  <td className="px-4 py-3.5 text-gray-700">{s.zones}</td>
                  <td className="px-4 py-3.5 font-bold text-[#8B5E3C] bg-[#F8F4EC]/60 rounded-lg">{s.rate}</td>
                  <td className="px-4 py-3.5 text-gray-600">{s.minDays} - {s.maxDays} Days</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="h-3 w-3" /> {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
