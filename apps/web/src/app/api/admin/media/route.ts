import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdmin } from "../../../../lib/server/auth";
import { adminError } from "../../../../lib/server/adminCollections";
import { newId, stamp, store } from "../../../../lib/server/store";

export const dynamic = "force-dynamic";

/** Hosting limits a request to ~4.5 MB, and base64 adds a third. */
const MAX_UPLOAD_BYTES = 3 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"] as const;

const schema = z.object({
  name: z.string().trim().min(1).max(160),
  type: z.enum(TYPES),
  data: z.string().min(10),
});

/** Upload a photo or PDF; it is stored in the database and served from /api/media/<id>. */
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ success: false, message: "Only JPG, PNG, WebP, GIF or PDF files." }, { status: 400 });
  const size = Math.floor((parsed.data.data.length * 3) / 4);
  if (size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { success: false, message: "File is larger than 3 MB. Compress it, or upload it to Google Drive and paste the link." },
      { status: 413 },
    );
  }
  try {
    const id = newId("med");
    await store.put("media", stamp(id, { ...parsed.data, size }));
    const ext = parsed.data.type === "application/pdf" ? "pdf" : parsed.data.type.split("/")[1];
    return NextResponse.json({ success: true, data: { url: `/api/media/${id}.${ext}` } }, { status: 201 });
  } catch (e) {
    return adminError(e);
  }
}
