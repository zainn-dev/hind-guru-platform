import { NextResponse } from "next/server";
import { isAdmin } from "../../../../lib/server/auth";
import { ADMIN_RULES, adminError, newDocId, toClient } from "../../../../lib/server/adminCollections";
import { revalidatePublic } from "../../../../lib/server/data";
import { stamp, store, type Collection } from "../../../../lib/server/store";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ collection: string }> };


export async function GET(_req: Request, ctx: Ctx) {
  const params = await ctx.params;
  if (!(await isAdmin())) return NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
  const c = params.collection as Collection;
  if (!Object.hasOwn(ADMIN_RULES, c)) return NextResponse.json({ success: false, message: "Unknown section" }, { status: 404 });
  try {
    const docs = await store.list(c);
    return NextResponse.json({ success: true, data: docs.map(toClient) });
  } catch (e) {
    return adminError(e);
  }
}

export async function POST(req: Request, ctx: Ctx) {
  const params = await ctx.params;
  if (!(await isAdmin())) return NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
  const c = params.collection as Collection;
  const rule = Object.hasOwn(ADMIN_RULES, c) ? ADMIN_RULES[c] : undefined;
  if (!rule?.create) return NextResponse.json({ success: false, message: "Records here cannot be added by hand." }, { status: 405 });

  const parsed = rule.create.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Check the form" }, { status: 400 });
  }
  try {
    const raw = parsed.data as Record<string, unknown>;
    const id = newDocId(rule, raw);
    const existing = rule.idFor ? await store.get(c, id) : null;
    const data = rule.prepare ? await rule.prepare(raw, existing) : raw;
    const doc = await store.put(c, stamp(id, data, existing));
    if (rule.publicContent) revalidatePublic();
    return NextResponse.json({ success: true, data: toClient(doc) }, { status: 201 });
  } catch (e) {
    return adminError(e);
  }
}
