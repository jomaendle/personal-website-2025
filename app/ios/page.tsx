import type { Metadata, Viewport } from "next";
import { Iphone } from "@/components/iphone/iphone";
import { NOW_SCRIPT } from "@/components/iphone/now-script";
import { PREPAINT_SCRIPT } from "@/components/iphone/persist";
import { getNoteSummaries } from "@/lib/iphone-notes";
import { getPhotoBytes } from "@/lib/iphone-photos";
import { IOS_PATH, IPHONE_COPY } from "@/lib/state/iphone-copy";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: IPHONE_COPY.metaTitle,
  description: IPHONE_COPY.metaDescription,
  alternates: { canonical: IOS_PATH },
  // Added to the Home Screen, it opens full-screen with the status bar over
  // the wallpaper, like a real home screen.
  appleWebApp: {
    capable: true,
    title: "Jo",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: `${IPHONE_COPY.metaTitle} | Jo Mändle`,
    description: IPHONE_COPY.metaDescription,
    url: `https://www.jomaendle.com${IOS_PATH}`,
    type: "website",
    siteName: "Jo Mändle",
    // The image is the phone itself: opengraph-image.png and twitter-image.png
    // beside this page, a capture of its home screen.
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  // Lets the screen run under the notch and home indicator; the stylesheet
  // pads with env(safe-area-inset-*).
  viewportFit: "cover",
};

/**
 * The phone fills the page: no scrollbar, nor the gutter the layout reserves
 * for one (set inline on <html>, hence `!important`; without it a strip of
 * the page showed down the right on desktop). The site's ambient light, an
 * endless animation on two fixed layers nobody can see here, is off too.
 *
 * In the page rather than an `html:has(.root)` rule in the stylesheet: with
 * one of those, every element an app adds makes the browser restyle the
 * document from the top. It goes when the page does.
 */
const PAGE_STYLE = `
html { scrollbar-gutter: auto !important; overflow: hidden; background: #000; }
body::before, body::after { display: none !important; }
`;

/**
 * Reached from the masthead's Web | iOS switch, not the site's nav; in
 * the sitemap, with its own share card.
 */
export default function IphonePage() {
  return (
    <>
      <style>{PAGE_STYLE}</style>
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: a constant, locally defined one-liner that has to run before first paint
        dangerouslySetInnerHTML={{ __html: PREPAINT_SCRIPT }}
      />
      <Iphone notes={getNoteSummaries()} photoBytes={getPhotoBytes()} />
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: a constant, locally defined script that fills in the reader's time before first paint
        dangerouslySetInnerHTML={{ __html: NOW_SCRIPT }}
      />
    </>
  );
}
