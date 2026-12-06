import type { Metadata } from "next";
import {
  MEASUREMENTS,
  type ImageKind,
  type Measurement,
} from "@/lib/tools/target-measurements";

export const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.convertimagefreely.com";

export type TargetSize = {
  slug: string;
  kb: number;
  label: string; // "100 KB"
  title: string;
  description: string;
  intro: string[];
  tips: { title: string; body: string }[];
  faq: { q: string; a: string }[];
};

/**
 * All copy below is written per page and tied to the reference measurements in
 * target-measurements.ts. If you regenerate the measurements, re-read the
 * numbers quoted in the text.
 */
export const targetSizes: TargetSize[] = [
  {
    slug: "compress-image-to-50kb",
    kb: 50,
    label: "50 KB",
    title: "Compress Image to 50KB Online - Free, No Upload",
    description:
      "Compress a JPG or WebP to under 50 KB in your browser. See what quality and dimensions to expect before you start. Nothing is uploaded.",
    intro: [
      "A 50 KB limit is the tightest of the common upload caps, and it is small enough that lowering quality alone usually cannot get a full-size photo there. On our 1920×1280 test photo, JPG needed both a lower quality (41) and a smaller canvas (1387×925) to land at 48.7 kB, while WebP stayed at full size at quality 51.",
      "Choose a target below, drop in your image, and the tool searches for the highest quality that still fits. You see the result size, quality and final dimensions before you download.",
    ],
    tips: [
      {
        title: "Crop before you compress",
        body: "Every pixel you remove is a pixel the encoder does not have to store. Cropping away empty margins or background usually saves more than lowering quality, and it keeps the important part sharper.",
      },
      {
        title: "Use WebP only if the form accepts it",
        body: "WebP kept our test photo at full size under 50 kB, but many upload forms still list only JPG and PNG. If WebP is accepted, pick it; otherwise stay with JPG and accept the smaller dimensions.",
      },
      {
        title: "Do not turn a small PNG into a JPG",
        body: "Our 17 kB PNG screenshot became 114.6 kB as a JPG at maximum quality. PNGs of flat graphics, text and screenshots are often already under 50 KB, so check the original size first.",
      },
      {
        title: "Check small text at 100% zoom",
        body: "At qualities in the 40s, JPG shows blockiness around text and sharp edges. For photos of documents, IDs or signatures, inspect the preview at full size before you submit.",
      },
    ],
    faq: [
      {
        q: "Why did my image's dimensions change?",
        a: "Quality has a floor of 35 in this tool. If the image is still too big at that quality, the tool shrinks it in 15% steps until it fits. The result card shows the final dimensions.",
      },
      {
        q: "Can I get a readable document photo under 50 KB?",
        a: "Often yes for a single page, but it depends on the content. Keep enough pixels for the smallest letters and use the preview to check them before you submit.",
      },
      {
        q: "Will it ever exceed 50 KB?",
        a: "The tool aims for 98% of the limit. If an image cannot be brought under the limit without dropping below 35% of its original size, it shows a warning and gives you the smallest version it could make.",
      },
    ],
  },
  {
    slug: "compress-image-to-100kb",
    kb: 100,
    label: "100 KB",
    title: "Compress Image to 100KB Online - Free, No Upload",
    description:
      "Reduce a JPG or WebP to under 100 KB in your browser. See the quality you can expect for photos and screenshots. No upload, no signup.",
    intro: [
      "100 KB is a common cap for application forms and profile pictures, and it fits web-sized images comfortably. Our 1920×1280 test photo reaches 97.2 kB as a JPG at quality 41 with no resizing at all, and 88.8 kB as WebP at quality 70. Quality numbers are not comparable between the two formats, but WebP also fits at full size here.",
      "Pick 100 KB below (or type your own number), add your image and compare the result with the original before downloading.",
    ],
    tips: [
      {
        title: "Photos usually need no resizing at 100 KB",
        body: "On our test photo only the quality dropped; the pixel dimensions stayed at 1920×1280. If the form also demands pixel dimensions, resize first with the Resize tool, then compress.",
      },
      {
        title: "Skip JPG for small PNGs",
        body: "Our 1920×1080 UI screenshot is 17 kB as a PNG but 114.6 kB as a JPG at maximum quality, and it still needed quality 85 to get under 100 kB. If your PNG is already below the limit, leave it as it is.",
      },
      {
        title: "Flat graphics suit WebP",
        body: "WebP held our two flat-colour test images (a screenshot and a graphic) at 30.5 kB and 19.3 kB at maximum quality. Use it when the destination allows it.",
      },
      {
        title: "Mind the file type the form accepts",
        body: "A smaller file is no use if the form rejects the format. Check whether it asks for JPG, JPEG or PNG before choosing the output.",
      },
    ],
    faq: [
      {
        q: "What quality will I get at 100 KB?",
        a: "For our test photo, about 41 as a JPG. Real photos vary: images with fine texture or noise need a lower quality than smooth ones, and the result card shows what your image needed.",
      },
      {
        q: "Why does the tool say my file is already small enough?",
        a: "If the original is already under about 98 KB, re-encoding would only lose quality, and for some images (see the PNG example above) it would even make the file bigger. The tool tells you instead.",
      },
      {
        q: "Does compressing remove location data?",
        a: "Yes. Re-encoding through the browser drops EXIF metadata such as camera model and GPS position.",
      },
    ],
  },
  {
    slug: "compress-image-to-200kb",
    kb: 200,
    label: "200 KB",
    title: "Compress Image to 200KB Online - Free, No Upload",
    description:
      "Compress JPG or WebP images to under 200 KB in your browser and see exactly what quality you keep. Private, free, no signup.",
    intro: [
      "At 200 KB there is room for a full-size web photo at a middling quality: our 1920×1280 test photo fits at JPG quality 68 (195.7 kB) or WebP quality 79 (182.6 kB). It is also the size where small PNGs and screenshots stop being a problem, since both flat-colour test images fit under the limit at maximum quality.",
      "Set the target, add your image, and the tool finds the highest quality that stays under it.",
    ],
    tips: [
      {
        title: "Most of the saving comes early",
        body: "On our test photo, going from a 500 kB limit to 200 kB cost about 20 quality points (88 to 68), and going from 200 kB to 100 kB cost about 27 more (68 to 41). The lower the limit, the faster quality falls.",
      },
      {
        title: "PNG photos shrink the most",
        body: "Our PNG photo is 2.39 MB; as a JPG at 200 kB limit it is 195.7 kB, about twelve times smaller. If your \"photo\" is a PNG, converting it is the biggest single win.",
      },
      {
        title: "Do not compress twice",
        body: "Re-saving an already compressed JPG compounds the artefacts. Compress from the original file whenever you still have it.",
      },
      {
        title: "File size is not print quality",
        body: "A 200 KB JPG of 1920×1280 pixels will look soft at large print sizes. Keep the original for printing and use the compressed copy for forms and web.",
      },
    ],
    faq: [
      {
        q: "Why isn't the result exactly 200 KB?",
        a: "The tool aims for 98% of the limit and refines quality in a handful of steps, so results land close to but under the cap. Our test photo came out at 195.7 kB.",
      },
      {
        q: "Can I do many images at once?",
        a: "Target-size compression handles one image at a time for now. The Batch Converter handles format conversion for several files.",
      },
      {
        q: "Is JPG or WebP better at 200 KB?",
        a: "WebP fit our test photo at a higher quality number (79 versus 68), but the numbers are on different scales. Choose by what the destination accepts.",
      },
    ],
  },
  {
    slug: "compress-image-to-500kb",
    kb: 500,
    label: "500 KB",
    title: "Compress Image to 500KB Online - Free, No Upload",
    description:
      "Reduce JPG or WebP photos to under 500 KB in your browser while keeping quality close to the top of the scale. Free and private.",
    intro: [
      "A 500 KB limit leaves plenty of room for web-quality photos. Our 1920×1280 test photo fits as a JPG at quality 88 (472.1 kB) or as WebP at quality 89 (464.9 kB), close to the top of the quality scale. At this size the two formats come out almost the same on our test photo, so choose by what the destination accepts rather than by file size.",
    ],
    tips: [
      {
        title: "Phone photos need resizing, not only quality",
        body: "Our test photo is 2.5 megapixels. A typical phone photo has several times as many pixels, so the tool will lower quality a lot to reach 500 KB before it shrinks the dimensions. If the result looks soft, resize to the dimensions you really need first, then compress.",
      },
      {
        title: "Transparency",
        body: "JPG output turns transparent areas white. WebP output keeps transparency in browsers that can encode WebP. If you need a transparent image under 500 KB, pick WebP.",
      },
      {
        title: "Large PNG photos",
        body: "Our 2.39 MB PNG photo comes down to 472.1 kB as a JPG at this limit. Photos saved as PNG are usually the easiest to shrink.",
      },
    ],
    faq: [
      {
        q: "Will my image look sharper at 500 KB than at 200 KB?",
        a: "On our test photo, yes: the quality needed rises from 68 to 88. For simple images the difference may be invisible because they fit at maximum quality either way.",
      },
      {
        q: "What happens if my image cannot reach 500 KB?",
        a: "The tool shrinks the dimensions in 15% steps, down to 35% of the original. If it still does not fit, it shows a warning and gives you the smallest version it could make.",
      },
      {
        q: "JPG or WebP at 500 KB?",
        a: "Almost identical size on our test photo (472.1 versus 464.9 kB). Pick the format the destination accepts.",
      },
    ],
  },
  {
    slug: "compress-image-to-1mb",
    kb: 1000,
    label: "1 MB",
    title: "Compress Image to 1MB Online - Free, No Upload",
    description:
      "Get a photo under 1 MB in your browser. See when compression is not needed and what to do with large phone photos. Free, no upload.",
    intro: [
      "A 1 MB limit is rarely a problem for web-sized images: our 1920×1280 test photo is only 649 kB as a JPG at maximum quality (600 kB as WebP), so it needs no compression at all. The limit starts to matter for photos straight from a phone or camera, which have far more pixels.",
      "As a rough rule, our test photo uses about 0.26 bytes per pixel at quality 92 (649,227 bytes over 2,457,600 pixels). A 12-megapixel photo with similar detail would land near 3 MB at the same quality. That is an estimate: file size depends heavily on how much detail and noise a photo has.",
    ],
    tips: [
      {
        title: "Resize when the image will be shown small",
        body: "If the picture will be displayed 1200 pixels wide, shipping 4000 pixels wastes bytes nobody sees. Resize first, then compress, and you keep more quality at 1 MB.",
      },
      {
        title: "Screenshots usually already fit",
        body: "Our 1920×1080 screenshot is 17 kB as a PNG. Screenshots, logos and diagrams are far below 1 MB in PNG form, so leave them alone.",
      },
      {
        title: "Compress from the original",
        body: "If you already shrank the photo once, go back to the original file; every extra JPG save adds artefacts.",
      },
    ],
    faq: [
      {
        q: "My photo is 4 MB. What quality will I get at 1 MB?",
        a: "It depends on the photo. Run it and read the quality value on the result card; if it is much lower than you want, resize the image first.",
      },
      {
        q: "Why does the tool say my file is already small enough?",
        a: "Because it is already under about 980 KB. Re-encoding would only lose quality.",
      },
      {
        q: "Should I pick WebP for 1 MB?",
        a: "Only if the destination accepts it. WebP was about 8% smaller than JPG on our test photo at maximum quality, which rarely changes whether a file passes a 1 MB limit.",
      },
    ],
  },
  {
    slug: "compress-image-to-2mb",
    kb: 2000,
    label: "2 MB",
    title: "Compress Image to 2MB Online - Free, No Upload",
    description:
      "Shrink large phone and camera photos to under 2 MB in your browser with only a modest quality loss. Free, private, no signup.",
    intro: [
      "A 2 MB limit is generous for web-sized pictures but a common stumbling block for photos from modern phones and cameras. Our 1920×1280 test photo is only 649 kB as a JPG at maximum quality, so it passes untouched. A full-resolution 12-megapixel photo at the same level of detail would be roughly 3 MB, which is where this tool is useful.",
    ],
    tips: [
      {
        title: "Expect a modest quality drop",
        body: "On our test photo, dropping from quality 92 to 88 cut the file by about 27% (649 to 472 kB). Getting a roughly 3 MB photo down to 2 MB should therefore need only a modest quality reduction, not resizing.",
      },
      {
        title: "Convert HEIC first",
        body: "Photos from iPhones are often HEIC, which many browsers cannot open. Convert them with the HEIC to JPG tool, then compress.",
      },
      {
        title: "Files already under the limit are left alone",
        body: "If your image is already under 2 MB, the tool tells you instead of re-encoding it and losing quality for nothing.",
      },
    ],
    faq: [
      {
        q: "Is my 8 MB photo uploaded anywhere?",
        a: "No. The work is done by your browser on your own device, and the file is never sent to a server.",
      },
      {
        q: "Why is the result a different resolution?",
        a: "The tool lowers quality first and only shrinks the dimensions if the file still does not fit. If the result card shows a scale below 100%, quality alone was not enough.",
      },
      {
        q: "What is the largest file I can use?",
        a: "Images up to 50 MB are supported.",
      },
    ],
  },
];

export function getTargetSize(slug: string): TargetSize | undefined {
  return targetSizes.find((t) => t.slug === slug);
}

export function targetSizeMetadata(slug: string): Metadata {
  const t = getTargetSize(slug);
  if (!t) return {};
  const url = `${BASE_URL}/${t.slug}`;
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: url },
    openGraph: { title: t.title, description: t.description, type: "website", url },
    robots: { index: true, follow: true },
  };
}

export type MeasurementRow = {
  kind: ImageKind;
  label: string;
  dimensions: string;
  pngBytes: number;
  jpeg: Measurement;
  webp: Measurement;
};

export function measurementRows(kb: number): MeasurementRow[] {
  return (Object.keys(MEASUREMENTS) as ImageKind[]).map((kind) => {
    const d = MEASUREMENTS[kind];
    return {
      kind,
      label: d.label,
      dimensions: `${d.width}×${d.height}`,
      pngBytes: d.pngBytes,
      jpeg: d.results[kb].jpeg,
      webp: d.results[kb].webp,
    };
  });
}
