import SpecPageView from "@/components/SpecPageView";
import { specPageMetadata } from "@/lib/tools/spec-pages";

export const metadata = specPageMetadata("favicon-size");

export default function Page() {
  return <SpecPageView slug="favicon-size" />;
}
