import Link from "next/link";
import { getConverterContent } from "@/lib/tools/converter-content";

export default function ConverterDetails({ slug }: { slug: string }) {
  const c = getConverterContent(slug);
  if (!c) return null;

  return (
    <>
      <section className="border-t border-blue-100 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            What happens when you convert {c.from} to {c.to}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {c.facts.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {f.title}
                </h3>
                <p className="mt-3 leading-7 text-gray-600">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-blue-100 bg-gray-50">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Measured on our sample files
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Sample</th>
                  <th className="px-4 py-3 font-medium">Source</th>
                  <th className="px-4 py-3 font-medium">Result</th>
                  <th className="px-4 py-3 font-medium">Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {c.rows.map((r) => (
                  <tr key={r.label}>
                    <td className="px-4 py-3 text-gray-900">{r.label}</td>
                    <td className="px-4 py-3 text-gray-600">{r.from}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">
                      {r.to}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{r.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-gray-500">
            One photo and one UI screenshot from our{" "}
            <Link
              href="/guides/image-format-comparison"
              className="text-blue-600 underline"
            >
              image format guide
            </Link>
            , encoded with Pillow at the quality shown (this tool&apos;s
            default is 92 for JPG output and 80 for WebP output). Browser encoders differ, PNG sizes especially, and
            your own images will behave differently, so treat these as
            examples, not promises.
          </p>
        </div>
      </section>

      <section className="border-t border-blue-100 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Convert {c.from} to {c.to} when
              </h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-gray-600">
                {c.useWhen.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Skip it when</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-gray-600">
                {c.skipWhen.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-blue-100 bg-gray-50">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Common problems
          </h2>
          <div className="mt-8 space-y-6">
            {c.problems.map((p) => (
              <div key={p.problem}>
                <h3 className="text-lg font-semibold text-gray-900">
                  {p.problem}
                </h3>
                <p className="mt-2 leading-7 text-gray-600">{p.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-blue-100 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            More questions about {c.from} to {c.to}
          </h2>
          <div className="mt-8 space-y-8">
            {c.faq.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold text-gray-900">{f.q}</h3>
                <p className="mt-3 leading-7 text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
