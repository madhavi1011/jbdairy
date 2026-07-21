"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section is currently in view and returns its href (e.g. "#products"),
 * so nav links can highlight themselves against real scroll position instead of a
 * manually-toggled click state.
 */
export function useActiveSection(hrefs: string[]) {
  const [activeHref, setActiveHref] = useState<string | null>(null);

  useEffect(() => {
    const elements = hrefs
      .filter((href) => href.startsWith("#")) // real routes (e.g. "/products") aren't in-page sections
      .map((href) => ({ href, el: document.getElementById(href.slice(1)) }))
      .filter((entry): entry is { href: string; el: HTMLElement } => entry.el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;

        const topMost = visible.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        )[0];
        const match = elements.find((entry) => entry.el === topMost.target);
        if (match) setActiveHref(match.href);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [hrefs]);

  return activeHref;
}
