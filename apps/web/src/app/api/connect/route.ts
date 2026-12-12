import { after, NextResponse } from "next/server";
import { chatSendSchema, type ChatMessage } from "../../../lib/schemas";
import { newId, stamp, store, StoreNotConfigured } from "../../../lib/server/store";
import { mailConfigured, newQuestionEmail, sendMail } from "../../../lib/server/mail";
import { teacherForFaculty } from "../../../lib/server/teachers";

/**
 * Guru Connect public chat API.
 *  GET  ?thread=<token>  → that conversation's messages (oldest first)
 *  POST {thread, facultyId, name, mobile, text} → student message
 * Each browser keeps a long random thread token per faculty; it is the only way to read a thread.
 * The teacher replies from /teacher (or the academy from Admin → Messages). A new question emails
 * the teacher (and ADMIN_NOTIFY_EMAIL, if set) when SMTP is configured.
 */
export const dynamic = "force-dynamic";

const THREAD_RE = /^[A-Za-z0-9_-]{20,64}$/;
const MAX_PER_THREAD = 300;
const MAX_PER_MINUTE = 6;
/** Another email for the same chat only after this much quiet time (or once the teacher has replied). */
const NOTIFY_GAP_MS = 15 * 60_000;

/** Emails the teacher (and the admin copy) about a student message. Best effort: never fails the request. */
async function notifyNewQuestion(msg: ChatMessage, origin: string) {
  if (!mailConfigured()) return;
  try {
    const teacher = await teacherForFaculty(msg.facultyId);
    const jobs: Promise<unknown>[] = [];
    if (teacher?.notify && teacher.email) {
      jobs.push(sendMail({ to: teacher.email, ...newQuestionEmail({ teacherName: teacher.name, studentName: msg.studentName, text: msg.text, inboxUrl: `${origin}/teacher` }) }));
    }
    const admins = (process.env.ADMIN_NOTIFY_EMAIL ?? "").split(",").map((e) => e.trim()).filter(Boolean);
    if (admins.length) {
      const mail = newQuestionEmail({ teacherName: "Admin", studentName: msg.studentName, text: msg.text, inboxUrl: `${origin}/admin` });
      jobs.push(sendMail({ to: admins, ...mail, subject: `${mail.subject} (for ${msg.facultyName ?? "faculty"})` }));
    }
    const results = await Promise.allSettled(jobs);
    for (const r of results) if (r.status === "rejected") console.error("[connect] email failed:", (r.reason as Error)?.message ?? r.reason);
  } catch (e) {
    console.error("[connect] email failed:", (e as Error).message);
  }
}

const toPublic = (m: ChatMessage) => ({ id: m.id, from: m.from, text: m.text, createdAt: m.createdAt, facultyName: m.facultyName });

function fail(e: unknown) {
  if (e instanceof StoreNotConfigured) {
    return NextResponse.json({ success: false, message: "Chat is not available right now. Please call or WhatsApp us." }, { status: 503 });
  }
  console.error("[connect]", e);
  return NextResponse.json({ success: false, message: "Could not reach the chat right now." }, { status: 503 });
}

async function threadMessages(thread: string) {
  const all = (await store.list("messages")) as unknown as ChatMessage[];
  return all.filter((m) => m.threadId === thread).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function GET(req: Request) {
  const thread = new URL(req.url).searchParams.get("thread") ?? "";
  if (!THREAD_RE.test(thread)) return NextResponse.json({ success: false, message: "Invalid conversation" }, { status: 400 });
  try {
    const msgs = await threadMessages(thread);
    return NextResponse.json({ success: true, data: msgs.map(toPublic) }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: Request) {
  const parsed = chatSendSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Check your message" }, { status: 400 });
  }
  const { thread, facultyId, facultyName, name, mobile, text } = parsed.data;
  try {
    const msgs = await threadMessages(thread);
    if (msgs.length >= MAX_PER_THREAD) {
      return NextResponse.json({ success: false, message: "This conversation is full. Please start a new one or call us." }, { status: 429 });
    }
    const minuteAgo = new Date(Date.now() - 60_000).toISOString();
    if (msgs.filter((m) => m.from === "student" && m.createdAt >= minuteAgo).length >= MAX_PER_MINUTE) {
      return NextResponse.json({ success: false, message: "You are sending messages too fast. Please wait a minute." }, { status: 429 });
    }
    // A thread stays with the faculty it was started with.
    const first = msgs[0];
    const msg = stamp(newId("msg"), {
      threadId: thread,
      facultyId: first?.facultyId ?? facultyId,
      facultyName: first?.facultyName ?? facultyName,
      studentName: name,
      mobile,
      from: "student" as const,
      text,
    }) as ChatMessage;
    await store.put("messages", msg as never);
    const prev = msgs[msgs.length - 1];
    const lastStudent = [...msgs].reverse().find((m) => m.from === "student");
    const shouldNotify = !prev || prev.from === "faculty" || !lastStudent || Date.parse(msg.createdAt) - Date.parse(lastStudent.createdAt) > NOTIFY_GAP_MS;
    if (shouldNotify) {
      const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || new URL(req.url).origin;
      after(() => notifyNewQuestion(msg, origin));
    }
    return NextResponse.json({ success: true, data: toPublic(msg) }, { status: 201 });
  } catch (e) {
    return fail(e);
  }
}
