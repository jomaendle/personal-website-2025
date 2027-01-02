import {
  markdownResponse,
  renderTrainingMarkdown,
} from "@/lib/webdesign-markdown";

export const dynamic = "force-static";

const md = renderTrainingMarkdown("en");

export const GET = () => markdownResponse(md, "/ki-schulung/en");
