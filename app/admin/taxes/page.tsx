"use client";

import { useState } from "react";
import { Receipt } from "lucide-react";

const INITIAL_TAXES = [
  { id: "t1", category: "Bovine Colostrum & Milk Powder", hsn: "0402", gstRate: "5% GST", type: "CGST (2.5%) + SGST (2.5%)", status: "Active" },
  { id: "t2", category: "Pure A2 Gir Cow Desi Ghee", hsn: "0405", gstRate: "12% GST", type: "CGST (6%) + SGST (6%)", status: "Active" },
  { id: "t3", category: "Fresh Milk & Dairy Sweets", hsn: "0401", gstRate: "5% GST", type: "CGST (2.5%) + SGST (2.5%)", status: "Active" },
];

export default function AdminTaxesPage() {
  const [taxes] = useState(INITIAL_TAXES);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
          <Receipt className="h-6 w-6 text-[#D4AF37]" /> GST & Tax Rates Config
        </h2>
        <p className="text-xs text-[#8B5E3C]/70">Configure Indian GST rates, HSN codes, and invoice breakdown for dairy products</p>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#8B5E3C]/15">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F4EC] text-[#8B5E3C] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Product Category</th>
                <th className="px-4 py-3">HSN Code</th>
                <th className="px-4 py-3">GST Rate</th>
                <th className="px-4 py-3">Tax Breakdown</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#8B5E3C]/10">
              {taxes.map((t) => (
                <tr key={t.id} className="hover:bg-[#F8F4EC]/40">
                  <td className="px-4 py-3.5 font-bold text-[#8B5E3C]">{t.category}</td>
                  <td className="px-4 py-3.5 font-mono text-[#8B5E3C]/70 text-[11px]">{t.hsn}</td>
                  <td className="px-4 py-3.5 font-bold text-[#8B5E3C] bg-[#F8F4EC]/60 rounded-lg">{t.gstRate}</td>
                  <td className="px-4 py-3.5 text-gray-700">{t.type}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                      {t.status}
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
