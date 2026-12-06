/**
 * Reference measurements for the converter pages.
 * Sample files: public/guides/image-format-comparison/ (landscape.* and ui-screenshot.*).
 * Encoded with Pillow's JPEG/WebP/PNG encoders at the quality shown (the tool's default is 92).
 * Browser encoders differ, especially for PNG. Regenerate; do not hand-edit.
 */
export const CONV = {
  photo: {
    dims: "1920×1280",
    jpg: 380899,
    png: 2388271,
    webp: 283622,
    jpg_to_png: 2401011,
    webp_to_png: 2754804,
    png_to_jpg: { 92: 649227, 80: 295714, 70: 209409 },
    jpg_to_webp: { 92: 423012, 80: 164936 },
    png_to_webp: { 92: 600278, 80: 196396 },
    webp_to_jpg: { 92: 578152, 80: 286113, 70: 206463 },
  },
  screenshot: {
    dims: "1920×1080",
    jpg: 96446,
    png: 16967,
    webp: 23772,
    jpg_to_png: 174335,
    webp_to_png: 128271,
    png_to_jpg: { 92: 114571, 80: 88056, 70: 77778 },
    jpg_to_webp: { 92: 35000, 80: 21584 },
    png_to_webp: { 92: 30472, 80: 20958 },
    webp_to_jpg: { 92: 114137, 80: 86746, 70: 76527 },
  },
} as const;
