"use client";

import { adminFetch } from "./api";

const MAX_BYTES = 3 * 1024 * 1024;
const MAX_SIDE = 1600;

function toBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(new Error("Could not read the file."));
    r.readAsDataURL(blob);
  });
}

/** Width / height of an image at a URL (for pasted links). */
export function imageRatio(src: string): Promise<number | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : null);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Uploads a photo or PDF and returns its link. Big photos are shrunk in the browser first
 * (longest side 1600px, JPEG), so phone camera pictures fit within the 3 MB limit.
 */
export async function uploadFile(file: File): Promise<{ url: string; ratio: number | null }> {
  let blob: Blob = file;
  let name = file.name || "upload";
  let ratio: number | null = null;

  if (/^image\/(jpeg|png|webp)$/.test(file.type)) {
    const bmp = await createImageBitmap(file);
    ratio = bmp.width / bmp.height;
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    if (scale < 1 || file.size > 700 * 1024) {
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bmp.width * scale);
      canvas.height = Math.round(bmp.height * scale);
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#ffffff"; // transparent PNG areas become white, not black
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
      blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not process the photo."))), "image/jpeg", 0.85),
      );
      name = name.replace(/\.\w+$/, "") + ".jpg";
    }
    bmp.close();
  } else if (file.type === "image/gif") {
    const local = URL.createObjectURL(file);
    ratio = await imageRatio(local);
    URL.revokeObjectURL(local);
  } else if (file.type !== "application/pdf") {
    throw new Error("Only JPG, PNG, WebP, GIF photos or PDF files can be uploaded.");
  }

  if (blob.size > MAX_BYTES) {
    throw new Error("File is larger than 3 MB. Compress it, or upload it to Google Drive and paste the link instead.");
  }
  const data = await toBase64(blob);
  const res = await adminFetch<{ url: string }>("media", { method: "POST", body: { name: name.slice(0, 160), type: blob.type, data } });
  return { url: res.url, ratio };
}
