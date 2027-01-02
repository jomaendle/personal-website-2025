import type { Metadata } from "next";
import type { Lang } from "@/lib/state/business-copy";
import { TRAINING_COPY } from "@/lib/state/training-copy";
import { WEBAPPS_COPY } from "@/lib/state/webapps-copy";
import { WEBDESIGN_COPY } from "@/lib/state/webdesign-copy";

/** Metadata for one of the three offers, in one language. */
function offerMetadata(
  {
    meta,
    path,
    locale,
  }: {
    meta: { title: string; description: string };
    path: string;
    locale: string;
  },
  base: string,
): Metadata {
  const image = `/api/og-image?title=${encodeURIComponent(meta.title)}&description=${encodeURIComponent(meta.description)}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: {
        de: base,
        en: `${base}/en`,
        "x-default": base,
      },
      types: { "text/markdown": `${path}.md` },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://www.jomaendle.com${path}`,
      locale,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: meta.title }],
    },
  };
}

export const webdesignMetadata = (lang: Lang) =>
  offerMetadata(WEBDESIGN_COPY[lang], "/webdesign");

export const webappsMetadata = (lang: Lang) =>
  offerMetadata(WEBAPPS_COPY[lang], "/web-apps");

export const trainingMetadata = (lang: Lang) =>
  offerMetadata(TRAINING_COPY[lang], "/ki-schulung");
