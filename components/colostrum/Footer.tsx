"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenisContext } from "./LenisProvider";
import { resolveNavHref } from "./lib/data";

const SHOP_LINKS = [
  { label: "All Products", href: "/products" },
  { label: "Colostrum Powder", href: "/products" },
];

const ABOUT_LINKS = [
  { label: "About Us", href: "#about-us" },
  { label: "Why Choose Us", href: "#why-choose-us" },
];

const SUPPORT_LINKS = [
  { label: "Contact Us", href: "/contact" },
  { label: "Shipping Policy", href: "#" },
  { label: "Return & Replacement Policy", href: "#" },
  { label: "Refund & Cancellation", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useLenisContext();

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#") || !isHome) return;
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <footer className="relative hidden sm:block bg-[var(--cp-secondary)] px-6 py-16 pb-32 sm:px-10 lg:px-20 lg:pb-16 text-[var(--cp-bg)]">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
          
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link
              href={resolveNavHref("#home", isHome)}
              onClick={(e) => handleNavClick(e, "#home")}
              className="font-heading text-4xl font-semibold tracking-wide"
            >
              Jay Bhavani
            </Link>
            
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-[var(--cp-bg)]/80">
              Elevate your daily wellness with our naturally crafted, premium cow colostrum formulations.
            </p>

            <div className="mt-12 w-full max-w-sm">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cp-bg)]/90 mb-4">
                Join The Community
              </h4>
              <div className="flex items-center border-b border-[var(--cp-bg)]/30 py-2">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 bg-transparent text-sm text-[var(--cp-bg)] placeholder-[var(--cp-bg)]/40 outline-none"
                />
                <button className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--cp-bg)] transition-colors hover:text-[var(--cp-primary)]">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12 lg:gap-8 lg:pl-10">
            
            {/* Shop */}
            <div className="flex flex-col gap-5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cp-bg)]/90 mb-2">
                Shop
              </h4>
              {SHOP_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={resolveNavHref(link.href, isHome)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm text-[var(--cp-bg)]/80 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* About */}
            <div className="flex flex-col gap-5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cp-bg)]/90 mb-2">
                About
              </h4>
              {ABOUT_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={resolveNavHref(link.href, isHome)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm text-[var(--cp-bg)]/80 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Support */}
            <div className="flex flex-col gap-5">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--cp-bg)]/90 mb-2">
                Support
              </h4>
              {SUPPORT_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={resolveNavHref(link.href, isHome)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm text-[var(--cp-bg)]/80 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 border-t border-[var(--cp-bg)]/10 pt-8 text-center sm:text-left flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-4">
          <p className="text-[11px] text-[var(--cp-bg)]/50">
            © {new Date().getFullYear()} Jay Bhavani Dairy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
