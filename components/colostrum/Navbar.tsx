"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, Heart, ShoppingBag, Home as HomeIcon, Package, Info, BookOpen, Phone, type LucideIcon } from "lucide-react";
import { useScrolled } from "@/hooks/useScrolled";
import { useStore } from "@/contexts/StoreContext";
import { useActiveSection } from "./hooks/useActiveSection";
import { useLenisContext } from "./LenisProvider";
import { NAV_ITEMS, resolveNavHref } from "./lib/data";

const NAV_HREFS = NAV_ITEMS.map((item) => item.href);

const BOTTOM_NAV_ITEMS: { key: string; label: string; href: string; icon: LucideIcon }[] = [
  { key: "home", label: "Home", href: "#home", icon: HomeIcon },
  { key: "about", label: "About Us", href: "/about-us", icon: Info },
  { key: "shop", label: "Shop", href: "/products", icon: Package },
  { key: "blog", label: "Blog", href: "/blog", icon: BookOpen },
  { key: "contact", label: "Contact", href: "/contact", icon: Phone },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  // Same scroll-based transparent → solid behavior everywhere, so the navbar looks
  // identical on every page instead of being permanently solid on non-home routes.
  const solid = useScrolled(40);
  const activeHref = useActiveSection(NAV_HREFS);
  const { scrollTo } = useLenisContext();
  const { cart, wishlist, introFinished } = useStore();

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#") || !isHome) {
      return; // a real route (e.g. "/products"), or "/#section" from another page — let the Link navigate
    }
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid
            ? "bg-[var(--cp-bg)]/95 shadow-[0_8px_30px_-12px_rgba(129,89,0,0.25)] backdrop-blur-xl"
            : "bg-transparent"
          } ${isHome && !introFinished ? "opacity-0 pointer-events-none -translate-y-full" : "opacity-100 pointer-events-auto translate-y-0"}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-12">
          <Link
            href={resolveNavHref("#home", isHome)}
            onClick={(e) => handleNavClick(e, "#home")}
            className={`flex items-center gap-2.5 sm:gap-3 font-heading text-base sm:text-lg tracking-wide ${(!solid && isHome) ? "text-white font-bold drop-shadow-[0_2px_6px_rgba(92,58,33,0.95)]" : "font-semibold text-[var(--cp-secondary)]"}`}
          >
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-sm">
              <Image
                src="/logo.png"
                alt="Jay Bhavani Dairy Logo"
                width={40}
                height={40}
                className="scale-150 object-cover"
              />
            </div>
            <span className="inline-block ml-0.5 sm:ml-1">
              Jay Bhavani <span className={(!solid && isHome) ? "text-white" : "text-[var(--cp-primary)]"}>Dairy</span>
            </span>
          </Link>

          {/* Desktop Navigation Center Menu */}
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href.startsWith("#")
                ? isHome && activeHref === item.href
                : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={resolveNavHref(item.href, isHome)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative text-[13px] uppercase tracking-wider transition-colors duration-300 ${isActive
                      ? ((!solid && isHome) ? "text-white font-bold drop-shadow-[0_2px_6px_rgba(92,58,33,0.95)]" : "font-bold text-[var(--cp-primary)]")
                      : ((!solid && isHome) ? "text-white/95 font-bold drop-shadow-[0_2px_6px_rgba(92,58,33,0.95)] hover:text-white" : "font-medium text-[var(--cp-secondary)]")
                    }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${(!solid && isHome) ? "bg-white" : "bg-[var(--cp-primary)]"} ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Top Header Right Icons (Wishlist, Cart, Profile - Visible on Mobile & Desktop) */}
          <div className="flex items-center gap-1 sm:gap-4">
            
            {/* Wishlist Icon */}
            <Link
              href="/favourites"
              aria-label="Wishlist"
              aria-current={pathname === "/favourites" ? "true" : undefined}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:scale-110 ${pathname === "/favourites"
                  ? ((!solid && isHome) ? "text-white drop-shadow-[0_2px_6px_rgba(92,58,33,0.95)]" : "text-[var(--cp-primary)]")
                  : ((!solid && isHome) ? "text-white drop-shadow-[0_2px_6px_rgba(92,58,33,0.95)]" : "text-[var(--cp-secondary)]")
                }`}
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--cp-primary)] px-1 text-[10px] font-bold text-[var(--cp-bg)]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link
              href="/cart"
              aria-label="Cart"
              aria-current={pathname === "/cart" ? "true" : undefined}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:scale-110 ${pathname === "/cart"
                  ? ((!solid && isHome) ? "text-white drop-shadow-[0_2px_6px_rgba(92,58,33,0.95)]" : "text-[var(--cp-primary)]")
                  : ((!solid && isHome) ? "text-white drop-shadow-[0_2px_6px_rgba(92,58,33,0.95)]" : "text-[var(--cp-secondary)]")
                }`}
            >
              <ShoppingBag className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--cp-primary)] px-1 text-[10px] font-bold text-[var(--cp-bg)]">
                  {cart.length}
                </span>
              )}
            </Link>

            {/* Profile Icon (Mobile Screen View) */}
            <Link
              href="/account"
              aria-label="Account"
              aria-current={pathname === "/account" ? "true" : undefined}
              className={`flex sm:hidden h-10 w-10 items-center justify-center rounded-full transition-transform hover:scale-110 ${pathname === "/account"
                  ? ((!solid && isHome) ? "text-white drop-shadow-[0_2px_6px_rgba(92,58,33,0.95)]" : "text-[var(--cp-primary)]")
                  : ((!solid && isHome) ? "text-white drop-shadow-[0_2px_6px_rgba(92,58,33,0.95)]" : "text-[var(--cp-secondary)]")
                }`}
            >
              <User className="h-5 w-5" />
            </Link>

            {/* Profile Button (Desktop View) */}
            <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }} className="hidden sm:block">
              <Link
                href="/account"
                className="flex items-center gap-2 rounded-full bg-[var(--cp-primary)] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-[0_8px_24px_-8px_rgba(204,119,34,0.55)]"
              >
                <User className="h-3.5 w-3.5" />
                My Account
              </Link>
            </motion.div>

          </div>
        </div>
      </header>

      {/* Mobile-only quick-access bottom bar (Home, About Us, Shop, Blog, Contact) */}
      <nav
        className={`fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-[var(--cp-secondary)]/10 bg-[var(--cp-bg)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden ${isHome && !introFinished ? "opacity-0 pointer-events-none translate-y-full" : "opacity-100 pointer-events-auto translate-y-0 transition-transform duration-500 ease-out"}`}
        aria-label="Quick navigation"
      >
        {BOTTOM_NAV_ITEMS.map((item) => {
          const isActive = item.href.startsWith("#")
            ? isHome && activeHref === item.href
            : pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={resolveNavHref(item.href, isHome)}
              onClick={(e) => handleNavClick(e, item.href)}
              aria-current={isActive ? "true" : undefined}
              className={`relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[9px] font-semibold uppercase tracking-wide transition-colors ${isActive ? "text-[var(--cp-primary)]" : "text-[var(--cp-secondary)]/70"
                }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 2} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

