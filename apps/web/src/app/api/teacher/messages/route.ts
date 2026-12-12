import { NextResponse } from "next/server";
import { chatReplySchema, type ChatMessage } from "../../../../lib/schemas";
import { newId, stamp, store, StoreNotConfigured } from "../../../../lib/server/store";
import { currentTeacher, messageForTeacher, teacherMessages } from "../../../../lib/server/teachers";

/**
 * The signed-in teacher's Guru Connect inbox.
 *  GET  → every message in chats addressed to this teacher's faculty profile
 *  POST {threadId, text} → reply in one of those chats
 * Student phone numbers are never sent to teachers.
 */
export const dynamic = "force-dynamic";

const unauthorized = () => NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });

function fail(e: unknown) {
  if (e instanceof StoreNotConfigured) return NextResponse.json({ success: false, message: "Messages are not available right now." }, { status: 503 });
  console.error("[teacher-messages]", e);
  return NextResponse.json({ success: false, message: "Something went wrong. Please try again." }, { status: 500 });
}

export async function GET() {
  try {
    const t = await currentTeacher();
    if (!t) return unauthorized();
    const msgs = await teacherMessages(t.facultyId);
    return NextResponse.json({ success: true, data: msgs.map(messageForTeacher) }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: Request) {
  try {
    const t = await currentTeacher();
    if (!t) return unauthorized();
    const parsed = chatReplySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Check your reply" }, { status: 400 });
    }
    const thread = (await teacherMessages(t.facultyId))
      .filter((m) => m.threadId === parsed.data.threadId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const first = thread[0];
    if (!first) return NextResponse.json({ success: false, message: "This conversation no longer exists." }, { status: 404 });
    const msg = stamp(newId("msg"), {
      threadId: first.threadId,
      facultyId: first.facultyId,
      facultyName: first.facultyName,
      studentName: first.studentName,
      mobile: first.mobile,
      from: "faculty" as const,
      text: parsed.data.text,
      repliedBy: t.id,
    }) as ChatMessage;
    await store.put("messages", msg as never);
    return NextResponse.json({ success: true, data: messageForTeacher(msg) }, { status: 201 });
  } catch (e) {
    return fail(e);
  }
}
