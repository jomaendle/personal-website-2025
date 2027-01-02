import {
  markdownResponse,
  renderWebdesignMarkdown,
} from "@/lib/webdesign-markdown";

export const dynamic = "force-static";

const md = renderWebdesignMarkdown("en");

export const GET = () => markdownResponse(md, "/webdesign/en");
