import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { locales, localeTags } from "@/i18n/config";

const BASE = "https://botirjon.uz";

/**
 * When the static pages last changed in a way worth recrawling. Bump by hand
 * when you edit their content. Home and /blog list posts, so they use the
 * newer of this and the newest post.
 */
const PAGES_UPDATED = "2026-12-14";
/** Matches "Last updated" on the privacy page. */
const PRIVACY_UPDATED = "2026-11-19";

const PAGES = ["", "/projects", "/about", "/experience", "/education", "/services", "/skills", "/blog", "/contact"];

/** One entry per page per language, each listing its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, lastModified: Date, priority: number) =>
    locales.map((locale) => ({
      url: `${BASE}/${locale}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [localeTags[l], `${BASE}/${l}${path}`])),
      },
    }));

  const newestPost = posts.reduce((max, p) => (p.date > max ? p.date : max), "");
  const pageDate = (path: string) => {
    const listsPosts = path === "" || path === "/blog";
    return new Date(listsPosts && newestPost > PAGES_UPDATED ? newestPost : PAGES_UPDATED);
  };

  return [
    ...PAGES.flatMap((p) => entry(p, pageDate(p), p === "" ? 1 : p === "/projects" ? 0.9 : 0.7)),
    ...posts.flatMap((post) => entry(`/blog/${post.slug}`, new Date(post.date), 0.6)),
    { url: `${BASE}/privacy`, lastModified: new Date(PRIVACY_UPDATED), changeFrequency: "yearly", priority: 0.2 },
  ];
}
