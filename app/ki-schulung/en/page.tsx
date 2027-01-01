import { TrainingContent } from "@/components/webdesign/training-content";
import { trainingMetadata } from "@/lib/webdesign-metadata";

export const dynamic = "force-static";

export const metadata = trainingMetadata("en");

export default function TrainingPage() {
  return <TrainingContent lang="en" />;
}
