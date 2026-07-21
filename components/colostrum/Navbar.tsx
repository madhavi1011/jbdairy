"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, Heart, ShoppingBag, Home as HomeIcon, Package, type LucideIcon } from "lucide-react";
import { useScrolled } from "@/hooks/useScrolled";
import { useStore } from "@/contexts/StoreContext";
import { useActiveSection } from "./hooks/useActiveSection";
import { useLenisContext } from "./LenisProvider";
import { NAV_ITEMS, resolveNavHref } from "./lib/data";

const NAV_HREFS = NAV_ITEMS.map((item) => item.href);

const BOTTOM_NAV_ITEMS: { key: string; label: string; href: string; icon: LucideIcon }[] = [
  { key: "home", label: "Home", href: "#home", icon: HomeIcon },
  { key: "products", label: "Shop", href: "/products", icon: Package },
  { key: "wishlist", label: "Wishlist", href: "/favourites", icon: Heart },
  { key: "cart", label: "Cart", href: "/cart", icon: ShoppingBag },
  { key: "account", label: "Account", href: "/account", icon: User },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // Same scroll-based transparent → solid behavior everywhere, so the navbar looks
  // identical on every page instead of being permanently solid on non-home routes.
  const solid = useScrolled(40);
  const activeHref = useActiveSection(NAV_HREFS);
  const { scrollTo } = useLenisContext();
  const { cart, wishlist } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#") || !isHome) {
      setMobileOpen(false);
      return; // a real route (e.g. "/products"), or "/#section" from another page — let the Link navigate
    }
    e.preventDefault();
    scrollTo(href);
    setMobileOpen(false);
  };

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-[var(--cp-bg)]/90 shadow-[0_8px_30px_-12px_rgba(129,89,0,0.25)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        <Link
          href={resolveNavHref("#home", isHome)}
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-3 font-heading text-lg font-semibold tracking-wide text-[var(--cp-secondary)]"
        >
          <Image
            src="/jaybhavanilogo.jpeg"
            alt="Jay Bhavani Dairy Logo"
            width={40}
            height={40}
            className="rounded-full object-cover shadow-sm"
          />
          <span className="hidden sm:inline-block">
            Jay Bhavani <span className="text-[var(--cp-primary)]">Dairy</span>
          </span>
        </Link>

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
                className={`group relative text-[13px] font-medium uppercase tracking-wider transition-colors duration-300 ${
                  isActive ? "text-[var(--cp-primary)]" : "text-[var(--cp-secondary)]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-[var(--cp-primary)] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/favourites"
            aria-label="Wishlist"
            aria-current={pathname === "/favourites" ? "true" : undefined}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:scale-110 ${
              pathname === "/favourites" ? "text-[var(--cp-primary)]" : "text-[var(--cp-secondary)]"
            }`}
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--cp-primary)] px-1 text-[10px] font-bold text-[var(--cp-bg)]">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            aria-current={pathname === "/cart" ? "true" : undefined}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:scale-110 ${
              pathname === "/cart" ? "text-[var(--cp-primary)]" : "text-[var(--cp-secondary)]"
            }`}
          >
            <ShoppingBag className="h-5 w-5" />
            {cart.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--cp-primary)] px-1 text-[10px] font-bold text-[var(--cp-bg)]">
                {cart.length}
              </span>
            )}
          </Link>

          <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }} className="hidden sm:block">
            <Link
              href="/account"
              className="flex items-center gap-2 rounded-full bg-[var(--cp-primary)] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)] shadow-[0_8px_24px_-8px_rgba(204,119,34,0.55)]"
            >
              <User className="h-3.5 w-3.5" />
              My Account
            </Link>
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--cp-secondary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-[var(--cp-bg)]/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 pb-6">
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
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-[var(--cp-primary)]/10 ${
                      isActive ? "bg-[var(--cp-primary)]/10 text-[var(--cp-primary)]" : "text-[var(--cp-secondary)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-2 flex items-center gap-2">
                <Link
                  href="/favourites"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--cp-primary)]/10 py-3 text-xs font-bold uppercase tracking-widest text-[var(--cp-secondary)]"
                >
                  <Heart className="h-3.5 w-3.5" />
                  Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ""}
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--cp-primary)]/10 py-3 text-xs font-bold uppercase tracking-widest text-[var(--cp-secondary)]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Cart{cart.length > 0 ? ` (${cart.length})` : ""}
                </Link>
              </div>

              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[var(--cp-primary)] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[var(--cp-bg)]"
              >
                <User className="h-3.5 w-3.5" />
                My Account
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>

    {/* Mobile-only quick-access bar. Desktop is untouched — hidden entirely at lg. */}
    <nav
      className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-[var(--cp-secondary)]/10 bg-[var(--cp-bg)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      aria-label="Quick navigation"
    >
      {BOTTOM_NAV_ITEMS.map((item) => {
        const isActive = item.href.startsWith("#")
          ? isHome && activeHref === item.href
          : pathname === item.href;
        const count = item.key === "wishlist" ? wishlist.length : item.key === "cart" ? cart.length : 0;
        const Icon = item.icon;
        return (
          <Link
            key={item.key}
            href={resolveNavHref(item.href, isHome)}
            onClick={(e) => handleNavClick(e, item.href)}
            aria-current={isActive ? "true" : undefined}
            className={`relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-semibold uppercase tracking-wide transition-colors ${
              isActive ? "text-[var(--cp-primary)]" : "text-[var(--cp-secondary)]/70"
            }`}
          >
            <span className="relative">
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 2} />
              {count > 0 && (
                <span className="absolute -right-2 -top-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[var(--cp-primary)] px-1 text-[9px] font-bold text-[var(--cp-bg)]">
                  {count}
                </span>
              )}
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
    </>
  );
}
