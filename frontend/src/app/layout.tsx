import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { FloatingActions } from "@/components/layout/floating-actions";
import { PageProgress } from "@/components/layout/page-progress";
import { RouteMetadata } from "@/components/layout/route-metadata";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { LanguageProvider } from "@/components/providers/language-provider";
import { IconSprite } from "@/components/shared/icon-sprite";
import { rootMetadata, travelAgencyJsonLd } from "@/lib/metadata";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#064e3b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="nl"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans antialiased">
        <IconSprite />
        <LanguageProvider>
          <RouteMetadata />
          <SkipLink />
          <PageProgress />
          <SiteHeader />
          {children}
          <SiteFooter />
          <FloatingActions />
        </LanguageProvider>
        <script type="application/ld+json">
          {JSON.stringify(travelAgencyJsonLd)}
        </script>
      </body>
    </html>
  );
}
