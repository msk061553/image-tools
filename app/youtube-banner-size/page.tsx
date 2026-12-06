import SpecPageView from "@/components/SpecPageView";
import { specPageMetadata } from "@/lib/tools/spec-pages";

export const metadata = specPageMetadata("youtube-banner-size");

export default function Page() {
  return <SpecPageView slug="youtube-banner-size" />;
}
