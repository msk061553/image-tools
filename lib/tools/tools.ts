export type ImageTool = {
  slug: string;
  title: string;
  description: string;
  inputFormat: "JPG" | "PNG" | "WebP";
  outputFormat: "png" | "jpeg" | "webp";
  whyConvert: string;
};

export const imageTools: ImageTool[] = [
  {
    slug: "jpg-to-png",
    title: "JPG to PNG",
    description: "Convert JPG images to PNG format.",
    inputFormat: "JPG",
    outputFormat: "png",
    whyConvert: "Converting JPG to PNG is useful when you need lossless image quality, repeated editing, or better support for graphics and images with sharp edges.",
  },
  {
    slug: "png-to-jpg",
    title: "PNG to JPG",
    description: "Convert PNG images to JPG format.",
    inputFormat: "PNG",
    outputFormat: "jpeg",
    whyConvert: "Converting PNG to JPG can significantly reduce file size, making images easier to share, store, and use on websites where transparency is not required.",
  },
  {
    slug: "jpg-to-webp",
    title: "JPG to WebP",
    description: "Convert JPG images to WebP format.",
    inputFormat: "JPG",
    outputFormat: "webp",
    whyConvert: "Converting JPG to WebP can reduce image file size while maintaining good visual quality, which can be useful for faster-loading websites and web applications.",
  },
  {
    slug: "png-to-webp",
    title: "PNG to WebP",
    description: "Convert PNG images to WebP format.",
    inputFormat: "PNG",
    outputFormat: "webp",
    whyConvert: "Converting PNG to WebP can produce a smaller file for web use while preserving strong image quality, making it useful for improving page loading performance.",
  },
  {
    slug: "webp-to-jpg",
    title: "WebP to JPG",
    description: "Convert WebP images to JPG format.",
    inputFormat: "WebP",
    outputFormat: "jpeg",
    whyConvert: "Converting WebP to JPG can improve compatibility with applications, devices, and services that do not fully support the WebP format.",
  },
  {
    slug: "webp-to-png",
    title: "WebP to PNG",
    description: "Convert WebP images to PNG format.",
    inputFormat: "WebP",
    outputFormat: "png",
    whyConvert: "Converting WebP to PNG is useful when you need a widely supported lossless format for editing, archiving, graphics, or workflows that require PNG files.",
  },
];

/** PDF utilities use a dedicated processing component. */
export type PdfTool = { slug: string; title: string; description: string };
export const pdfTools: PdfTool[] = [
  { slug: "pdf-to-jpg", title: "PDF to JPG", description: "Convert each page of a PDF into a JPG image." },
];

export type UtilityTool = { slug: string; title: string; description: string };
export const utilityTools: UtilityTool[] = [
  { slug: "heic-to-jpg", title: "HEIC to JPG", description: "Convert HEIC and HEIF photos to JPG directly in your browser." },
  { slug: "image-metadata-viewer", title: "Image Metadata Viewer", description: "View EXIF camera, date, settings and GPS metadata in your browser." },
];
