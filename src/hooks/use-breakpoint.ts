"use client";

import { useEffect, useState } from "react";

type Breakpoint = "lg" | "md" | "sm";

export function useBreakpoint(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>("sm");

  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const md = window.matchMedia("(min-width: 768px)");

    const compute = () => {
      if (lg.matches) return "lg";
      if (md.matches) return "md";
      return "sm";
    };

    const handler = () => setBp(compute());

    // Initialize and subscribe
    handler();
    lg.addEventListener("change", handler);
    md.addEventListener("change", handler);

    return () => {
      lg.removeEventListener("change", handler);
      md.removeEventListener("change", handler);
    };
  }, []);

  return bp;
}
