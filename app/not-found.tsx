"use client";

import Link from "next/link";
import { Home, ArrowLeft, Search, Milk, Sparkles, Package, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--cp-bg)] flex items-center justify-center px-4 py-16 font-sans">
      <div className="mx-auto max-w-xl text-center">
        
        {/* 1. CUSTOM ILLUSTRATION CONTAINER */}
        <div className="relative mb-8 inline-flex items-center justify-center">
          
          {/* Glowing Ambient Backdrop */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[#8B5E3C]/20 via-amber-300/30 to-[#8B5E3C]/20 blur-2xl animate-pulse" />
          
          {/* Illustration Card */}
          <div className="relative rounded-3xl bg-white p-8 shadow-xl border border-gray-200/80 flex flex-col items-center">
            
            {/* 404 Big Clean Text Display */}
            <div className="mb-2">
              <span className="font-heading text-7xl sm:text-9xl font-black text-[#8B5E3C] tracking-tight drop-shadow-sm">
                404
              </span>
            </div>

            <span className="rounded-full bg-red-50 px-4 py-1 text-xs font-bold uppercase tracking-wider text-red-600 border border-red-200">
              Page Not Found
            </span>

          </div>
        </div>

        {/* Heading & Subtitle */}
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Oops! Page Spilled Away
        </h1>

        <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto mb-8 leading-relaxed">
          The link you followed might be broken, or the page may have been moved. Don't worry, our pure colostrum products are safe and waiting for you!
        </p>

        {/* 2. BACK HOME BUTTON */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <Link
            href="/"
            className="w-full sm:w-auto h-12 px-8 rounded-2xl bg-[#8B5E3C] text-xs font-bold uppercase tracking-widest text-white shadow-lg hover:bg-gray-900 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <Home className="h-4 w-4" /> Back to Home
          </Link>

          <Link
            href="/products"
            className="w-full sm:w-auto h-12 px-8 rounded-2xl bg-white text-xs font-bold uppercase tracking-widest text-gray-800 border border-gray-200/80 shadow-sm hover:border-[#8B5E3C] hover:text-[#8B5E3C] transition-all flex items-center justify-center gap-2"
          >
            <Package className="h-4 w-4" /> Browse Shop
          </Link>
        </div>

        {/* Helpful Links Box */}
        <div className="rounded-2xl bg-white p-5 border border-gray-200/80 shadow-sm text-left">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
            <HelpCircle className="h-4 w-4 text-[#8B5E3C]" /> Looking for something specific?
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-semibold text-gray-700">
            <Link href="/products" className="p-2 rounded-xl bg-gray-50 hover:bg-amber-50 hover:text-[#8B5E3C] transition-colors">
              • Shop Products
            </Link>
            <Link href="/track-order" className="p-2 rounded-xl bg-gray-50 hover:bg-amber-50 hover:text-[#8B5E3C] transition-colors">
              • Track Order
            </Link>
            <Link href="/contact" className="p-2 rounded-xl bg-gray-50 hover:bg-amber-50 hover:text-[#8B5E3C] transition-colors">
              • Contact Support
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
