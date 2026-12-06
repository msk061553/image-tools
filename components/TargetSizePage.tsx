import Link from "next/link";
import { notFound } from "next/navigation";
import ImageCompressor from "@/components/ImageCompressor";
import {
  BASE_URL,
  getTargetSize,
  measurementRows,
  targetSizes,
} from "@/lib/tools/target-sizes";
import type { Measurement } from "@/lib/tools/target-measurements";

function kB(bytes: number) {
  return `${(bytes / 1000).toFixed(1)} kB`;
}

function Cell({ m }: { m: Measurement }) {
  const atMax = m.q === 92 && m.scale === 1;
  return (
    <td className="px-4 py-3 align-top">
      <div className="font-semibold text-gray-900">{kB(m.bytes)}</div>
      <div className="mt-1 text-xs text-gray-500">
        {atMax
          ? "fits at maximum quality"
          : `quality ${m.q}, ${m.scale < 1 ? `${m.w}×${m.h}` : "full size"}`}
      </div>
    </td>
  );
}

export default function TargetSizePage({ slug }: { slug: string }) {
  const preset = getTargetSize(slug);
  if (!preset) notFound();

  const rows = measurementRows(preset.kb);
  const others = targetSizes.filter((t) => t.slug !== slug);
  const url = `${BASE_URL}/${preset.slug}`;

  const appData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `Compress image to ${preset.label}`,
    description: preset.description,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    url,
    inLanguage: "en",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preset.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />

      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:pb-20 md:pt-20">
          <div className="text-center">
            <nav className="text-sm text-gray-500">
              <Link href="/compress-image" className="hover:text-blue-600">
                Compress image
              </Link>{" "}
              / {preset.label}
            </nav>

            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              Compress image to {preset.label}
            </h1>

            <div className="mx-auto mt-5 max-w-2xl space-y-4 text-left text-lg leading-8 text-gray-600">
              {preset.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-blue-100 bg-white p-4 shadow-lg shadow-blue-100/50 md:p-6">
            <ImageCompressor defaultTargetKb={preset.kb} />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-6 text-gray-500">
            Your image is processed in your browser and is not uploaded.
          </p>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            What to expect at {preset.label}
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            We ran the same search this tool uses on three test images from our{" "}
            <Link
              href="/guides/image-compression-test"
              className="text-blue-600 underline"
            >
              compression test
            </Link>
            : highest quality that fits under 98% of the limit, shrinking the
            dimensions in 15% steps only when quality alone cannot reach it.
          </p>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Test image</th>
                  <th className="px-4 py-3 font-medium">As JPG</th>
                  <th className="px-4 py-3 font-medium">As WebP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map((r) => (
                  <tr key={r.kind}>
                    <td className="px-4 py-3 align-top">
                      <div className="font-semibold text-gray-900">
                        {r.label}
                      </div>
                      <div className="mt-1 text-xs text-gray-500">
                        {r.dimensions}px, original PNG {kB(r.pngBytes)}
                      </div>
                    </td>
                    <Cell m={r.jpeg} />
                    <Cell m={r.webp} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm leading-6 text-gray-500">
            Reference run with Pillow&apos;s JPEG and WebP encoders. Browser
            encoders differ slightly, so your result can vary by a few percent.
            Sizes are in kB (1 kB = 1,000 bytes). Because some sites count 1 KB
            as 1,024 bytes, the tool aims for 98% of the limit so the file
            passes either way.
          </p>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-gray-50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Tips for getting under {preset.label}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {preset.tips.map((tip) => (
              <div
                key={tip.title}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {tip.title}
                </h3>
                <p className="mt-3 leading-7 text-gray-600">{tip.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-8">
            {preset.faq.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold text-gray-900">{f.q}</h3>
                <p className="mt-3 leading-7 text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Other target sizes
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/${o.slug}`}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
              >
                Compress to {o.label}
              </Link>
            ))}
            <Link
              href="/resize-image"
              className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
            >
              Resize image
            </Link>
            <Link
              href="/crop-image"
              className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
            >
              Crop image
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
