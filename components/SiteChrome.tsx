"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/colostrum/Navbar";
import { Footer } from "@/components/colostrum/Footer";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  // Home renders its own full chrome directly (incl. Lenis + its opening experience);
  // /colostrum-powder is only a redirect alias for old links, never actually renders.
  const isHome = pathname === "/" || pathname?.startsWith("/colostrum-powder");

  if (isAdmin || isHome) return <>{children}</>;

  return (
    <div className="colostrum-premium flex flex-1 flex-col bg-[var(--cp-bg)]">
      <Navbar />
      {/* pt-24 clears the fixed navbar — these inner pages have no hero to sit under */}
      <main className="flex flex-1 flex-col pt-24">{children}</main>
      <Footer />
    </div>
  );
}
