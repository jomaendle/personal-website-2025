import {
  markdownResponse,
  renderWebappsMarkdown,
} from "@/lib/webdesign-markdown";

export const dynamic = "force-static";

const md = renderWebappsMarkdown("en");

export const GET = () => markdownResponse(md, "/web-apps/en");
