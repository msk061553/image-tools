"use client";

import Link from "next/link";
import { imageTools, pdfTools } from "@/lib/tools/tools";

const groups = [
  {
    title: "Convert",
    color: "blue",
    links: [
      ...imageTools.map((tool) => ({ slug: tool.slug, title: tool.title })),
      { slug: "heic-to-jpg", title: "HEIC to JPG" },
    ],
  },
  {
    title: "Edit",
    color: "green",
    links: [
      { slug: "resize-image", title: "Resize Image" },
      { slug: "crop-image", title: "Crop Image" },
      { slug: "rotate-image", title: "Rotate & Flip" },
    ],
  },
  {
    title: "Optimize",
    color: "orange",
    links: [
      { slug: "compress-image", title: "Compress Image" },
      { slug: "compress-image-to-50kb", title: "Compress to 50 KB" },
      { slug: "compress-image-to-100kb", title: "Compress to 100 KB" },
      { slug: "compress-image-to-200kb", title: "Compress to 200 KB" },
      { slug: "compress-image-to-500kb", title: "Compress to 500 KB" },
      { slug: "compress-image-to-1mb", title: "Compress to 1 MB" },
      { slug: "compress-image-to-2mb", title: "Compress to 2 MB" },
    ],
  },
  {
    title: "Analyze",
    color: "purple",
    links: [
      { slug: "image-metadata-viewer", title: "Image Metadata Viewer" },
      { slug: "batch-converter", title: "Batch Converter" },
    ],
  },
  {
    title: "PDF Tools",
    color: "red",
    links: pdfTools.map((tool) => ({ slug: tool.slug, title: tool.title })),
  },
];

const colorClasses: Record<string, string> = {
  blue: "text-blue-600 hover:bg-blue-50 hover:text-blue-700",
  green: "text-green-600 hover:bg-green-50 hover:text-green-700",
  orange: "text-orange-600 hover:bg-orange-50 hover:text-orange-700",
  purple: "text-purple-600 hover:bg-purple-50 hover:text-purple-700",
  red: "text-red-600 hover:bg-red-50 hover:text-red-700",
};

export default function Header() {
  return (
    <header className="border-b border-blue-100 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight text-blue-600 transition hover:text-blue-700">
            ConvertImageFreely
          </Link>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600">
            <Link href="/" className="font-medium transition hover:text-blue-600">Home</Link>

            {/* Desktop category dropdown */}
            <div className="group relative hidden sm:block">
              <button type="button" className="flex items-center gap-1 font-medium transition hover:text-blue-600">
                Tools <span className="text-xs text-blue-500">▾</span>
              </button>
              <div className="invisible absolute right-0 top-full z-50 mt-2 w-[34rem] rounded-2xl border border-blue-100 bg-white p-4 opacity-0 shadow-xl transition-all duration-150 group-hover:visible group-hover:opacity-100">
                <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                  {groups.map((group) => (
                    <section key={group.title}>
                      <h3 className={`mb-2 px-2 text-[11px] font-bold uppercase tracking-wider ${group.color === "blue" ? "text-blue-500" : group.color === "green" ? "text-green-600" : group.color === "orange" ? "text-orange-600" : group.color === "purple" ? "text-purple-500" : "text-red-500"}`}>
                        {group.title}
                      </h3>
                      <div className="space-y-1">
                        {group.links.map((tool) => (
                          <Link key={tool.slug} href={`/${tool.slug}`} className={`block rounded-lg px-3 py-2 text-sm text-gray-700 transition ${colorClasses[group.color]}`}>
                            {tool.title}
                          </Link>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile categories */}
            <div className="w-full space-y-4 sm:hidden">
              <div className="font-medium text-blue-700">Tools</div>
              {groups.map((group) => (
                <section key={group.title}>
                  <h3 className={`mb-2 text-xs font-bold uppercase tracking-wider ${group.color === "blue" ? "text-blue-500" : group.color === "green" ? "text-green-600" : group.color === "orange" ? "text-orange-600" : group.color === "purple" ? "text-purple-500" : "text-red-500"}`}>
                    {group.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {group.links.map((tool) => (
                      <Link key={tool.slug} href={`/${tool.slug}`} className="text-gray-600 transition hover:text-blue-600">
                        {tool.title}
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <Link href="/guides" className="font-medium transition hover:text-blue-600">Guides</Link>
            <Link href="/about" className="font-medium transition hover:text-blue-600">About</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
