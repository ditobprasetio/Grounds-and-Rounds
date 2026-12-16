import type { Metadata } from "next";
import { getMenuContent, getMenuStats, getSiteContent } from "@/lib/content";
import type { SiteContent } from "@/types/content";

function ensureAbsoluteUrl(value: string): string {
  const trimmed = value.trim().replace(/\/+$/, "");
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit && explicit.trim().length > 0) {
    const trimmed = explicit.trim();
    const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    let parsed: URL;
    try {
      parsed = new URL(candidate);
    } catch {
      throw new Error("NEXT_PUBLIC_SITE_URL bukan URL yang valid.");
    }
    if (parsed.protocol !== "https:") {
      throw new Error(
        "NEXT_PUBLIC_SITE_URL harus memakai https:// (http:// ditolak).",
      );
    }
    return parsed.toString().replace(/\/+$/, "");
  }

  const vercelUrl =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercelUrl && vercelUrl.trim().length > 0) {
    return ensureAbsoluteUrl(vercelUrl);
  }

  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export function absoluteUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, `${siteUrl}/`).toString();
}

export function formatRupiah(amount: number): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp${formatted}`;
}

function assertHttpsUrl(
  value: string,
  field: string,
  allowedHosts: readonly string[],
): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`content/site.json: ${field} bukan URL yang valid.`);
  }

  if (url.protocol !== "https:") {
    throw new Error(`content/site.json: ${field} harus memakai https.`);
  }

  if (!allowedHosts.includes(url.hostname)) {
    throw new Error(
      `content/site.json: ${field} harus memakai host resmi (${allowedHosts.join(", ")}).`,
    );
  }

  return url;
}

function assertLocalAssetPath(value: string, field: string): void {
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("://")) {
    throw new Error(
      `content/site.json: ${field} harus berupa path aset lokal yang diawali "/".`,
    );
  }
}

function assertWhatsAppConfig(site: SiteContent): void {
  const { number } = site.whatsapp;

  if (!/^62\d{8,13}$/.test(number)) {
    throw new Error(
      "content/site.json: whatsapp.number harus diawali 62 dan hanya berisi 10–15 digit.",
    );
  }
}

function buildMapEmbedUrlFromCoords(latitude: number, longitude: number): string {
  return `https://maps.google.com/maps?q=${latitude},${longitude}&z=17&hl=id&output=embed`;
}

function assertSiteConfig(site: SiteContent): void {
  assertWhatsAppConfig(site);

  assertHttpsUrl(site.location.mapsUrl, "location.mapsUrl", ["maps.app.goo.gl"]);
  assertHttpsUrl(site.instagram.url, "instagram.url", [
    "www.instagram.com",
    "instagram.com",
  ]);

  const { latitude, longitude } = site.location;
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    throw new Error("content/site.json: location.latitude harus di antara -90 dan 90.");
  }
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    throw new Error("content/site.json: location.longitude harus di antara -180 dan 180.");
  }

  if (site.location.mapTitle.trim().length === 0) {
    throw new Error("content/site.json: location.mapTitle tidak boleh kosong.");
  }

  const mapEmbedUrl = buildMapEmbedUrlFromCoords(latitude, longitude);
  assertHttpsUrl(mapEmbedUrl, "location.mapEmbedUrl (turunan koordinat)", [
    "maps.google.com",
  ]);

  assertLocalAssetPath(site.brand.logo.src, "brand.logo.src");
  assertLocalAssetPath(site.seo.ogImage.src, "seo.ogImage.src");

  if (
    !Number.isFinite(site.seo.ogImage.width) ||
    !Number.isFinite(site.seo.ogImage.height) ||
    site.seo.ogImage.width <= 0 ||
    site.seo.ogImage.height <= 0
  ) {
    throw new Error("content/site.json: seo.ogImage width/height harus angka positif.");
  }
}

assertSiteConfig(getSiteContent());

export function buildWhatsAppUrl(message: string): string {
  const site = getSiteContent();
  assertWhatsAppConfig(site);
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function getDefaultWhatsAppUrl(): string {
  return buildWhatsAppUrl(getSiteContent().whatsapp.defaultMessage);
}

export function getMapsUrl(): string {
  return getSiteContent().location.mapsUrl;
}

export function getInstagramUrl(): string {
  return getSiteContent().instagram.url;
}

export function getMapEmbedUrl(): string {
  const { latitude, longitude } = getSiteContent().location;
  return buildMapEmbedUrlFromCoords(latitude, longitude);
}

export function getFullAddress(): string {
  const site = getSiteContent();
  const { streetAddress, locality, region, postalCode } = site.location;
  return `${site.brand.name}, ${streetAddress}, ${locality}, ${region} ${postalCode}`;
}

export function createPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const site = getSiteContent();
  const image = site.seo.ogImage;

  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords,
    alternates: {
      canonical: input.path,
    },
    openGraph: {
      title: input.title,
      description: input.description,
      url: input.path,
      siteName: site.brand.name,
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: image.src,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image.src],
    },
  };
}

export function getBusinessJsonLd(): Record<string, unknown> {
  const site = getSiteContent();
  const menu = getMenuContent();
  const { minPrice, maxPrice } = getMenuStats(menu);

  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${siteUrl}/#coffee-shop`,
    name: site.brand.name,
    alternateName: site.brand.alternateName,
    description: site.brand.description,
    url: `${siteUrl}/`,
    logo: absoluteUrl(site.brand.logo.src),
    image: absoluteUrl(site.seo.ogImage.src),
    telephone: `+${site.whatsapp.number}`,
    hasMap: site.location.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.location.streetAddress,
      addressLocality: site.location.locality,
      addressRegion: site.location.region,
      postalCode: site.location.postalCode,
      addressCountry: site.location.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.location.latitude,
      longitude: site.location.longitude,
    },
    areaServed: {
      "@type": "Place",
      name: site.location.areaServed,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days,
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    sameAs: [site.instagram.url],
    hasMenu: absoluteUrl("/menu"),
    priceRange: `${formatRupiah(minPrice)}–${formatRupiah(maxPrice)}`,
    currenciesAccepted: site.location.currenciesAccepted,
  };
}
