import { WebdesignContent } from "@/components/webdesign/webdesign-content";
import { webdesignMetadata } from "@/lib/webdesign-metadata";

export const dynamic = "force-static";

export const metadata = webdesignMetadata("de");

export default function WebdesignPage() {
  return <WebdesignContent lang="de" />;
}
