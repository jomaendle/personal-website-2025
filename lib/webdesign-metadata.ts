import type { Metadata } from "next";
import type { Lang } from "@/lib/state/business-copy";
import { WEBDESIGN_COPY } from "@/lib/state/webdesign-copy";

/** Page metadata for /webdesign and /webdesign/en, from one copy source. */
export function webdesignMetadata(lang: Lang): Metadata {
  const { meta, path, locale } = WEBDESIGN_COPY[lang];
  const image = `/api/og-image?title=${encodeURIComponent(meta.title)}&description=${encodeURIComponent(meta.description)}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: {
        de: "/webdesign",
        en: "/webdesign/en",
        "x-default": "/webdesign/en",
      },
      types: {
        "text/markdown": lang === "de" ? "/webdesign.md" : "/webdesign/en.md",
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://www.jomaendle.com${path}`,
      locale,
      type: "website",
      images: [{ url: image }],
    },
  };
}
