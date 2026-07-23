"use client";

import { createContext, useCallback, useContext, useEffect, type ReactNode } from "react";
import { useLenisScroll } from "./hooks/useLenisScroll";

interface LenisContextValue {
  scrollTo: (target: string) => void;
}

const LenisContext = createContext<LenisContextValue>({
  scrollTo: (target) => {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  },
});

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenis = useLenisScroll();

  const scrollTo = useCallback(
    (target: string) => {
      // Hero is GSAP-pinned for a long scroll distance; once scrolled past it, the section's
      // own DOM rect settles at the *end* of that pin (fully-revealed benefits state), not the
      // page top. So "#home" must always target absolute scroll 0, not the element's rect.
      if (target === "#home") {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.2 });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      } else {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [lenis]
  );

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash;
      const timeoutId = setTimeout(() => {
        scrollTo(hash);
      }, 300);
      return () => clearTimeout(timeoutId);
    }
  }, [scrollTo]);

  return <LenisContext.Provider value={{ scrollTo }}>{children}</LenisContext.Provider>;
}

export function useLenisContext() {
  return useContext(LenisContext);
}
