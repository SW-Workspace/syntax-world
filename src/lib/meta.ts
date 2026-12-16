import type { Metadata, Viewport } from "next";
import { COPY, SITE_URL, type Lang } from "@/lib/site";

export const viewport: Viewport = { themeColor: "#07060C", width: "device-width", initialScale: 1 };

export function buildMetadata(lang: Lang): Metadata {
  const c = COPY[lang];
  const path = lang === "en" ? "/en" : "/";
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: c.title, template: "%s · Syntax World" },
    description: c.description,
    keywords: c.keywords,
    applicationName: "Syntax World",
    authors: [{ name: "Syntax World", url: SITE_URL }],
    creator: "Syntax World",
    publisher: "Syntax World",
    category: "technology",
    alternates: { canonical: path, languages: { es: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      type: "website", url: path, siteName: "Syntax World", title: c.ogTitle, description: c.ogDesc, locale: c.locale,
      alternateLocale: lang === "es" ? ["en_US"] : ["es_ES"],
      images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "Syntax World" }],
    },
    twitter: { card: "summary_large_image", title: c.ogTitle, description: c.ogDesc, images: ["/brand/og-image.png"] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    icons: {
      icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/brand/favicon.svg", type: "image/svg+xml" }],
      apple: "/brand/apple-touch-icon.png",
    },
    manifest: "/manifest.webmanifest",
    formatDetection: { telephone: false, email: false, address: false },
  };
}

// Metadata for blog, service, project and team pages. `alt` is the same page in the other language, if it exists.
// The share image comes from the opengraph-image.tsx next to each page.
export function pageMeta(lang: Lang, o: { title: string; description: string; path: string; alt?: string; published?: string; modified?: string }): Metadata {
  const base = { url: o.path, siteName: "Syntax World", title: o.title, description: o.description, locale: COPY[lang].locale };
  return {
    title: o.title,
    description: o.description,
    alternates: {
      canonical: o.path,
      languages: o.alt ? { [lang]: o.path, [lang === "es" ? "en" : "es"]: o.alt, "x-default": lang === "es" ? o.path : o.alt } : undefined,
    },
    openGraph: o.published
      ? { ...base, type: "article", publishedTime: o.published, modifiedTime: o.modified ?? o.published }
      : { ...base, type: "website" },
    twitter: { card: "summary_large_image", title: o.title, description: o.description },
  };
}
