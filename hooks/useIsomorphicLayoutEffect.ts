"use client";

import { useEffect, useLayoutEffect } from "react";

// useLayoutEffect warns during SSR (Next.js renders on the server first).
// Fall back to useEffect there; both resolve to the same client-side effect after hydration.
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
