import type { Metadata } from "next";
import ImageMetadataViewer from "@/components/ImageMetadataViewer";

const url = "https://www.convertimagefreely.com/image-metadata-viewer";
export const metadata: Metadata = {
  title: "Image Metadata Viewer - View EXIF Data Online Free",
  description: "View image EXIF metadata online. Check camera model, date, exposure settings and GPS coordinates privately in your browser.",
  alternates: { canonical: url },
  openGraph: { title: "Image Metadata Viewer", description: "Inspect EXIF and photo metadata in your browser.", url, type: "website" },
  robots: { index: true, follow: true },
};

export default function ImageMetadataViewerPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Image Metadata Viewer",
    description: "View EXIF information including camera details, photo settings and GPS metadata.",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <main>
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="text-center">
            <div className="inline-flex rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-medium text-blue-700">Free · Private · Browser-based</div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">Image Metadata Viewer</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">View EXIF details from your photos, including camera model, date taken, exposure settings and GPS coordinates.</p>
          </div>
          <div className="mt-10 rounded-3xl border border-blue-100 bg-white p-4 shadow-lg shadow-blue-100/50 md:p-6"><ImageMetadataViewer /></div>
        </div>
      </section>
      <section className="mx-auto max-w-4xl space-y-8 px-6 py-16 text-gray-600">
        <div><h2 className="text-2xl font-bold text-gray-900">What is image metadata?</h2><p className="mt-3 leading-7">Image metadata is information stored alongside an image. EXIF data can include the camera make and model, date and time, shutter speed, aperture, ISO, lens details and sometimes GPS coordinates.</p></div>
        <div><h2 className="text-2xl font-bold text-gray-900">Does every image contain EXIF data?</h2><p className="mt-3 leading-7">No. Some services remove metadata when images are uploaded or shared. Screenshots and edited images may also contain little or no EXIF information.</p></div>
        <div><h2 className="text-2xl font-bold text-gray-900">Privacy reminder</h2><p className="mt-3 leading-7">GPS metadata can disclose where a photo was taken. Check location information before publishing or sharing original photos.</p></div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </main>
  );
}
