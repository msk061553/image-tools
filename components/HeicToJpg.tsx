"use client";

import { ChangeEvent, DragEvent, useEffect, useState } from "react";
import JSZip from "jszip";

type Converted = { id: string; name: string; blob: Blob; url: string; size: number };
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const MAX_FILES = 20;

function isHeic(file: File) {
  return /\.(heic|heif)$/i.test(file.name) ||
    ["image/heic", "image/heif", "image/heic-sequence", "image/heif-sequence"].includes(file.type);
}
function outputName(name: string) {
  return name.replace(/\.(heic|heif)$/i, "") + ".jpg";
}

export default function HeicToJpg() {
  const [files, setFiles] = useState<File[]>([]);
  const [results, setResults] = useState<Converted[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  useEffect(() => () => results.forEach((r) => URL.revokeObjectURL(r.url)), [results]);

  function addFiles(list: FileList | File[]) {
    setError("");
    const incoming = Array.from(list);
    const valid = incoming.filter(isHeic);
    if (valid.length !== incoming.length) setError("Only HEIC or HEIF files are supported.");
    const oversized = valid.filter((f) => f.size > MAX_FILE_SIZE);
    if (oversized.length) setError("Each file must be 50 MB or smaller.");
    const accepted = valid.filter((f) => f.size <= MAX_FILE_SIZE).slice(0, MAX_FILES);
    setFiles((prev) => [...prev, ...accepted].slice(0, MAX_FILES));
  }

  async function convertAll() {
    if (!files.length || busy) return;
    setBusy(true); setError("");
    const created: Converted[] = [];
    try {
      const module = await import("heic2any");
      for (const file of files) {
        const converted = await module.default({ blob: file, toType: "image/jpeg", quality: 0.92 });
        const blob = Array.isArray(converted) ? converted[0] : converted;
        const url = URL.createObjectURL(blob);
        created.push({ id: `${file.name}-${created.length}`, name: outputName(file.name), blob, url, size: blob.size });
      }
      setResults((prev) => {
        prev.forEach((r) => URL.revokeObjectURL(r.url));
        return created;
      });
    } catch (e) {
      console.error(e);
      created.forEach((r) => URL.revokeObjectURL(r.url));
      setError("Conversion failed. The file may be damaged or use an unsupported HEIC variant.");
    } finally {
      setBusy(false);
    }
  }

  function download(item: Converted) {
    const a = document.createElement("a");
    a.href = item.url; a.download = item.name;
    document.body.appendChild(a); a.click(); a.remove();
  }

  async function downloadZip() {
    if (!results.length) return;
    const zip = new JSZip();
    results.forEach((r) => zip.file(r.name, r.blob));
    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "converted-heic-images.zip";
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function reset() {
    results.forEach((r) => URL.revokeObjectURL(r.url));
    setFiles([]); setResults([]); setError("");
  }

  function onDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files);
  }
  function onChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files) addFiles(e.target.files);
    e.target.value = "";
  }

  return (
    <div className="space-y-6">
      {!files.length ? (
        <label onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={onDrop}
          className={`flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed p-10 text-center transition ${dragging ? "border-blue-500 bg-blue-50" : "border-blue-200 bg-blue-50/40 hover:bg-blue-50"}`}>
          <input type="file" accept=".heic,.heif,image/heic,image/heif" multiple className="hidden" onChange={onChange} />
          <span className="text-4xl">↑</span>
          <span className="mt-3 text-lg font-semibold text-gray-900">Drop HEIC files here or click to browse</span>
          <span className="mt-2 text-sm text-gray-500">HEIC / HEIF · Up to 20 files · 50 MB each</span>
        </label>
      ) : (
        <div className="rounded-2xl border border-blue-100 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-gray-900">Selected files ({files.length})</h2>
            <button onClick={reset} className="text-sm font-medium text-gray-500 hover:text-red-600">Clear all</button>
          </div>
          <ul className="mt-4 divide-y divide-gray-100">
            {files.map((f, i) => <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 py-3 text-sm">
              <span className="min-w-0 truncate text-gray-700">{f.name}</span>
              <span className="shrink-0 text-gray-400">{(f.size / 1024 / 1024).toFixed(2)} MB</span>
            </li>)}
          </ul>
          <button disabled={busy} onClick={convertAll} className="mt-4 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50">
            {busy ? "Converting..." : "Convert to JPG"}
          </button>
        </div>
      )}
      {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      {results.length > 0 && <div className="rounded-2xl border border-green-100 bg-green-50/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-gray-900">Converted images ({results.length})</h2>
          <button onClick={downloadZip} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Download ZIP</button>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {results.map((r) => <div key={r.id} className="rounded-xl border border-gray-100 bg-white p-3">
            <img src={r.url} alt={r.name} className="h-40 w-full rounded-lg bg-gray-50 object-contain" />
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="truncate text-sm text-gray-700">{r.name}</span>
              <button onClick={() => download(r)} className="shrink-0 text-sm font-semibold text-blue-600 hover:text-blue-700">Download</button>
            </div>
          </div>)}
        </div>
      </div>}
      <p className="text-center text-sm leading-6 text-gray-500">Files are converted locally in your browser. They are not uploaded to our server.</p>
    </div>
  );
}
