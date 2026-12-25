"use client";

import { startTransition, useEffect, useState } from "react";

/**
 * Renders the current year after mount to stay deterministic during prerender
 * (Cache Components disallows `new Date()` during render without Suspense).
 */
export function CurrentYear() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    startTransition(() => setYear(new Date().getFullYear()));
  }, []);

  return <>{year}</>;
}
