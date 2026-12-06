/**
 * compress-to-target.ts
 * Browser-only. Compresses an image so the output is as close as possible to
 * (and not above) a target file size, keeping the highest quality that fits.
 * Nothing is uploaded: everything runs on a <canvas> in the visitor's browser.
 *
 * Strategy:
 *   1. Try max quality at full size. If it already fits, done.
 *   2. Try min quality. If it still doesn't fit, shrink dimensions and repeat.
 *   3. Otherwise binary-search quality between min and max.
 */

export type TargetFormat = "image/jpeg" | "image/webp";

export interface CompressOptions {
  targetBytes: number;
  format?: TargetFormat; // default: image/jpeg
  minQuality?: number; // default 0.35
  maxQuality?: number; // default 0.92
  minScale?: number; // smallest allowed dimension scale, default 0.35
  iterations?: number; // binary-search steps, default 7
}

export interface CompressResult {
  blob: Blob;
  bytes: number;
  width: number;
  height: number;
  quality: number;
  scale: number;
  format: TargetFormat;
  reachedTarget: boolean;
}

async function decode(file: Blob): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return await createImageBitmap(file); // older browsers
  }
}

function draw(bitmap: ImageBitmap, scale: number, opaque: boolean) {
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");
  if (opaque) {
    ctx.fillStyle = "#ffffff"; // JPEG has no alpha: avoid black backgrounds
    ctx.fillRect(0, 0, w, h);
  }
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, w, h);
  return canvas;
}

function encode(canvas: HTMLCanvasElement, type: TargetFormat, q: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, q));
}

export async function compressToTarget(
  file: Blob,
  opts: CompressOptions
): Promise<CompressResult> {
  const {
    targetBytes,
    minQuality = 0.35,
    maxQuality = 0.92,
    minScale = 0.35,
    iterations = 7,
  } = opts;
  let format: TargetFormat = opts.format ?? "image/jpeg";
  const bitmap = await decode(file);

  let smallest: CompressResult | null = null;
  const track = (blob: Blob, canvas: HTMLCanvasElement, q: number, s: number) => {
    if (!smallest || blob.size < smallest.bytes) {
      smallest = {
        blob, bytes: blob.size, width: canvas.width, height: canvas.height,
        quality: q, scale: s, format, reachedTarget: blob.size <= targetBytes,
      };
    }
  };

  for (let scale = 1; scale >= minScale; scale *= 0.85) {
    let canvas = draw(bitmap, scale, format === "image/jpeg");

    // 1) best quality
    let top = await encode(canvas, format, maxQuality);
    if (top && top.type !== format) {
      // Browser (e.g. Safari) can't encode WebP: silently fall back to JPEG.
      format = "image/jpeg";
      canvas = draw(bitmap, scale, true);
      top = await encode(canvas, format, maxQuality);
    }
    if (!top) throw new Error("Encoding failed");
    track(top, canvas, maxQuality, scale);
    if (top.size <= targetBytes) {
      return {
        blob: top, bytes: top.size, width: canvas.width, height: canvas.height,
        quality: maxQuality, scale, format, reachedTarget: true,
      };
    }

    // 2) worst quality at this scale
    const bottom = await encode(canvas, format, minQuality);
    if (!bottom) throw new Error("Encoding failed");
    track(bottom, canvas, minQuality, scale);
    if (bottom.size > targetBytes) continue; // still too big: shrink dimensions

    // 3) binary search between min (fits) and max (too big)
    let lo = minQuality, hi = maxQuality;
    let best: { blob: Blob; q: number } = { blob: bottom, q: minQuality };
    for (let i = 0; i < iterations; i++) {
      const mid = (lo + hi) / 2;
      const b = await encode(canvas, format, mid);
      if (!b) break;
      if (b.size <= targetBytes) { best = { blob: b, q: mid }; lo = mid; } else { hi = mid; }
    }
    return {
      blob: best.blob, bytes: best.blob.size, width: canvas.width, height: canvas.height,
      quality: best.q, scale, format, reachedTarget: true,
    };
  }

  // Could not reach the target even at minScale: return the smallest we found.
  return smallest as unknown as CompressResult;
}
