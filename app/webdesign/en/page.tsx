import { WebdesignContent } from "@/components/webdesign/webdesign-content";
import { webdesignMetadata } from "@/lib/webdesign-metadata";

export const dynamic = "force-static";

export const metadata = webdesignMetadata("en");

export default function WebdesignEnPage() {
  return <WebdesignContent lang="en" />;
}
