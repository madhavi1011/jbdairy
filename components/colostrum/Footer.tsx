"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  Loader2,
  MessageSquare,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Wallet,
  Globe,
  Share2
} from "lucide-react";
import { useLenisContext } from "./LenisProvider";
import { resolveNavHref } from "./lib/data";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop All Products", href: "/products" },
  { label: "Colostrum Blog & Tips", href: "/blog" },
  { label: "Track Live Order", href: "/track-order" },
  { label: "Contact Us", href: "/contact" },
];

const SHOP_LINKS = [
  { label: "All Products", href: "/products" },
  { label: "Colostrum Powder", href: "/products?category=Colostrum+Powder" },
  { label: "Colostrum Milk", href: "/products?category=Colostrum+Milk" },
  { label: "Sweet", href: "/products?category=Sweet" },
];

const SUPPORT_LINKS = [
  { label: "Return & Replacement Policy", href: "/return-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-of-service" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Sitemap", href: "/sitemap" },
];

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useLenisContext();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#") || !isHome) return;
    e.preventDefault();
    scrollTo(href);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 700);
  };

  return (
    <footer className="hidden sm:block relative bg-[var(--cp-secondary)] px-4 py-8 pb-24 sm:px-8 sm:py-12 lg:px-16 lg:pb-12 text-[var(--cp-bg)]">
      <div className="mx-auto max-w-7xl">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Brand, Newsletter & Social Media Column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            
            {/* Logo */}
            <Link
              href={resolveNavHref("#home", isHome)}
              onClick={(e) => handleNavClick(e, "#home")}
              className="group flex items-center gap-3 font-heading text-2xl sm:text-3xl font-semibold tracking-wide"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-md transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="Jay Bhavani Dairy Logo"
                  width={40}
                  height={40}
                  className="scale-150 object-cover"
                />
              </div>
              <span>Jay Bhavani Dairy</span>
            </Link>
            
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[var(--cp-bg)]/80">
              Pioneering 100% pure cow colostrum & unadulterated fresh dairy nutrition for health-conscious families across India.
            </p>

            {/* Newsletter Card */}
            <div className="mt-6 w-full rounded-2xl bg-white/5 p-4 backdrop-blur-sm border border-[var(--cp-bg)]/10 shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <Mail className="h-4 w-4 text-[var(--cp-bg)]/90" />
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[var(--cp-bg)]">
                  Join The Community
                </h4>
              </div>
              <p className="text-[11px] text-[var(--cp-bg)]/70 mb-3">
                Subscribe for exclusive wellness offers & daily colostrum tips.
              </p>

              {status === "success" ? (
                <div className="flex flex-col gap-1 rounded-xl bg-emerald-500/20 p-3.5 text-xs text-emerald-100 border border-emerald-400/40 animate-fade-in">
                  <div className="flex items-center gap-2 font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span className="uppercase tracking-wider text-[11px]">Subscription Success</span>
                  </div>
                  <p className="text-[11px] text-emerald-100/90 pl-6">
                    Thank you for subscribing! Check your inbox soon for exclusive wellness offers & daily colostrum tips. 🌿
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="relative flex items-center">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email..."
                    className="w-full rounded-xl bg-white/10 px-3.5 py-2.5 pr-24 text-xs text-[var(--cp-bg)] placeholder-[var(--cp-bg)]/40 border border-[var(--cp-bg)]/20 outline-none focus:border-white focus:bg-white/15"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="absolute right-1 flex items-center gap-1 rounded-lg bg-[var(--cp-bg)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--cp-secondary)] hover:bg-white transition-all disabled:opacity-50"
                  >
                    {status === "loading" ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <>
                        <span>Join</span>
                        <ArrowRight className="h-3 w-3" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* SOCIAL MEDIA SECTION */}
            <div className="mt-6">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cp-bg)]/90 mb-3">
                Connect With Us (Social Media)
              </h4>
              <div className="flex items-center gap-2.5">
                
                {/* Instagram (Real Gradient) */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-md transition-transform duration-300 hover:scale-110"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* WhatsApp (Official Real WhatsApp Icon & Green #25D366) */}
                <a
                  href="https://wa.me/919876543210?text=Hi%20Jay%20Bhavani%20Dairy"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-md transition-transform duration-300 hover:scale-110"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.461c-1.926 0-3.708-.513-5.247-1.408l-.376-.219-3.901 1.023 1.041-3.803-.243-.386c-.982-1.562-1.502-3.376-1.502-5.234 0-5.32 4.329-9.65 9.649-9.65 2.58 0 5.006 1.006 6.83 2.83 1.823 1.824 2.828 4.25 2.828 6.83 0 5.322-4.329 9.65-9.649 9.65m0-21.364c-6.449 0-11.699 5.25-11.699 11.713 0 2.064.537 4.084 1.558 5.86l-1.658 6.059 6.2-1.626c1.714.935 3.652 1.428 5.6 1.428 6.449 0 11.699-5.25 11.699-11.714 0-3.13-1.219-6.074-3.432-8.287-2.213-2.213-5.158-3.433-8.287-3.433" />
                  </svg>
                </a>

                {/* Facebook (Real Facebook Blue #1877F2) */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-md transition-transform duration-300 hover:scale-110"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/>
                  </svg>
                </a>

                {/* YouTube (Real YouTube Red #FF0000) */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF0000] text-white shadow-md transition-transform duration-300 hover:scale-110"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                  </svg>
                </a>

              </div>
            </div>

          </div>

          {/* 3 Links Columns: Quick Links, Shop, Support */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:pl-8">
            
            {/* 1. QUICK LINKS SECTION */}
            <div className="flex flex-col gap-3.5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cp-bg)]/90 mb-1">
                Quick Links
              </h4>
              {QUICK_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={resolveNavHref(link.href, isHome)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xs text-[var(--cp-bg)]/80 transition-colors hover:text-white hover:translate-x-1 duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* 2. SHOP CATEGORIES SECTION */}
            <div className="flex flex-col gap-3.5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cp-bg)]/90 mb-1">
                Shop Products
              </h4>
              {SHOP_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={resolveNavHref(link.href, isHome)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xs text-[var(--cp-bg)]/80 transition-colors hover:text-white hover:translate-x-1 duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* 3. SUPPORT & POLICIES SECTION */}
            <div className="flex flex-col gap-3.5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cp-bg)]/90 mb-1">
                Customer Support
              </h4>
              {SUPPORT_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={resolveNavHref(link.href, isHome)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xs text-[var(--cp-bg)]/80 transition-colors hover:text-white hover:translate-x-1 duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            
          </div>
        </div>

        {/* PAYMENT ICONS SECTION & BOTTOM COPYRIGHT BAR */}
        <div className="mt-14 border-t border-[var(--cp-bg)]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          
          {/* Copyright */}
          <p className="text-[11px] text-[var(--cp-bg)]/60">
            © {new Date().getFullYear()} Jay Bhavani Dairy. All rights reserved. 100% Pure Cow Colostrum.
          </p>

          {/* Payment Method Icons Strip (Square Shape Tiles) */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--cp-bg)]/70 mr-1">
              Accepted Payments:
            </span>

            {/* 1. VISA (Square Tile) */}
            <div className="flex h-9 w-12 items-center justify-center rounded-xl bg-white shadow-md border border-gray-200/80 hover:scale-110 transition-transform">
              <svg className="h-4 w-auto" viewBox="0 0 100 32" fill="#1A1F71">
                <path d="M38.86 1.76L25.39 30.2H17L10.37 6.44C9.97 4.9 8.65 3.32 7.02 2.45C4.42 1.05 0 0 0 0L.17.65C5.17 1.68 11.02 3.42 14.47 5.27C16.57 6.39 17.17 7.37 17.87 9.87L22.67 30.2H31.17L47.36 1.76H38.86ZM64.86 1.76H57.46C55.06 1.76 53.16 3.16 52.26 5.36L44.56 23.66L41.36 7.66C41.36 7.66 40.16 1.76 33.76 1.76H23.56L23.36 2.66C27.56 3.66 31.16 5.16 33.76 7.26L41.86 30.2H50.36L64.86 1.76ZM87.86 1.76H80.56C78.16 1.76 76.26 3.16 75.36 5.36L67.66 23.66L64.46 7.66C64.46 7.66 63.26 1.76 56.86 1.76H46.66L46.46 2.66C50.66 3.66 54.26 5.16 56.86 7.26L64.96 30.2H73.46L87.86 1.76ZM98.86 10.76C98.86 6.16 92.56 5.86 92.56 4.16C92.56 3.56 93.16 2.96 94.46 2.86C95.06 2.76 96.96 2.66 99.16 3.66L100 1.26C98.86.86 96.96.46 94.66.46C88.66.46 84.36 3.66 84.36 8.26C84.36 11.66 87.46 13.56 89.76 14.66C92.06 15.76 92.86 16.56 92.86 17.56C92.86 19.06 91.06 19.76 89.46 19.76C86.76 19.76 85.16 19.06 83.96 18.46L83.06 20.96C84.46 21.66 86.96 22.26 89.56 22.26C95.96 22.26 100.16 19.06 98.86 10.76Z" />
              </svg>
            </div>

            {/* 2. Mastercard (Square Tile) */}
            <div className="flex h-9 w-12 items-center justify-center rounded-xl bg-white shadow-md border border-gray-200/80 hover:scale-110 transition-transform">
              <svg className="h-5 w-auto" viewBox="0 0 38 24">
                <circle cx="12" cy="12" r="10" fill="#EB001B" />
                <circle cx="26" cy="12" r="10" fill="#F79E1B" fillOpacity="0.9" />
                <path d="M19 4.34A9.97 9.97 0 0 0 15.34 12 9.97 9.97 0 0 0 19 19.66 9.97 9.97 0 0 0 22.66 12 9.97 9.97 0 0 0 19 4.34z" fill="#FF5F00" />
              </svg>
            </div>

            {/* 3. G Pay (Square Tile) */}
            <div className="flex h-9 w-12 items-center justify-center rounded-xl bg-white shadow-md border border-gray-200/80 hover:scale-110 transition-transform">
              <svg className="h-5 w-auto" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
            </div>

            {/* 4. Amazon Pay (Square Tile) */}
            <div className="flex h-9 w-12 items-center justify-center rounded-xl bg-white shadow-md border border-gray-200/80 hover:scale-110 transition-transform">
              <span className="font-heading text-xs font-black text-[#131921] tracking-tight">a<span className="text-[#FF9900]">pay</span></span>
            </div>

            {/* 5. PayPal (Square Tile) */}
            <div className="flex h-9 w-12 items-center justify-center rounded-xl bg-white shadow-md border border-gray-200/80 hover:scale-110 transition-transform">
              <svg className="h-4 w-auto" viewBox="0 0 24 24" fill="#003087">
                <path d="M20.067 8.478c.492.315.844.825.961 1.454.606 3.27-1.572 6.326-4.858 6.829-.462.071-.933.096-1.403.076h-3.418c-.461 0-.858.324-.951.777l-.924 4.542c-.046.223-.243.382-.47.382H5.66c-.324 0-.568-.291-.512-.61l3.073-17.65c.068-.393.407-.678.806-.678h6.73c2.313 0 4.148.972 4.31 3.878z"/>
              </svg>
            </div>

            {/* 6. COD Cash (Square Tile) */}
            <div className="flex h-9 w-12 items-center justify-center rounded-xl bg-[#8B5E3C] text-white shadow-md border border-amber-400/40 hover:scale-110 transition-transform flex-col leading-none">
              <span className="font-sans font-black text-xs">₹</span>
              <span className="text-[8px] font-bold uppercase tracking-tight">COD</span>
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}
