import Link from "next/link";
import type { Metadata } from "next";
import { imageTools, pdfTools, utilityTools } from "@/lib/tools/tools";
import { targetSizes } from "@/lib/tools/target-sizes";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.convertimagefreely.com";

export const metadata: Metadata = {
  title: "About ConvertImageFreely",
  description:
    "What ConvertImageFreely offers, how your files are handled, and how the file-size numbers on this site are measured.",
  alternates: { canonical: `${BASE_URL}/about` },
};

const editTools = [
  { href: "/compress-image", label: "Compress Image" },
  { href: "/resize-image", label: "Resize Image" },
  { href: "/crop-image", label: "Crop Image" },
  { href: "/rotate-image", label: "Rotate & Flip" },
  { href: "/batch-converter", label: "Batch Converter" },
];

function LinkList({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {items.map((i) => (
        <li key={i.href}>
          <Link
            href={i.href}
            className="inline-block rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
          >
            {i.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <main>
      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            About ConvertImageFreely
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            ConvertImageFreely is a set of free image and PDF tools that run in
            your browser, together with guides that show what each tool does to
            your files, using measured file sizes rather than general claims.
          </p>

          <div className="mt-12 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                What you can do here
              </h2>

              <h3 className="mt-6 font-semibold text-gray-900">
                Convert formats
              </h3>
              <LinkList
                items={[
                  ...imageTools.map((t) => ({
                    href: `/${t.slug}`,
                    label: t.title,
                  })),
                  ...utilityTools
                    .filter((t) => t.slug === "heic-to-jpg")
                    .map((t) => ({ href: `/${t.slug}`, label: t.title })),
                  ...pdfTools.map((t) => ({
                    href: `/${t.slug}`,
                    label: t.title,
                  })),
                ]}
              />

              <h3 className="mt-6 font-semibold text-gray-900">
                Edit and optimise
              </h3>
              <LinkList items={editTools} />

              <h3 className="mt-6 font-semibold text-gray-900">
                Compress to a specific size
              </h3>
              <p className="mt-2 leading-7 text-gray-600">
                Many upload forms set a file-size limit. The compression tool
                can aim for a size you choose and keeps the highest quality that
                fits under it.
              </p>
              <LinkList
                items={targetSizes.map((t) => ({
                  href: `/${t.slug}`,
                  label: `Compress to ${t.label}`,
                }))}
              />

              <h3 className="mt-6 font-semibold text-gray-900">Inspect</h3>
              <LinkList
                items={utilityTools
                  .filter((t) => t.slug === "image-metadata-viewer")
                  .map((t) => ({ href: `/${t.slug}`, label: t.title }))}
              />
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                How your files are handled
              </h2>
              <p className="mt-4 leading-7 text-gray-600">
                Conversion, compression, resizing, cropping, rotating, HEIC and
                PDF conversion and metadata reading all run in your browser. The
                code of these tools does not send your images or PDFs to a
                server, so your files stay on your device.
              </p>
              <p className="mt-4 leading-7 text-gray-600">
                The website itself uses Google Analytics to understand how pages
                are used and may show ads through Google AdSense. Those services
                work with page visits and cookies, not with the files you open
                in a tool. Details are in the{" "}
                <Link href="/privacy" className="text-blue-600 underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <p className="mt-4 leading-7 text-gray-600">
                Most tools accept images up to 50 MB. Some tools also refuse
                extremely large dimensions, because a browser can run out of
                memory; the tool shows a message when that happens.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                How the numbers on this site are measured
              </h2>
              <p className="mt-4 leading-7 text-gray-600">
                When a page says that a conversion makes a file larger or
                smaller, the figure comes from our own test files: a landscape
                photo and a UI screenshot, plus the images used in the{" "}
                <Link
                  href="/guides/image-compression-test"
                  className="text-blue-600 underline"
                >
                  compression test
                </Link>
                . We encode them with the Pillow library&apos;s JPEG, WebP and
                PNG encoders at the quality shown in each table.
              </p>
              <p className="mt-4 leading-7 text-gray-600">
                Browsers use their own encoders, so the result you get can
                differ by a few percent, and PNG sizes can differ more. Your
                images will behave differently from our samples. Treat the
                tables as examples of what to expect, not as guarantees. The{" "}
                <Link
                  href="/guides/image-format-comparison"
                  className="text-blue-600 underline"
                >
                  format comparison
                </Link>{" "}
                and the{" "}
                <Link href="/guides" className="text-blue-600 underline">
                  other guides
                </Link>{" "}
                explain the reasoning in more detail.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Things the tools do to your image
              </h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-gray-600">
                <li>
                  Re-encoding in the browser removes EXIF metadata such as
                  camera model and GPS location.
                </li>
                <li>
                  JPG cannot be transparent, so transparent areas become white
                  when you convert to JPG.
                </li>
                <li>
                  JPG and WebP are lossy. A lower quality setting gives a smaller
                  file and more visible artefacts, and converting an already
                  compressed image adds another round of loss.
                </li>
                <li>
                  An animated WebP is converted as a single still image.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Contact and corrections
              </h2>
              <p className="mt-4 leading-7 text-gray-600">
                If a tool misbehaves, or a number or statement on this site
                looks wrong, please email{" "}
                <a
                  href="mailto:convertimagefreely@gmail.com"
                  className="text-blue-600 underline"
                >
                  convertimagefreely@gmail.com
                </a>{" "}
                with the page address and what you saw. The{" "}
                <Link href="/contact" className="text-blue-600 underline">
                  contact page
                </Link>{" "}
                lists what to include.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
