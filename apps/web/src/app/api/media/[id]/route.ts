import { safeRead, store, type Doc } from "../../../../lib/server/store";

/** Serves a file uploaded in the admin (photos, prospectus PDF). Files never change, so cache forever. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id.replace(/\.[a-z0-9]+$/i, "");
  if (!/^med_[a-z0-9]+$/i.test(id)) return new Response("Not found", { status: 404 });
  const doc = await safeRead(() => store.get<Doc & { type: string; data: string; name: string }>("media", id), null);
  if (!doc) return new Response("Not found", { status: 404 });
  const body = Buffer.from(doc.data, "base64");
  return new Response(body, {
    headers: {
      "content-type": doc.type,
      "content-length": String(body.length),
      "cache-control": "public, max-age=31536000, immutable",
      "content-disposition": `inline; filename="${doc.name.replace(/[^\w.\- ]/g, "_")}"`,
      "x-content-type-options": "nosniff",
    },
  });
}
