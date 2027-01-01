import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/state/blog";
import { IOS_PATH } from "@/lib/state/iphone-copy";

const baseUrl = "https://www.jomaendle.com";

/**
 * Slugs that are actually published.
 *
 * The scan below walks `app/blog/*` on disk, so without this filter every
 * directory containing a `page.mdx` is submitted to search engines — including
 * drafts that are deliberately kept out of `BLOG_POSTS` and off the blog index.
 * `BLOG_POSTS` is the publication decision; the filesystem is not.
 */
const PUBLISHED_SLUGS = new Set(BLOG_POSTS.map((post) => post.slug));

function getBlogPosts() {
  const blogDir = join(process.cwd(), "app", "blog");

  try {
    const entries = readdirSync(blogDir, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isDirectory())
      .filter((entry) => PUBLISHED_SLUGS.has(entry.name))
      .map((entry) => {
        const postPath = join(blogDir, entry.name);
        const mdxPath = join(postPath, "page.mdx");

        try {
          const stats = statSync(mdxPath);
          return {
            slug: entry.name,
            lastModified: stats.mtime,
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

type Frequency = "weekly" | "monthly" | "yearly";

const page = (
  path: string,
  changeFrequency: Frequency,
  priority: number,
  languages?: Record<string, string>,
) => ({
  url: `${baseUrl}${path}`,
  lastModified: new Date(),
  changeFrequency,
  priority,
  ...(languages && {
    alternates: {
      languages: Object.fromEntries(
        Object.entries(languages).map(([lang, p]) => [lang, `${baseUrl}${p}`]),
      ),
    },
  }),
});

const BUSINESS_LANGUAGES = { de: "/business", en: "/business/en" };
const WEBDESIGN_LANGUAGES = { de: "/webdesign", en: "/webdesign/en" };
const WEBAPPS_LANGUAGES = { de: "/web-apps", en: "/web-apps/en" };
const TRAINING_LANGUAGES = { de: "/ki-schulung", en: "/ki-schulung/en" };
const AI_IMPACT_LANGUAGES = { de: "/ki-wirkung", en: "/ai-impact" };

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    page("", "weekly", 1),
    page(IOS_PATH, "monthly", 0.6),
    page("/business", "monthly", 0.9, BUSINESS_LANGUAGES),
    page("/business/en", "monthly", 0.8, BUSINESS_LANGUAGES),
    page("/webdesign", "monthly", 0.9, WEBDESIGN_LANGUAGES),
    page("/webdesign/en", "monthly", 0.8, WEBDESIGN_LANGUAGES),
    page("/web-apps", "monthly", 0.9, WEBAPPS_LANGUAGES),
    page("/web-apps/en", "monthly", 0.8, WEBAPPS_LANGUAGES),
    page("/ki-schulung", "monthly", 0.9, TRAINING_LANGUAGES),
    page("/ki-schulung/en", "monthly", 0.8, TRAINING_LANGUAGES),
    // The AI impact audit. A separate offer with its own buyer, so it carries
    // the same priority as /business rather than sitting below it.
    page("/ki-wirkung", "monthly", 0.9, AI_IMPACT_LANGUAGES),
    page("/ai-impact", "monthly", 0.8, AI_IMPACT_LANGUAGES),
    page("/blog", "weekly", 0.8),
    page("/impressum", "yearly", 0.3),
    page("/datenschutz", "yearly", 0.3),
  ];

  const blogPages = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post?.slug}`,
    lastModified: post?.lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages];
}
