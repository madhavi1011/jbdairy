"use client";

import { Globe, Save } from "lucide-react";

export default function AdminSEOPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
          <Globe className="h-6 w-6 text-[#D4AF37]" /> SEO & Meta Manager
        </h2>
        <p className="text-xs text-[#8B5E3C]/70">Configure store-wide OpenGraph meta tags, Google indexing, and Sitemap XML settings</p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm border border-[#8B5E3C]/15 space-y-4 max-w-3xl">
        <div>
          <label className="text-xs font-bold text-[#8B5E3C] block mb-1">Global Meta Title</label>
          <input
            type="text"
            defaultValue="Jay Bhavani Dairy | 100% Pure Bovine Colostrum & A2 Gir Cow Ghee"
            className="w-full rounded-xl border border-[#8B5E3C]/20 px-4 py-2.5 text-xs outline-none focus:border-[#8B5E3C] bg-[#F8F4EC]/30 text-[#8B5E3C] font-medium"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-[#8B5E3C] block mb-1">Global Meta Description</label>
          <textarea
            rows={3}
            defaultValue="Buy 100% pure first-milking bovine colostrum powder & traditional A2 Gir Cow Bilona Ghee online across India. Verified 30%+ active IgG potency."
            className="w-full rounded-xl border border-[#8B5E3C]/20 px-4 py-2.5 text-xs outline-none focus:border-[#8B5E3C] bg-[#F8F4EC]/30 text-[#8B5E3C] font-medium"
          />
        </div>

        <div className="pt-4 border-t border-[#8B5E3C]/10 flex justify-end">
          <button
            onClick={() => alert("SEO Meta updated!")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#8B5E3C] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#6D482F]"
          >
            <Save className="h-4 w-4" /> Save SEO Config
          </button>
        </div>
      </div>
    </div>
  );
}
