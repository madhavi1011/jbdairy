"use client";

import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

export function useHashNav() {
  const pathname = usePathname();
  const lenis = useLenis();

  return (e: React.MouseEvent, href: string) => {
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;

    const targetPath = href.slice(0, hashIndex) || "/";
    const hash = href.slice(hashIndex + 1);

    if (pathname !== targetPath) return;

    e.preventDefault();
    const el = document.getElementById(hash);
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", `${targetPath}#${hash}`);
  };
}
