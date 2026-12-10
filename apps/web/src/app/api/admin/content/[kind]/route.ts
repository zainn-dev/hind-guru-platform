import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { MANAGED_KINDS, MANAGED_SCHEMAS, type ManagedKind } from "../../../../../lib/siteContent";
import { isAdmin } from "../../../../../lib/server/auth";
import { AdminInputError, adminError } from "../../../../../lib/server/adminCollections";
import { revalidatePublic } from "../../../../../lib/server/data";
import { managedEntries, overrideId } from "../../../../../lib/server/siteContent";
import { stamp, store } from "../../../../../lib/server/store";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ kind: string }> };

const denied = () => NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
const bad = (message: string) => NextResponse.json({ success: false, message }, { status: 400 });
const kindOf = (k: string) => (MANAGED_KINDS as readonly string[]).includes(k) ? (k as ManagedKind) : null;

const putSchema = z.object({
  key: z.string().max(100).optional(),
  item: z.record(z.string(), z.unknown()).optional(),
  order: z.coerce.number().min(-1e6).max(1e6).optional(),
  hidden: z.boolean().optional(),
});

/** Every entry for this section: built-in ones (edited or not, hidden or not) plus ones added in the admin. */
export async function GET(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return denied();
  const kind = kindOf((await params).kind);
  if (!kind) return NextResponse.json({ success: false, message: "Unknown section" }, { status: 404 });
  try {
    return NextResponse.json({ success: true, data: await managedEntries(kind) });
  } catch (e) {
    return adminError(e);
  }
}

/** Create (no key), edit, move or hide/show an entry. */
export async function PUT(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return denied();
  const kind = kindOf((await params).kind);
  if (!kind) return NextResponse.json({ success: false, message: "Unknown section" }, { status: 404 });
  const body = putSchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return bad("Check the form");

  try {
    const entries = await managedEntries(kind);
    const key = body.data.key ?? `${kind.slice(0, 3)}-${randomBytes(5).toString("hex")}`;
    const current = entries.find((e) => e.key === key);
    if (body.data.key && !current) return bad("This item no longer exists. Reload the page.");

    let item: Record<string, unknown> | undefined;
    if (body.data.item) {
      const parsed = MANAGED_SCHEMAS[kind].safeParse(body.data.item);
      if (!parsed.success) return bad(parsed.error.issues[0]?.message ?? "Check the form");
      item = parsed.data as Record<string, unknown>;
      if (kind === "courses" && entries.some((e) => e.key !== key && (e.item as { slug: string }).slug === item!.slug)) {
        throw new AdminInputError("Another course already uses this web address (slug).");
      }
    } else if (!current) {
      return bad("Fill in the details first.");
    }

    const id = overrideId(kind, key);
    const existing = await store.get(kind, id);
    const prev = (existing ?? {}) as { item?: Record<string, unknown>; hidden?: boolean; order?: number };
    const doc = await store.put(
      kind,
      stamp(
        id,
        {
          key,
          item: item ?? prev.item,
          hidden: body.data.hidden ?? prev.hidden ?? false,
          order: body.data.order ?? prev.order ?? (current ? current.order : Math.max(0, ...entries.map((e) => e.order)) + 10),
        },
        existing,
      ),
    );
    revalidatePublic();
    return NextResponse.json({ success: true, data: { key, id: doc.id } });
  } catch (e) {
    return adminError(e);
  }
}

/** Remove the admin's changes: a built-in item goes back to the original, an added item is deleted. */
export async function DELETE(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return denied();
  const kind = kindOf((await params).kind);
  if (!kind) return NextResponse.json({ success: false, message: "Unknown section" }, { status: 404 });
  const key = new URL(req.url).searchParams.get("key");
  if (!key) return bad("Missing item");
  try {
    await store.remove(kind, overrideId(kind, key));
    revalidatePublic();
    return NextResponse.json({ success: true });
  } catch (e) {
    return adminError(e);
  }
}
