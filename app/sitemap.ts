import type { MetadataRoute } from "next";
import { imageTools, pdfTools, utilityTools } from "@/lib/tools/tools";
import { guides } from "@/lib/guides/guides";
import { targetSizes } from "@/lib/tools/target-sizes";
import { specPages } from "@/lib/tools/spec-pages";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.convertimagefreely.com";

// Tool pages that are not part of the generated converter set.
const standaloneTools = [
  "compress-image",
  "resize-image",
  "crop-image",
  "rotate-image",
  "batch-converter",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    ...imageTools.map((t) => `/${t.slug}`),
    ...standaloneTools.map((slug) => `/${slug}`),
    ...targetSizes.map((t) => `/${t.slug}`),
    ...specPages.map((p) => `/${p.slug}`),
    ...pdfTools.map((t) => `/${t.slug}`),
    ...utilityTools.map((t) => `/${t.slug}`),
    "/guides",
    "/guides/image-format-comparison",
    "/guides/image-compression-test",
    ...guides.map((g) => `/guides/${g.slug}`),
  ];

  // De-duplicate while keeping order.
  return Array.from(new Set(paths)).map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path.startsWith("/guides") ? 0.7 : 0.8,
  }));
}
