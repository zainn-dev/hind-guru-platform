"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, Send, ShieldCheck } from "lucide-react";
import { useSiteContent } from "../../components/SiteContentProvider";
import { StudentDetailsForm, getSavedStudent, type Student } from "../../components/StudentDetails";

/**
 * Guru Connect: students message a faculty member; the teacher replies from /teacher (or the academy from Admin → Messages).
 * Each browser keeps one private conversation token per faculty (localStorage), and polls for replies.
 */

type Msg = { id: string; from: "student" | "faculty"; text: string; createdAt: string; pending?: boolean };

const THREADS_KEY = "hg-chat-threads";
const POLL_MS = 5000;

function readThreads(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(THREADS_KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

function threadFor(facultyId: string, create: boolean): string | null {
  const all = readThreads();
  if (all[facultyId]) return all[facultyId];
  if (!create) return null;
  const token = (crypto.randomUUID() + crypto.randomUUID()).replace(/-/g, "").slice(0, 40);
  all[facultyId] = token;
  try {
    localStorage.setItem(THREADS_KEY, JSON.stringify(all));
  } catch {
    /* private mode: the conversation lasts for this visit only */
  }
  return token;
}

const fmtTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export default function GuruConnectPage() {
  const { faculty: FACULTY } = useSiteContent();
  const [selectedFacultyId, setSelectedFacultyId] = useState(FACULTY[0]?.id ?? "");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [student, setStudent] = useState<Student | null>(null);
  const [askDetails, setAskDetails] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  /** Mobile teacher strip: page dots show there is more to swipe. */
  const stripRef = useRef<HTMLDivElement>(null);
  const [stripPages, setStripPages] = useState(1);
  const [stripPage, setStripPage] = useState(0);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const measure = () => {
      const pages = el.clientWidth ? Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05)) : 1;
      setStripPages(pages);
      const max = el.scrollWidth - el.clientWidth;
      setStripPage(max > 0 ? Math.round((el.scrollLeft / max) * (pages - 1)) : 0);
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [FACULTY.length]);

  function goToStripPage(i: number) {
    const el = stripRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: stripPages > 1 ? (max * i) / (stripPages - 1) : 0, behavior: "smooth" });
  }

  const activeFaculty = FACULTY.find((f) => f.id === selectedFacultyId) || FACULTY[0]!;

  useEffect(() => setStudent(getSavedStudent()), []);

  const load = useCallback(async (facultyId: string, quiet = false) => {
    const thread = threadFor(facultyId, false);
    if (!thread) {
      setMessages([]);
      return;
    }
    if (!quiet) setLoading(true);
    try {
      const res = await fetch(`/api/connect?thread=${thread}`, { cache: "no-store" });
      const json = (await res.json().catch(() => null)) as { success?: boolean; data?: Msg[]; message?: string } | null;
      if (res.ok && json?.success && json.data) {
        setMessages(json.data);
        setError(null);
      } else if (!quiet) setError(json?.message ?? "Could not load the conversation.");
    } catch {
      if (!quiet) setError("Could not load the conversation.");
    } finally {
      if (!quiet) setLoading(false);
    }
  }, []);

  useEffect(() => {
    setError(null);
    setAskDetails(false);
    void load(selectedFacultyId);
    const t = setInterval(() => document.visibilityState === "visible" && void load(selectedFacultyId, true), POLL_MS);
    return () => clearInterval(t);
  }, [selectedFacultyId, load]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, askDetails]);

  async function deliver(text: string, who: Student) {
    const thread = threadFor(selectedFacultyId, true)!;
    const temp: Msg = { id: `tmp-${Date.now()}`, from: "student", text, createdAt: new Date().toISOString(), pending: true };
    setMessages((prev) => [...prev, temp]);
    setInput("");
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/connect", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          thread,
          facultyId: activeFaculty.id,
          facultyName: activeFaculty.name,
          name: who.name,
          mobile: who.mobile,
          text,
        }),
      });
      const json = (await res.json().catch(() => null)) as { success?: boolean; data?: Msg; message?: string } | null;
      if (!res.ok || !json?.success || !json.data) throw new Error(json?.message ?? "Message not sent. Please try again.");
      setMessages((prev) => prev.map((m) => (m.id === temp.id ? json.data! : m)));
    } catch (e) {
      setMessages((prev) => prev.filter((m) => m.id !== temp.id));
      setInput(text);
      setError((e as Error).message);
    } finally {
      setSending(false);
    }
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;
    if (!student) {
      setAskDetails(true);
      return;
    }
    void deliver(text, student);
  }

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-3 sm:py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start">
      {/* Mobile: one compact, side-scrolling row of teachers so the chat fits on the same screen. */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between px-1 mb-2">
          <h1 className="text-base font-extrabold text-[#01202B]">Guru Connect</h1>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#2E9E44]">
            <ShieldCheck className="h-3.5 w-3.5" /> Phone Private
          </span>
        </div>
        <div ref={stripRef} className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-3 px-3 snap-x">
          {FACULTY.map((f) => {
            const active = selectedFacultyId === f.id;
            return (
              <button
                key={f.id}
                type="button"
                data-fac={f.id}
                onClick={(e) => {
                  setSelectedFacultyId(f.id);
                  e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                }}
                aria-pressed={active}
                className={`snap-start shrink-0 w-[68px] flex flex-col items-center gap-1 rounded-2xl px-1 py-2 transition ${
                  active ? "bg-[#2E9E44] text-white" : "bg-white/80 text-[#01202B]"
                }`}
              >
                <img
                  src={f.imageUrl}
                  alt=""
                  loading="lazy"
                  className={`h-11 w-11 rounded-full object-cover bg-white ${active ? "ring-2 ring-[#FFD447]" : "ring-1 ring-slate-200"}`}
                />
                <span className="w-full truncate text-center text-[10.5px] font-bold leading-tight">
                  {f.name.replace(/^(Mr|Ms|Mrs|Dr)\.?\s+/i, "").replace(/^(Md|Mohd|Mohammad|Muhammad)\.?\s+/i, "").split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
        {stripPages > 1 && (
          <div className="mt-1.5 flex items-center justify-center gap-1.5" aria-label="Swipe for more teachers">
            {Array.from({ length: stripPages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToStripPage(i)}
                aria-label={`Teachers page ${i + 1} of ${stripPages}`}
                aria-current={i === stripPage ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === stripPage ? "w-5 bg-[#2E9E44]" : "w-1.5 bg-slate-300"}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="hidden lg:block lg:col-span-4 glass-card rounded-3xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-extrabold text-[#01202B]">Guru Connect Inbox</h1>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#2E9E44]">
            <ShieldCheck className="h-3.5 w-3.5" /> Phone Private
          </span>
        </div>
        <div className="space-y-2 max-h-[460px] overflow-y-auto">
          {FACULTY.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedFacultyId(f.id)}
              className={`w-full flex items-center gap-3 rounded-2xl p-3 text-left transition ${
                selectedFacultyId === f.id ? "bg-[#2E9E44] text-white" : "bg-white/80 hover:bg-white"
              }`}
            >
              <img src={f.imageUrl} alt={f.name} loading="lazy" className="h-10 w-10 rounded-full object-cover" />
              <div className="min-w-0">
                <div className="font-bold text-sm truncate">{f.name}</div>
                <div className="text-xs opacity-75 truncate">{f.subject}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-8 glass-card rounded-3xl p-4 sm:p-6 flex flex-col h-[calc(100dvh-250px)] min-h-[380px] lg:h-[560px]">
        <div className="pb-3 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-extrabold text-[#01202B] truncate">{activeFaculty.name}</div>
            <div className="text-[11px] sm:text-xs text-[#1E7330] font-semibold truncate">
              {activeFaculty.subject} • {activeFaculty.availability}
            </div>
          </div>
          <span className="hidden sm:inline shrink-0 rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-[11px] font-bold">Secure Messaging</span>
        </div>

        <div ref={listRef} className="flex-1 overflow-y-auto py-4 space-y-3">
          {loading ? (
            <div className="h-full flex items-center justify-center text-slate-400">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          ) : !messages.length && !askDetails ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <div className="h-12 w-12 rounded-2xl bg-[#ECF8EE] text-[#1E7330] flex items-center justify-center mb-3">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div className="font-extrabold text-[#01202B]">Ask {activeFaculty.name} your doubt</div>
              <p className="text-xs text-[#667085] mt-1 max-w-sm">
                Type your question below. You will get the reply right here — keep this page open or come back later on this device.
              </p>
            </div>
          ) : (
            messages.map((m) => {
              const mine = m.from === "student";
              return (
                <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                      mine ? "bg-[#2E9E44] text-white" : "bg-white border border-[#2E9E44]/15 text-[#01202B]"
                    } ${m.pending ? "opacity-70" : ""}`}
                  >
                    <div className="text-[10px] font-bold opacity-75 mb-1">{mine ? "You" : activeFaculty.name}</div>
                    <div className="whitespace-pre-wrap break-words">{m.text}</div>
                    <div className="text-[10px] opacity-60 mt-1 text-right">{m.pending ? "Sending…" : fmtTime(m.createdAt)}</div>
                  </div>
                </div>
              );
            })
          )}

          {askDetails && (
            <div className="mx-auto w-full max-w-sm rounded-2xl border border-[#2E9E44]/20 bg-white p-4">
              <div className="font-extrabold text-sm text-[#01202B]">Before you send</div>
              <p className="text-xs text-[#667085] mt-1 mb-3">Share your name and mobile number so our faculty can reply to you.</p>
              <StudentDetailsForm
                submitLabel="Send message"
                onSubmit={(s) => {
                  setStudent(s);
                  setAskDetails(false);
                  const text = input.trim();
                  if (text) void deliver(text, s);
                }}
              />
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="pt-3 border-t border-slate-200 space-y-2">
          {error && <div className="text-xs font-semibold text-red-600">{error}</div>}
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1500}
              placeholder={`Message ${activeFaculty.name} about your doubt...`}
              className="min-w-0 flex-1 rounded-xl border border-[#2E9E44]/25 bg-white px-3 sm:px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={sending || !input.trim()}
              className="shrink-0 rounded-xl bg-[#2E9E44] px-4 sm:px-5 text-white font-bold disabled:opacity-60"
            >
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
