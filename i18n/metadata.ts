import type { Metadata } from "next";
import { locales, localeTags, type Locale } from "./config";
import { getDictionary } from "./get-dictionary";

type PageKey = Exclude<keyof ReturnType<typeof getDictionary>["meta"], "siteTitle" | "siteDescription">;

export const SITE_URL = "https://botirjon.uz";
export const SITE_NAME = "Botirjon Shokirov";

/** The share card used for og:image and twitter:image (made by scripts/make-share-images.mjs). */
export const SHARE_IMAGE = {
  url: "/og/default.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Botirjon Shokirov, founder of Bronit, full-stack engineer",
};

/** Open Graph wants language_TERRITORY, so not the BCP 47 tag (uz-Latn-UZ). */
export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  ru: "ru_RU",
  uz: "uz_UZ",
};

/** Absolute URL of a localized page: absoluteUrl("ru", "/about") → https://botirjon.uz/ru/about. */
export function absoluteUrl(locale: Locale, path: string): string {
  return `${SITE_URL}/${locale}${path === "/" ? "" : path}`;
}

/** canonical + hreflang links for one path in every locale. */
export function alternatesFor(locale: Locale, path: string): Metadata["alternates"] {
  const suffix = path === "/" ? "" : path;
  return {
    canonical: `/${locale}${suffix}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [localeTags[l], `/${l}${suffix}`])),
      "x-default": `/en${suffix}`,
    },
  };
}

interface ShareOptions {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  /** Extra Open Graph fields, e.g. article dates. */
  openGraph?: Record<string, unknown>;
}

/**
 * Full metadata for one page: title, description, canonical/hreflang and the
 * complete Open Graph + Twitter set. Next replaces (not merges) `openGraph`
 * and `twitter` from the layout, so every page has to carry all of it.
 */
export function shareMetadata({ locale, path, title, description, openGraph }: ShareOptions): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      title,
      description,
      url: absoluteUrl(locale, path),
      siteName: SITE_NAME,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [SHARE_IMAGE],
      ...openGraph,
    } as Metadata["openGraph"],
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: SHARE_IMAGE.url, alt: SHARE_IMAGE.alt }],
    },
  };
}

export function pageMetadata(locale: Locale, key: PageKey, path: string): Metadata {
  const { title, description } = getDictionary(locale).meta[key];
  return shareMetadata({ locale, path, title, description });
}
