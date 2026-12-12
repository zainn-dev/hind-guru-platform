"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, Phone, RefreshCw, Send, Trash2 } from "lucide-react";
import type { ChatMessage } from "../../lib/schemas";
import { adminFetch, fmtDateTime } from "./api";
import { Btn, Empty, Loading, Notice, Panel, inputCls } from "./ui";

/**
 * Guru Connect conversations: students write from /guru-connect.
 *  - mode "admin": every chat, with the student's phone; replies and deletes via the admin API.
 *  - mode "teacher": only this teacher's chats (no phone numbers) via /api/teacher/messages.
 */

async function teacherFetch<T>(init?: { method?: string; body?: unknown }): Promise<T> {
  const res = await fetch("/api/teacher/messages", {
    method: init?.method ?? "GET",
    headers: init?.body !== undefined ? { "content-type": "application/json" } : undefined,
    body: init?.body !== undefined ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string; data?: T } | null;
  if (res.status === 401) {
    window.location.reload();
    throw new Error("Please log in again.");
  }
  if (!res.ok || !json?.success) throw new Error(json?.message ?? "Something went wrong.");
  return json.data as T;
}

type Thread = {
  id: string;
  studentName: string;
  mobile?: string;
  facultyName?: string;
  messages: ChatMessage[];
  last: ChatMessage;
  waiting: boolean;
};

const POLL_MS = 10_000;
const digits = (m: string) => m.replace(/\D/g, "").replace(/^(91)(?=\d{10}$)/, "");

export function MessagesTab({ mode = "admin" }: { mode?: "admin" | "teacher" }) {
  const teacher = mode === "teacher";
  const [items, setItems] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    try {
      setItems(teacher ? await teacherFetch<ChatMessage[]>() : await adminFetch<ChatMessage[]>("messages"));
      setErr(null);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [teacher]);

  useEffect(() => {
    void load();
    const t = setInterval(() => document.visibilityState === "visible" && void load(), POLL_MS);
    return () => clearInterval(t);
  }, [load]);

  const threads = useMemo(() => {
    const map = new Map<string, ChatMessage[]>();
    for (const m of items) map.set(m.threadId, [...(map.get(m.threadId) ?? []), m]);
    const list: Thread[] = [];
    for (const [id, msgs] of map) {
      msgs.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      const last = msgs[msgs.length - 1];
      const student = [...msgs].reverse().find((m) => m.from === "student") ?? msgs[0];
      list.push({
        id,
        studentName: student.studentName,
        mobile: student.mobile,
        facultyName: msgs[0].facultyName,
        messages: msgs,
        last,
        waiting: last.from === "student",
      });
    }
    return list.sort((a, b) => b.last.createdAt.localeCompare(a.last.createdAt));
  }, [items]);

  const current = threads.find((t) => t.id === active) ?? null;
  const waitingCount = threads.filter((t) => t.waiting).length;

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "end" });
  }, [current?.messages.length, active]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!current || !reply.trim()) return;
    setSending(true);
    setErr(null);
    try {
      const body = { threadId: current.id, text: reply.trim() };
      const doc = teacher
        ? await teacherFetch<ChatMessage>({ method: "POST", body })
        : await adminFetch<ChatMessage>("messages", { method: "POST", body });
      setItems((xs) => [...xs, doc]);
      setReply("");
    } catch (e2) {
      setErr((e2 as Error).message);
    } finally {
      setSending(false);
    }
  }

  async function removeThread(t: Thread) {
    if (!confirm(`Delete the whole conversation with ${t.studentName}?`)) return;
    try {
      for (const m of t.messages) await adminFetch(`messages/${m.id}`, { method: "DELETE" });
      setItems((xs) => xs.filter((x) => x.threadId !== t.id));
      setActive(null);
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  return (
    <Panel
      title={`Messages (${threads.length}${waitingCount ? ` · ${waitingCount} waiting` : ""})`}
      actions={
        <Btn variant="ghost" onClick={() => void load()}>
          <RefreshCw className="h-4 w-4" /> Refresh
        </Btn>
      }
    >
      {err && (
        <div className="mb-3">
          <Notice tone="error">{err}</Notice>
        </div>
      )}
      {loading ? (
        <Loading />
      ) : !threads.length ? (
        <Empty>Questions students send from Guru Connect will appear here. Reply to them from {teacher ? "this inbox" : "this tab"}.</Empty>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
          <ul className="max-h-[560px] space-y-1.5 overflow-y-auto pr-1">
            {threads.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => setActive(t.id)}
                  className={`w-full rounded-xl border px-3 py-2.5 text-left transition ${
                    active === t.id ? "border-[#2E9E44] bg-[#ECF8EE]" : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-semibold text-[#01202B]">{t.studentName}</span>
                    {t.waiting && <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10.5px] font-bold text-amber-800">Reply</span>}
                  </div>
                  {!teacher && <div className="truncate text-[12px] text-slate-500">To {t.facultyName ?? "Faculty"}</div>}
                  <div className="mt-0.5 truncate text-[12.5px] text-slate-600">
                    {t.last.from === "faculty" ? "You: " : ""}
                    {t.last.text}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{fmtDateTime(t.last.createdAt)}</div>
                </button>
              </li>
            ))}
          </ul>

          {current ? (
            <div className="flex min-h-[420px] flex-col rounded-xl border border-slate-200">
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-4 py-3">
                <div className="mr-auto min-w-0">
                  <div className="font-semibold text-[#01202B]">{current.studentName}</div>
                  <div className="text-[12px] text-slate-500">{teacher ? "Student on Guru Connect" : `Asked ${current.facultyName ?? "Faculty"}`}</div>
                </div>
                {!teacher && current.mobile && (
                <>
                <a href={`tel:${digits(current.mobile)}`} className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[12px] text-[#1E7330] hover:bg-slate-50">
                  <Phone className="h-3 w-3" /> {current.mobile}
                </a>
                <a
                  href={`https://wa.me/91${digits(current.mobile)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[12px] text-[#1E7330] hover:bg-slate-50"
                >
                  <MessageCircle className="h-3 w-3" /> WhatsApp
                </a>
                <button type="button" aria-label="Delete conversation" onClick={() => void removeThread(current)} className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600">
                  <Trash2 className="h-4 w-4" />
                </button>
                </>
                )}
              </div>
              <div className="max-h-[420px] flex-1 space-y-2 overflow-y-auto bg-slate-50/60 p-4">
                {current.messages.map((m) => (
                  <div key={m.id} className={`flex ${m.from === "faculty" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] rounded-2xl px-3 py-2 text-[13.5px] ${
                        m.from === "faculty" ? "bg-[#1E7330] text-white" : "border border-slate-200 bg-white text-[#01202B]"
                      }`}
                    >
                      <div className="whitespace-pre-wrap break-words">{m.text}</div>
                      <div className={`mt-1 text-[10.5px] ${m.from === "faculty" ? "text-white/70" : "text-slate-400"}`}>{fmtDateTime(m.createdAt)}</div>
                    </div>
                  </div>
                ))}
                <div ref={bottom} />
              </div>
              <form onSubmit={send} className="flex gap-2 border-t border-slate-100 p-3">
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      e.currentTarget.form?.requestSubmit();
                    }
                  }}
                  rows={2}
                  maxLength={1500}
                  placeholder={`Reply to ${current.studentName}…`}
                  className={`${inputCls} resize-none`}
                />
                <Btn type="submit" disabled={sending || !reply.trim()}>
                  <Send className="h-4 w-4" /> Send
                </Btn>
              </form>
            </div>
          ) : (
            <div className="hidden items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-500 lg:flex">
              Select a conversation to read and reply.
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}
