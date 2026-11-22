"use client";

import { ChangeEvent, useState } from "react";
import exifr from "exifr";

type MetaRow = { label: string; value: string };
const MAX_FILE_SIZE = 50 * 1024 * 1024;

function formatValue(value: unknown): string {
  if (value instanceof Date) return value.toLocaleString();
  if (Array.isArray(value)) return value.map((v) => String(v)).join(", ");
  if (typeof value === "number") return Number.isInteger(value) ? String(value) : value.toFixed(4);
  if (typeof value === "object" && value !== null) return JSON.stringify(value);
  return String(value);
}

export default function ImageMetadataViewer() {
  const [file, setFile] = useState<File | null>(null);
  const [rows, setRows] = useState<MetaRow[]>([]);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function clear() {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null); setRows([]); setPreview(""); setError("");
  }

  async function inspect(selected: File) {
    setError(""); setRows([]);
    if (!selected.type.startsWith("image/") && !/\.(jpe?g|tiff?|heic|heif)$/i.test(selected.name)) {
      setError("Please select an image file.");
      return;
    }
    if (selected.size > MAX_FILE_SIZE) {
      setError("Please choose an image smaller than 50 MB.");
      return;
    }
    setLoading(true);
    try {
      const metadata = await exifr.parse(selected, { tiff: true, exif: true, gps: true, iptc: true, xmp: true, translateKeys: true, translateValues: true });
      if (!metadata || Object.keys(metadata).length === 0) {
        setError("No readable EXIF metadata was found in this image.");
      } else {
        const preferred = [
          "Make", "Model", "LensModel", "DateTimeOriginal", "CreateDate",
          "ExposureTime", "FNumber", "ISO", "FocalLength", "FocalLengthIn35mmFormat",
          "Flash", "WhiteBalance", "Orientation", "ImageWidth", "ImageHeight",
          "Software", "Artist", "Copyright", "latitude", "longitude"
        ];
        const keys = Object.keys(metadata);
        const ordered = [...preferred.filter((k) => k in metadata), ...keys.filter((k) => !preferred.includes(k)).sort()];
        setRows(ordered.map((key) => ({ label: key, value: formatValue(metadata[key]) })));
      }
      if (preview) URL.revokeObjectURL(preview);
      setPreview(URL.createObjectURL(selected));
      setFile(selected);
    } catch (e) {
      console.error(e);
      setError("Unable to read metadata from this file. It may be damaged or use an unsupported format.");
    } finally {
      setLoading(false);
    }
  }

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (selected) void inspect(selected);
    e.target.value = "";
  }

  return (
    <div className="space-y-6">
      <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 p-10 text-center transition hover:bg-blue-50">
        <input type="file" accept="image/*,.heic,.heif,.tif,.tiff" className="hidden" onChange={onChange} />
        <span className="text-4xl">⌕</span>
        <span className="mt-3 text-lg font-semibold text-gray-900">Choose an image to inspect</span>
        <span className="mt-2 text-sm text-gray-500">JPG, TIFF and other supported image formats · Up to 50 MB</span>
      </label>
      {loading && <p className="text-center text-sm text-blue-600">Reading metadata...</p>}
      {error && <div role="status" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">{error}</div>}
      {file && <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <div className="rounded-2xl border border-gray-100 bg-white p-3">
          {preview && <img src={preview} alt={file.name} className="max-h-64 w-full rounded-lg bg-gray-50 object-contain" />}
          <p className="mt-3 break-all text-sm font-medium text-gray-800">{file.name}</p>
          <p className="mt-1 text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
          <button onClick={clear} className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700">Choose another image</button>
        </div>
        <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white">
          <div className="border-b border-blue-100 bg-blue-50/50 px-5 py-4">
            <h2 className="font-semibold text-gray-900">Image metadata</h2>
            <p className="mt-1 text-xs text-gray-500">{rows.length} properties found</p>
          </div>
          {rows.length ? <div className="max-h-[520px] overflow-auto">
            {rows.map((row) => <div key={row.label} className="grid grid-cols-1 gap-1 border-b border-gray-100 px-5 py-3 last:border-0 sm:grid-cols-[minmax(140px,0.8fr)_2fr]">
              <dt className="text-sm font-medium text-gray-500">{row.label}</dt>
              <dd className="break-all text-sm text-gray-800">{row.value}</dd>
            </div>)}
          </div> : <p className="p-5 text-sm text-gray-500">No metadata to display.</p>}
        </div>
      </div>}
      <p className="text-center text-sm leading-6 text-gray-500">Metadata is read in your browser. Your image is not uploaded to our server. GPS information may reveal where a photo was taken, so review it before sharing.</p>
    </div>
  );
}
