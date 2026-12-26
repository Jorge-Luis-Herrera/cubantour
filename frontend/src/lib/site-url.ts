const FALLBACK_SITE_URL = "https://cubantour.vercel.app";

function normalizeSiteUrl(value: string | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    return new URL(withProtocol).origin;
  } catch {
    return null;
  }
}

/**
 * Canonical site origin used by metadata, JSON-LD, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL to the production custom domain when it is connected
 * in Vercel; otherwise Vercel's production domain (or the current alias) is used.
 */
export const SITE_URL =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  FALLBACK_SITE_URL;
