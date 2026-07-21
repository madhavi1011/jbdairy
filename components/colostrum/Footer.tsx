"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, MessageCircle, Share2 } from "lucide-react";
import { useLenisContext } from "./LenisProvider";
import { NAV_ITEMS, resolveNavHref } from "./lib/data";

// lucide-react dropped trademarked brand glyphs — generic stand-ins, same convention
// already used elsewhere in this codebase (see app/contact/page.tsx).
const SOCIALS = [
  { icon: Camera, label: "Instagram", href: "#" },
  { icon: MessageCircle, label: "Facebook", href: "#" },
  { icon: Share2, label: "Twitter", href: "#" },
];

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useLenisContext();

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (!href.startsWith("#") || !isHome) return; // real route, or "/#section" from another page
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <footer className="relative bg-[var(--cp-bg)] px-6 py-14 pb-24 sm:px-10 lg:px-20 lg:pb-14">
      <div className="mx-auto max-w-7xl border-t border-[var(--cp-secondary)]/10 pt-10">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          <Link
            href={resolveNavHref("#home", isHome)}
            onClick={(e) => handleNavClick(e, "#home")}
            className="font-heading text-lg font-semibold tracking-wide text-[var(--cp-secondary)]"
          >
            Colostrum<span className="text-[var(--cp-primary)]">.</span>
          </Link>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={resolveNavHref(item.href, isHome)}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs font-medium uppercase tracking-wider text-[var(--cp-secondary)]/70 transition-colors hover:text-[var(--cp-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--cp-primary)]/10 text-[var(--cp-secondary)] transition-transform hover:scale-110 hover:bg-[var(--cp-primary)]/20"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-[var(--cp-secondary)]/50">
          © {new Date().getFullYear()} Colostrum. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
