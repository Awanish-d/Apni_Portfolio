"use client";

import { useEffect, useState, useCallback, useRef } from "react";

export function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const initializedRef = useRef(false);

  const handleChange = useCallback((event: MediaQueryListEvent) => {
    setPrefersReduced(event.matches);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Set initial value only once
    if (!initializedRef.current) {
      setPrefersReduced(mediaQuery.matches);
      initializedRef.current = true;
    }

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [handleChange]);

  return prefersReduced;
}