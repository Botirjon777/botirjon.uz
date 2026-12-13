import type { Post } from "@/content/blog/types";
import { bronit } from "@/data/bronit";
import { socials } from "@/data/socials";
import { zukkolar } from "@/data/zukkolar";
import { localeTags, type Locale } from "./config";
import { getDictionary } from "./get-dictionary";
import { SHARE_IMAGE, SITE_NAME, SITE_URL, absoluteUrl } from "./metadata";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SHARE_IMAGE_URL = `${SITE_URL}${SHARE_IMAGE.url}`;

/** Serializes JSON-LD for a <script> tag; escapes "<" so text can't close the tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const author = { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL };

/** Person + WebSite for the home page. */
export function homeJsonLd(locale: Locale) {
  const { meta, about } = getDictionary(locale);
  const bronitOrg = { "@type": "Organization", name: bronit.name, url: bronit.url };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE_NAME,
        url: SITE_URL,
        jobTitle: about.facts.role,
        description: meta.siteDescription,
        nationality: { "@type": "Country", name: "Uzbekistan" },
        worksFor: bronitOrg,
        founder: bronitOrg,
        owns: [{ "@type": "WebSite", name: zukkolar.name, url: zukkolar.url }],
        knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "Python", "PostgreSQL"],
        sameAs: Object.values(socials)
          .filter((s) => s.key !== "email")
          .map((s) => s.href),
        email: `mailto:${socials.email.handle}`,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        description: meta.siteDescription,
        inLanguage: localeTags[locale],
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}

/** BlogPosting + BreadcrumbList for one article. */
export function postJsonLd(locale: Locale, post: Post) {
  const c = post.content[locale];
  const { common } = getDictionary(locale);
  const { nav } = common;
  const url = absoluteUrl(locale, `/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: c.title,
        description: c.description ?? c.excerpt,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: localeTags[locale],
        url,
        mainEntityOfPage: url,
        image: post.cover ? `${SITE_URL}${post.cover.src}` : SHARE_IMAGE_URL,
        keywords: post.tags.join(", "),
        author,
        publisher: author,
        isPartOf: { "@type": "Blog", name: `${nav.blog} | ${common.name}`, url: absoluteUrl(locale, "/blog") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: nav.home, item: absoluteUrl(locale, "/") },
          { "@type": "ListItem", position: 2, name: nav.blog, item: absoluteUrl(locale, "/blog") },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      },
    ],
  };
}
