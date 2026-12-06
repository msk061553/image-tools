import Link from "next/link";
import { notFound } from "next/navigation";
import { BASE_URL, getSpecPage, specPages } from "@/lib/tools/spec-pages";

export default function SpecPageView({ slug }: { slug: string }) {
  const page = getSpecPage(slug);
  if (!page) notFound();

  const others = specPages.filter((p) => p.slug !== slug);
  const url = `${BASE_URL}/${page.slug}`;

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.description,
    url,
    inLanguage: "en",
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />

      <section className="border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <nav className="text-sm text-gray-500">
            <Link href="/guides" className="hover:text-blue-600">
              Guides
            </Link>{" "}
            / {page.h1}
          </nav>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            {page.h1}
          </h1>
          <div className="mt-6 space-y-4 text-lg leading-8 text-gray-600">
            {page.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Last verified: {page.verifiedAt}. Source:{" "}
            {page.officialSources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ", "}
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  {s.name}
                </a>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            The specs
          </h2>
          <div className="mt-8 space-y-8">
            {page.specGroups.map((g) => (
              <div key={g.heading}>
                <h3 className="text-lg font-semibold text-gray-900">
                  {g.heading}
                </h3>
                <div className="mt-3 overflow-x-auto rounded-2xl border border-gray-200">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <tbody className="divide-y divide-gray-100">
                      {g.rows.map((r) => (
                        <tr key={r.label}>
                          <th className="w-2/5 bg-gray-50 px-4 py-3 font-medium text-gray-600">
                            {r.label}
                          </th>
                          <td className="px-4 py-3 text-gray-900">{r.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-gray-500">
            These figures were read from the official page(s) linked above on{" "}
            {page.verifiedAt}. Platforms change their rules without notice, so
            confirm important numbers at the source.
          </p>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-gray-50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Things to know
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {page.gotchas.map((g) => (
              <div
                key={g.title}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {g.title}
                </h3>
                <p className="mt-3 leading-7 text-gray-600">{g.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Get your image to these specs
          </h2>
          <ul className="mt-8 space-y-4">
            {page.toolLinks.map((t) => (
              <li key={t.href} className="leading-7 text-gray-600">
                <Link
                  href={t.href}
                  className="font-semibold text-blue-600 underline"
                >
                  {t.label}
                </Link>
                : {t.why}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-gray-500">
            All of these run in your browser; your image is not uploaded.
          </p>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-gray-50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-8">
            {page.faq.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold text-gray-900">{f.q}</h3>
                <p className="mt-3 leading-7 text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-12">
          <h2 className="text-xl font-bold text-gray-900">More size guides</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/${o.slug}`}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
              >
                {o.h1}
              </Link>
            ))}
            <Link
              href="/compress-image"
              className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
            >
              Compress to a file size
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
