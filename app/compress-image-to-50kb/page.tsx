import TargetSizePage from "@/components/TargetSizePage";
import { targetSizeMetadata } from "@/lib/tools/target-sizes";

export const metadata = targetSizeMetadata("compress-image-to-50kb");

export default function Page() {
  return <TargetSizePage slug="compress-image-to-50kb" />;
}
