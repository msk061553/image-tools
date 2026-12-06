import type { Metadata } from "next";
import Link from "next/link";
import GuideCard from "@/components/GuideCard";
import { guides } from "@/lib/guides/guides";
import { specPages } from "@/lib/tools/spec-pages";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.convertimagefreely.com";

export const metadata: Metadata = {
  title: "Image Guides - ConvertImageFreely",
  description:
    "Helpful guides about JPG, PNG, WebP, image conversion, file sizes, and choosing the right image format.",
  alternates: {
    canonical: `${BASE_URL}/guides`,
  },
  openGraph: {
    title: "Image Guides - ConvertImageFreely",
    description:
      "Helpful guides about JPG, PNG, WebP, image conversion, file sizes, and choosing the right image format.",
    type: "website",
    url: `${BASE_URL}/guides`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function GuidesPage() {
  return (
    <main>
      <section className="border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center md:py-24">
          <div className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            ConvertImageFreely Guides
          </div>

          <h1 className="mx-auto mt-3 max-w-4xl text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Image Conversion Guides
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Learn more about JPG, PNG, WebP, image conversion, file sizes,
            and choosing the right image format for your needs.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {guides.map((guide) => (
            <GuideCard
              key={guide.slug}
              slug={guide.slug}
              title={guide.title}
              description={guide.description}
            />
          ))}

          <GuideCard
            slug="image-format-comparison"
            title="JPG vs PNG vs WebP: Real File Size & Quality Comparison"
            description="Compare JPG, PNG, and WebP using the same test images and measured file sizes."
          />

          <GuideCard
            slug="image-compression-test"
            title="Image Compression Test: JPG vs WebP Quality and File Size"
            description="See how JPG and WebP compression affect image file size at different quality settings."
          />
        </div>
      </section>

      <section className="border-t border-blue-100 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Size and spec guides
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-gray-600">
            Official image requirements, read from the platform’s own help
            pages, with the date we checked.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {specPages.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                  {p.h1}
                </h3>
                <p className="mt-3 leading-7 text-gray-600">
                  {p.description}
                </p>
                <div className="mt-5 text-sm font-medium text-blue-600">
                  See the specs →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}