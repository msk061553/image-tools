import { permanentRedirect } from "next/navigation";

type PageProps = {
  params: Promise<{ path?: string[] }>;
};

/**
 * This language version was retired. Permanently redirect every old URL
 * (e.g. /ko/compress-image) to its English equivalent (/compress-image).
 */
export default async function LegacyLocaleRedirect({ params }: PageProps) {
  const { path } = await params;
  permanentRedirect(path && path.length > 0 ? `/${path.join("/")}` : "/");
}
