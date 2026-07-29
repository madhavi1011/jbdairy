"use client";

import { BarChart3, TrendingUp, Users, ShoppingBag, DollarSign } from "lucide-react";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-[#D4AF37]" /> Analytics & Traffic Insights
        </h2>
        <p className="text-xs text-[#8B5E3C]/70">Real-time revenue metrics, visitor traffic breakdown, and conversion rates</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-white p-3 sm:p-5 shadow-sm border border-[#8B5E3C]/15">
          <div className="flex items-center justify-between text-[#8B5E3C] mb-1.5">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8B5E3C]/70 truncate">Monthly Revenue</span>
            <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#D4AF37] shrink-0" />
          </div>
          <p className="font-heading text-lg sm:text-3xl font-bold text-[#8B5E3C]">₹4,85,900</p>
          <span className="text-[9px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-1.5 truncate max-w-full">
            +18.4% last month
          </span>
        </div>

        <div className="rounded-2xl bg-white p-3 sm:p-5 shadow-sm border border-[#8B5E3C]/15">
          <div className="flex items-center justify-between text-[#8B5E3C] mb-1.5">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8B5E3C]/70 truncate">Total Orders</span>
            <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#D4AF37] shrink-0" />
          </div>
          <p className="font-heading text-lg sm:text-3xl font-bold text-[#8B5E3C]">1,240</p>
          <span className="text-[9px] sm:text-[11px] font-bold text-[#8B5E3C] bg-[#F8F4EC] px-2 py-0.5 rounded-full inline-block mt-1.5 truncate max-w-full">
            +12.2% growth
          </span>
        </div>

        <div className="rounded-2xl bg-white p-3 sm:p-5 shadow-sm border border-[#8B5E3C]/15">
          <div className="flex items-center justify-between text-[#8B5E3C] mb-1.5">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8B5E3C]/70 truncate">Active Visitors</span>
            <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#D4AF37] shrink-0" />
          </div>
          <p className="font-heading text-lg sm:text-3xl font-bold text-[#8B5E3C]">14,820</p>
          <span className="text-[9px] sm:text-[11px] font-bold text-[#8B5E3C] bg-[#F8F4EC] px-2 py-0.5 rounded-full inline-block mt-1.5 truncate max-w-full">
            +8.5% new traffic
          </span>
        </div>

        <div className="rounded-2xl bg-white p-3 sm:p-5 shadow-sm border border-[#8B5E3C]/15">
          <div className="flex items-center justify-between text-[#8B5E3C] mb-1.5">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#8B5E3C]/70 truncate">Avg Order Value</span>
            <DollarSign className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#D4AF37] shrink-0" />
          </div>
          <p className="font-heading text-lg sm:text-3xl font-bold text-[#8B5E3C]">₹1,850</p>
          <span className="text-[9px] sm:text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full inline-block mt-1.5 truncate max-w-full">
            AOV verified
          </span>
        </div>
      </div>
    </div>
  );
}
