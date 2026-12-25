"use client";

import { usePathname } from "next/navigation";

import { usePageMetadata } from "@/hooks/use-page-metadata";
import type { PageKey } from "@/i18n/types";

const ROUTE_TO_PAGE: Record<string, PageKey> = {
  "/": "home",
  "/reis": "reis",
  "/excursies": "excursies",
  "/duurzaam": "duurzaam",
  "/over-ons": "overons",
  "/contact": "contact",
};

export function RouteMetadata() {
  const pathname = usePathname();
  const pageKey = ROUTE_TO_PAGE[pathname] ?? "home";
  usePageMetadata(pageKey);
  return null;
}
