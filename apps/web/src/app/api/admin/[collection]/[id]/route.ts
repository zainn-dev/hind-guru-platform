import { NextResponse } from "next/server";
import { isAdmin } from "../../../../../lib/server/auth";
import { ADMIN_RULES, adminError, toClient } from "../../../../../lib/server/adminCollections";
import { revalidatePublic } from "../../../../../lib/server/data";
import { stamp, store, type Collection } from "../../../../../lib/server/store";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ collection: string; id: string }> };

/** Leads / HGST: partial update. Everything else: full replace with the create schema. */
export async function PUT(req: Request, ctx: Ctx) {
  const params = await ctx.params;
  if (!(await isAdmin())) return NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
  const c = params.collection as Collection;
  const rule = Object.hasOwn(ADMIN_RULES, c) ? ADMIN_RULES[c] : undefined;
  const schema = rule?.patch ?? rule?.create;
  if (!rule || !schema) return NextResponse.json({ success: false, message: "Unknown section" }, { status: 404 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Check the form" }, { status: 400 });
  }
  try {
    const existing = await store.get(c, params.id);
    if (!existing) return NextResponse.json({ success: false, message: "This record no longer exists." }, { status: 404 });
    const raw = parsed.data as Record<string, unknown>;
    let data: Record<string, unknown>;
    if (rule.patch) {
      const { id: _i, createdAt: _c, updatedAt: _u, ...keep } = existing;
      data = { ...keep, ...Object.fromEntries(Object.entries(raw).filter(([, v]) => v !== undefined)) };
    } else {
      data = rule.prepare ? await rule.prepare(raw, existing) : raw;
    }
    const doc = await store.put(c, stamp(params.id, data, existing));
    if (rule.publicContent) revalidatePublic();
    return NextResponse.json({ success: true, data: toClient(doc) });
  } catch (e) {
    return adminError(e);
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const params = await ctx.params;
  if (!(await isAdmin())) return NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
  const c = params.collection as Collection;
  const rule = Object.hasOwn(ADMIN_RULES, c) ? ADMIN_RULES[c] : undefined;
  if (!rule) return NextResponse.json({ success: false, message: "Unknown section" }, { status: 404 });
  try {
    await store.remove(c, params.id);
    if (rule.publicContent) revalidatePublic();
    return NextResponse.json({ success: true });
  } catch (e) {
    return adminError(e);
  }
}
