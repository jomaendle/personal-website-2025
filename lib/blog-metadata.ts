import type { Metadata } from "next";
import { BLOG_POSTS, type BlogPost } from "@/lib/state/blog";

/** The share card for a title and a line under it, drawn by /api/og-image. */
export function ogImage(title: string, description: string) {
  const query = new URLSearchParams({ title, description });
  return { url: `/api/og-image?${query}`, width: 1200, height: 630 };
}

/**
 * An article's `metadata` export: its own description, canonical address and
 * share card. Without these an article inherits the layout's, and every one of
 * them is shared as "I build things for the web".
 *
 * A draft (absent from `BLOG_POSTS`) keeps its route but asks not to be
 * indexed.
 */
export function postMetadata(post: BlogPost): Metadata {
  const { title, description } = post;
  const url = `/blog/${post.slug}`;
  const images = [ogImage(title, description)];
  const published = BLOG_POSTS.some(({ slug }) => slug === post.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: "Jo Mändle",
      publishedTime: new Date(`${post.date} UTC`).toISOString(),
      authors: ["https://www.jomaendle.com"],
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
    ...(!published && { robots: { index: false } }),
  };
}
