import type { Metadata } from "next";
import HeicToJpg from "@/components/HeicToJpg";

const url = "https://www.convertimagefreely.com/heic-to-jpg";
export const metadata: Metadata = {
  title: "HEIC to JPG Converter - Free Online HEIC Converter",
  description: "Convert HEIC and HEIF photos to JPG online for free. Convert multiple images in your browser without uploading files.",
  alternates: { canonical: url },
  openGraph: { title: "HEIC to JPG Converter", description: "Convert HEIC photos to JPG directly in your browser.", url, type: "website" },
  robots: { index: true, follow: true },
};

export default function HeicToJpgPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "HEIC to JPG Converter",
    description: "Convert HEIC and HEIF photos to JPG in your browser.",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <main>
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="text-center">
            <div className="inline-flex rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-medium text-blue-700">Free · Browser-based · No upload</div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">HEIC to JPG Converter</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">Convert HEIC and HEIF photos to JPG format. Add multiple files, convert them together and download individual images or a ZIP archive.</p>
          </div>
          <div className="mt-10 rounded-3xl border border-blue-100 bg-white p-4 shadow-lg shadow-blue-100/50 md:p-6"><HeicToJpg /></div>
        </div>
      </section>
      <section className="mx-auto max-w-4xl space-y-8 px-6 py-16 text-gray-600">
        <div><h2 className="text-2xl font-bold text-gray-900">How to convert HEIC to JPG</h2><ol className="mt-4 list-decimal space-y-2 pl-6 leading-7"><li>Select one or more HEIC or HEIF photos.</li><li>Choose Convert to JPG and wait for processing to finish.</li><li>Download each JPG file or download all results as a ZIP.</li></ol></div>
        <div><h2 className="text-2xl font-bold text-gray-900">Why convert HEIC to JPG?</h2><p className="mt-3 leading-7">HEIC is commonly used by modern phones because it stores photos efficiently. JPG is supported by a wider range of websites, applications and devices, making it convenient when sharing or uploading photos.</p></div>
        <div><h2 className="text-2xl font-bold text-gray-900">Are my photos uploaded?</h2><p className="mt-3 leading-7">No. Conversion takes place in your browser. The selected image files are not sent to our server.</p></div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </main>
  );
}
