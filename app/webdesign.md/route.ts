import { renderWebdesignMarkdown } from "@/lib/webdesign-markdown";

export const dynamic = "force-static";

const md = renderWebdesignMarkdown("de");

export function GET() {
  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
