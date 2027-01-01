import { WebappsContent } from "@/components/webdesign/webapps-content";
import { webappsMetadata } from "@/lib/webdesign-metadata";

export const dynamic = "force-static";

export const metadata = webappsMetadata("de");

export default function WebappsPage() {
  return <WebappsContent lang="de" />;
}
