import Link from "next/link";
import type { Metadata } from "next";
import { imageTools, pdfTools } from "@/lib/tools/tools";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.convertimagefreely.com";

export const metadata: Metadata = {
  title: "Free Online Image & PDF Tools",
  description:
    "Free online image and PDF tools. Convert, compress, resize, crop, inspect image metadata, and turn PDF pages into JPG files directly in your browser.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Free Online Image & PDF Tools",
    description:
      "Convert, edit, and inspect images directly in your browser without uploading your files.",
    type: "website",
    url: BASE_URL,
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

type ToolItem = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  accent?: "blue" | "purple" | "green" | "orange" | "red";
  isNew?: boolean;
};

const editTools: ToolItem[] = [
  { slug: "compress-image", title: "Image Compressor", description: "Reduce image file size while keeping good visual quality.", icon: "↓", accent: "green" },
  { slug: "resize-image", title: "Image Resizer", description: "Change image dimensions by pixels or percentage.", icon: "↗", accent: "purple" },
  { slug: "crop-image", title: "Image Cropper", description: "Crop an image to focus on the area you need.", icon: "⌗", accent: "orange" },
  { slug: "rotate-image", title: "Rotate & Flip", description: "Rotate or flip images with a few simple clicks.", icon: "↻", accent: "blue" },
];

const analysisTools: ToolItem[] = [
  { slug: "image-metadata-viewer", title: "Image Metadata Viewer", description: "View image dimensions, camera details, EXIF data and more.", icon: "ⓘ", accent: "purple", isNew: true },
  { slug: "batch-converter", title: "Batch Converter", description: "Process multiple images at once and save time.", icon: "▦", accent: "blue" },
];

const converterExtras: ToolItem[] = [
  { slug: "heic-to-jpg", title: "HEIC to JPG", description: "Convert HEIC and HEIF photos into widely supported JPG files.", icon: "H", accent: "green", isNew: true },
];

const accentStyles = {
  blue: "border-blue-100 bg-blue-50 text-blue-600 group-hover:border-blue-300",
  purple: "border-purple-100 bg-purple-50 text-purple-600 group-hover:border-purple-300",
  green: "border-green-100 bg-green-50 text-green-600 group-hover:border-green-300",
  orange: "border-orange-100 bg-orange-50 text-orange-600 group-hover:border-orange-300",
  red: "border-red-100 bg-red-50 text-red-600 group-hover:border-red-300",
};

function ToolTile({ tool }: { tool: ToolItem }) {
  const accent = tool.accent ?? "blue";
  return (
    <Link
      href={`/${tool.slug}`}
      className="group relative flex min-h-36 items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
    >
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-xl font-semibold ${accentStyles[accent]}`}>
        {tool.icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 pr-10">
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-700">{tool.title}</h3>
          {tool.isNew && <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">NEW</span>}
        </div>
        <p className="mt-2 text-sm leading-6 text-gray-500">{tool.description}</p>
        <span className="mt-3 inline-block text-sm font-semibold text-blue-600">Use tool <span aria-hidden="true">→</span></span>
      </div>
      <span className="absolute right-5 top-5 text-lg text-blue-500 transition group-hover:translate-x-1" aria-hidden="true">→</span>
    </Link>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mb-8">
      <div className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">{eyebrow}</div>
      <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">{title}</h2>
        <p className="max-w-xl text-sm leading-6 text-gray-500">{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const converters: ToolItem[] = [
    ...imageTools.map((tool) => ({
      slug: tool.slug,
      title: tool.title,
      description: tool.description,
      icon: tool.outputFormat === "jpeg" ? "JPG" : tool.outputFormat.toUpperCase(),
      accent: "blue" as const,
    })),
    ...converterExtras,
  ];

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20 lg:gap-16">
          <div>
            <div className="inline-flex items-center rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
              100% Free · Browser-based · No Sign up
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Free image tools,<br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">right in your browser.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Convert, edit, compress and inspect your images with simple online tools. No installation, no sign up, and no complicated software.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/jpg-to-png" className="rounded-lg bg-blue-600 px-7 py-3 text-center font-medium text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md">Start with an image →</Link>
              <a href="#tools" className="rounded-lg border border-blue-200 bg-white px-7 py-3 text-center font-medium text-gray-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50">Explore all tools</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500">
              <span>✓ No account required</span><span>✓ No server upload</span><span>✓ Files stay on your device</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-blue-200/40 via-purple-100/30 to-blue-100/40 blur-2xl" />
            <div className="relative rounded-3xl border border-blue-100 bg-white p-5 shadow-xl">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-4"><div className="h-3 w-3 rounded-full bg-red-300" /><div className="h-3 w-3 rounded-full bg-yellow-300" /><div className="h-3 w-3 rounded-full bg-green-300" /><span className="ml-2 text-xs text-gray-400">ConvertImageFreely</span></div>
              <div className="mt-5 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/30 px-6 py-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl text-blue-600">↑</div>
                <h2 className="mt-5 text-lg font-semibold text-gray-900">Drop your image here</h2>
                <p className="mt-2 text-sm text-gray-500">or click to browse</p>
              </div>
              <div className="mt-5 grid grid-cols-4 gap-3">
                {["JPG", "PNG", "WEBP", "HEIC"].map((format) => <div key={format} className="rounded-xl border border-gray-100 bg-gray-50 p-3 text-center"><div className="text-lg font-semibold text-gray-700">{format}</div><div className="mt-1 text-xs text-gray-500">Format</div></div>)}
              </div>
              <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs text-blue-700"><span className="rounded-full bg-blue-50 px-3 py-1.5">Convert</span><span className="rounded-full bg-purple-50 px-3 py-1.5">Edit</span><span className="rounded-full bg-green-50 px-3 py-1.5">Optimize</span><span className="rounded-full bg-orange-50 px-3 py-1.5">Analyze</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Tool categories */}
      <section id="tools" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-16 md:py-20">
        <div className="mb-12 text-center">
          <div className="text-sm font-semibold uppercase tracking-wider text-blue-600">Explore our tools</div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">Find the right tool for your task</h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">Every tool is organized by what you want to do — convert, edit, optimize or inspect.</p>
        </div>

        <section aria-labelledby="converters-heading" className="mb-16">
          <SectionHeading eyebrow="01 · Convert" title="Image Converters" description="Convert images between popular formats, including modern HEIC photos from phones." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{converters.map((tool) => <ToolTile key={tool.slug} tool={tool} />)}</div>
        </section>

        <section aria-labelledby="editing-heading" className="mb-16">
          <SectionHeading eyebrow="02 · Edit & Optimize" title="Image Editing" description="Adjust image size, framing, orientation and file size in a few simple steps." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{editTools.map((tool) => <ToolTile key={tool.slug} tool={tool} />)}</div>
        </section>

        <section aria-labelledby="analysis-heading" className="mb-16">
          <SectionHeading eyebrow="03 · Analyze" title="Image Analysis & Utilities" description="Inspect image details or process multiple files in one workflow." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{analysisTools.map((tool) => <ToolTile key={tool.slug} tool={tool} />)}</div>
        </section>

        <section aria-labelledby="pdf-heading">
          <SectionHeading eyebrow="04 · PDF" title="PDF Tools" description="Convert PDF documents into image files directly in your browser." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pdfTools.map((tool) => <ToolTile key={tool.slug} tool={{ slug: tool.slug, title: tool.title, description: tool.description, icon: "PDF", accent: "red", isNew: true }} />)}
          </div>
        </section>
      </section>

      {/* Why us */}
      <section className="border-y border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-purple-50/60">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="mb-12 text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-purple-600">Why ConvertImageFreely?</div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">Simple tools without the hassle</h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-500">Everything you need to work with your images, without unnecessary software or complicated setup.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-600">⚡</div><h3 className="mt-5 text-lg font-semibold text-gray-900">100% Browser-based</h3><p className="mt-2 leading-7 text-gray-600">Image processing happens directly in your browser. There is nothing to install and no desktop software required.</p></div>
            <div className="rounded-2xl border border-purple-100 bg-white p-7 shadow-sm"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-600">✓</div><h3 className="mt-5 text-lg font-semibold text-gray-900">Free to use</h3><p className="mt-2 leading-7 text-gray-600">Use our image tools without creating an account, installing software, or paying for basic image processing.</p></div>
            <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-600">🔒</div><h3 className="mt-5 text-lg font-semibold text-gray-900">Private processing</h3><p className="mt-2 leading-7 text-gray-600">Your images are processed locally in your browser, so they do not need to be uploaded to a remote server.</p></div>
          </div>
          <div className="mt-8 rounded-3xl border border-blue-100 bg-white/80 px-7 py-8 md:px-10">
            <h3 className="text-xl font-bold text-gray-900">Your images stay on your device.</h3>
            <p className="mt-2 max-w-3xl leading-7 text-gray-600">ConvertImageFreely processes images directly in your browser. Your files do not need to be uploaded to our server, giving you a simple and private way to work with your images.</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-blue-700"><span>Private</span><span>Secure</span><span>Browser-based</span></div>
          </div>
        </div>
      </section>

      {/* What is different */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="mb-12 text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-purple-600">What you will find here</div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">Tools backed by real numbers</h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-500">Besides the usual converters, we focus on the questions people actually get stuck on: file-size limits, what a conversion really does to a file, and what a platform asks for.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Compress to an exact file size</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">Upload forms usually state a limit in KB or MB. Pick a target and the tool keeps the highest quality that fits under it, then shows the quality and dimensions it ended up with.</p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium">
                <Link href="/compress-image-to-50kb" className="rounded-full border border-gray-200 px-3 py-1 text-blue-700 hover:border-blue-300">50 KB</Link>
                <Link href="/compress-image-to-100kb" className="rounded-full border border-gray-200 px-3 py-1 text-blue-700 hover:border-blue-300">100 KB</Link>
                <Link href="/compress-image-to-200kb" className="rounded-full border border-gray-200 px-3 py-1 text-blue-700 hover:border-blue-300">200 KB</Link>
                <Link href="/compress-image-to-500kb" className="rounded-full border border-gray-200 px-3 py-1 text-blue-700 hover:border-blue-300">500 KB</Link>
                <Link href="/compress-image-to-1mb" className="rounded-full border border-gray-200 px-3 py-1 text-blue-700 hover:border-blue-300">1 MB</Link>
                <Link href="/compress-image-to-2mb" className="rounded-full border border-gray-200 px-3 py-1 text-blue-700 hover:border-blue-300">2 MB</Link>
              </div>
            </div>
            <div className="rounded-2xl border border-purple-100 bg-white p-7 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Measured, not guessed</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">When a page says one format is smaller than another, the figure comes from our own test files, with the method explained. For example, a small PNG screenshot can get several times larger as a JPG.</p>
              <div className="mt-4 flex flex-col gap-2 text-sm font-semibold text-purple-700">
                <Link href="/guides/image-format-comparison" className="hover:underline">JPG vs PNG vs WebP →</Link>
                <Link href="/guides/image-compression-test" className="hover:underline">Image compression test →</Link>
                <Link href="/about" className="hover:underline">How we measure →</Link>
              </div>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Official size specs</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">Image requirements read from the platform&apos;s own help pages, with a link to the source and the date we checked them.</p>
              <div className="mt-4 flex flex-col gap-2 text-sm font-semibold text-blue-700">
                <Link href="/youtube-thumbnail-size" className="hover:underline">YouTube thumbnail size →</Link>
                <Link href="/youtube-banner-size" className="hover:underline">YouTube banner size →</Link>
                <Link href="/favicon-size" className="hover:underline">Favicon size →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="mb-9 text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-purple-600">Image Guides</div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">Learn more about images</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-500">Practical guides, comparisons, and real-world image tests.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Link href="/guides/image-format-comparison" className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">
              <div className="grid h-full sm:grid-cols-[145px_1fr]"><div className="h-44 overflow-hidden bg-gray-100 sm:h-full"><img src="/guides/image-format-comparison/landscape.jpg" alt="Landscape image used for JPG, PNG and WebP comparison" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" /></div><div className="flex flex-col justify-center p-6"><div className="text-xs font-semibold uppercase tracking-wide text-blue-600">Image Format Guide</div><h3 className="mt-2 text-xl font-bold text-gray-900">JPG vs PNG vs WebP</h3><p className="mt-2 text-sm leading-6 text-gray-600">Compare image formats using the same test images and measured file sizes to see how JPG, PNG, and WebP differ.</p><span className="mt-4 text-sm font-semibold text-blue-600">Read the guide →</span></div></div>
            </Link>
            <Link href="/guides/image-compression-test" className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md">
              <div className="grid h-full sm:grid-cols-[145px_1fr]"><div className="h-44 overflow-hidden bg-gray-100 sm:h-full"><img src="/guides/image-compression-test/landscape-jpg-q80.jpg" alt="Image used for JPEG and WebP compression test" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" /></div><div className="flex flex-col justify-center p-6"><div className="text-xs font-semibold uppercase tracking-wide text-purple-600">Compression Test</div><h3 className="mt-2 text-xl font-bold text-gray-900">Image Compression Test</h3><p className="mt-2 text-sm leading-6 text-gray-600">See how JPG and WebP file sizes change at quality levels 90, 80, and 70 using three different test images.</p><span className="mt-4 text-sm font-semibold text-purple-600">Read the test →</span></div></div>
            </Link>
          </div>
          <div className="mt-8 text-center"><Link href="/guides" className="text-sm font-semibold text-gray-600 transition hover:text-blue-600">View all guides →</Link></div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="text-sm font-semibold uppercase tracking-wider text-blue-100">Get started</div>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">What do you want to do with your image?</h2>
          <p className="mx-auto mt-4 max-w-xl text-blue-100">Choose a tool and get started. Everything works directly in your browser.</p>
          <a href="#tools" className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-medium text-blue-700 shadow-sm transition hover:bg-blue-50 hover:shadow-md">Explore all tools →</a>
        </div>
      </section>
    </main>
  );
}
