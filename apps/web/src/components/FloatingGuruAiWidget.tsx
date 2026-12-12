"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Hand, Maximize2, Send, X } from "lucide-react";
import { webApi } from "../lib/webClient";

/**
 * Animated 2D Waving Guru AI Character for Bottom-Right Floating Toggle
 */
function WavingGuruAiMascot({ open }: { open: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className="h-12 w-12 sm:h-14 sm:w-14 drop-shadow-[0_8px_16px_rgba(46,158,68,0.35)]"
      animate={{ y: [0, -6, 0], rotate: open ? 0 : [0, -2, 2, 0] }}
      transition={{
        y: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      }}
      aria-label="Waving 2D Guru AI Mascot"
    >
      <defs>
        <linearGradient id="floatAiGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E9E44" />
          <stop offset="100%" stopColor="#47B749" />
        </linearGradient>
      </defs>

      <motion.circle
        cx="62"
        cy="64"
        r="46"
        fill="rgba(46,158,68, 0.14)"
        stroke="#FFD447"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        animate={{ rotate: 360, scale: [1, 1.05, 1] }}
        transition={{
          rotate: { duration: 12, repeat: Infinity, ease: "linear" },
          scale: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ transformOrigin: "62px 64px" }}
      />

      <line x1="62" y1="14" x2="62" y2="26" stroke="#2E9E44" strokeWidth="3.5" strokeLinecap="round" />
      <motion.circle
        cx="62"
        cy="12"
        r="5.5"
        fill="#FFD447"
        animate={{ scale: [1, 1.45, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />

      <motion.g
        animate={open ? { rotate: 0 } : { rotate: [0, 28, -12, 28, -8, 0] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "30px 76px" }}
      >
        <path d="M32 76 C18 68, 12 52, 16 40" stroke="#2E9E44" strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx="16" cy="36" r="7" fill="#FFD447" stroke="#2E9E44" strokeWidth="2" />
      </motion.g>

      <path d="M34 108 C34 80, 90 80, 90 108 Z" fill="url(#floatAiGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
      <rect x="47" y="91" width="30" height="12" rx="6" fill="#FFD447" />
      <text x="62" y="100" textAnchor="middle" fill="#2E9E44" fontSize="7.5" fontWeight="900">
        AI
      </text>

      <rect x="30" y="26" width="64" height="52" rx="20" fill="url(#floatAiGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
      <rect x="38" y="36" width="48" height="28" rx="11" fill="#01202B" />

      <motion.g
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
        style={{ transformOrigin: "62px 48px" }}
      >
        <circle cx="51" cy="48" r="4.5" fill="#FFD447" />
        <circle cx="73" cy="48" r="4.5" fill="#FFD447" />
      </motion.g>

      <path d="M53 57 Q62 63 71 57" stroke="#47B749" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </motion.svg>
  );
}

function buildSmartStudyReply(prompt: string, subject: string): string {
  const q = prompt.toLowerCase();
  if (q.includes("newton")) {
    return (
      "Newton's 3 Laws (Quick Revision):\n" +
      "1. Inertia: Body stays at rest/uniform motion unless net external force acts.\n" +
      "2. F_net = m·a: Acceleration follows net force vector.\n" +
      "3. Action–Reaction: Equal & opposite forces on two different bodies."
    );
  }
  if (q.includes("revision") || q.includes("7-day") || q.includes("plan")) {
    return (
      `7-Day ${subject} Sprint Plan:\n` +
      "• Days 1–2: High-weightage NCERT chapters & formula sheet\n" +
      "• Days 3–4: Last 8 years PYQs with timer\n" +
      "• Days 5–6: Full Mock Test in Test Series + error log\n" +
      "• Day 7: 1-on-1 faculty doubt review via Quick Meet"
    );
  }
  if (q.includes("neet")) {
    return (
      "High-Yield NEET Check:\n" +
      "• Biology: Golgi apparatus packages ER proteins (NCERT Class 11 Ch. 8)\n" +
      "• Chemistry: 3° carbocation > 2° > 1° due to hyperconjugation\n" +
      "• Tip: Attempt our timed NEET Practice Test in the Test Series menu!"
    );
  }
  return (
    `[${subject} Study Guide]\n` +
    `For "${prompt}":\n` +
    "1. Identify core NCERT concept & governing equation.\n" +
    "2. Check SI units and boundary values before picking an option.\n" +
    "3. Practice related questions in Test Series or book a 1-on-1 Quick Meet with our faculty."
  );
}

export function FloatingGuruAiWidget() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("Physics");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: string; role: "user" | "assistant"; content: string }>>([
    {
      id: "w-init",
      role: "assistant",
      content: "Hi! I'm Guru AI. Ask me any NEET, IIT-JEE, CUET, CLAT or Board exam question!",
    },
  ]);

  async function handleSend(promptText?: string) {
    const prompt = (promptText ?? input).trim();
    if (!prompt || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", content: prompt }]);
    setLoading(true);

    try {
      const res = await webApi.guruAi.ask({ subject, prompt });
      const last = res.data.messages[res.data.messages.length - 1];
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: last?.content || buildSmartStudyReply(prompt, subject) },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: buildSmartStudyReply(prompt, subject),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  // Keep the admin dashboard clear of the floating tutor button.
  if (pathname.startsWith("/admin")) return null;

  // Guru Connect on phones: the chat box fills the screen, so keep its message box uncovered.
  const hideOnPhone = pathname.startsWith("/guru-connect") ? "max-lg:hidden " : "";

  return (
    <div className={`${hideOnPhone}hg-float fixed bottom-[calc(1rem+var(--hg-bottom-bar,0px))] right-4 sm:bottom-[calc(1.5rem+var(--hg-bottom-bar,0px))] sm:right-6 z-50 flex flex-col items-end gap-3`}>
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.9 }}
            transition={{ duration: 0.25, delay: 1.2 }}
            onClick={() => setOpen(true)}
            className="hidden lg:block rounded-full rounded-br-md bg-white text-[#01202B] px-4 py-2 text-xs font-semibold shadow-[0_10px_30px_-6px_rgba(15,23,42,0.25)] border border-slate-200"
          >
            <span className="inline-flex items-center gap-1 font-extrabold text-[#1E7330]">Hi! <Hand className="h-3.5 w-3.5 -rotate-12 text-[#F2BE1A]" aria-hidden="true" /></span> Need help with NEET / JEE?
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.9, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 25 }}
            className="w-[calc(100vw-2rem)] sm:w-[375px] max-h-[calc(100vh-7rem)] rounded-3xl glass-card bg-white/95 border border-[#2E9E44]/25 shadow-[0_24px_60px_-12px_rgba(46,158,68,0.45)] overflow-hidden flex flex-col"
          >
            <div className="bg-[#2E9E44] text-white px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
                  <GraduationCap className="h-4 w-4 text-[#FFD447]" />
                </motion.div>
                <div>
                  <div className="text-xs font-extrabold tracking-wide">GURU AI • 24/7 TUTOR</div>
                  <div className="text-[10px] text-white/75">Instant Study Assistant</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <select
                  aria-label="Subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="rounded-lg bg-white/15 px-2 py-1 text-[11px] font-bold text-white border border-white/20"
                >
                  <option className="text-slate-900" value="Physics">Physics</option>
                  <option className="text-slate-900" value="Chemistry">Chemistry</option>
                  <option className="text-slate-900" value="Biology">Biology</option>
                  <option className="text-slate-900" value="Mathematics">Maths</option>
                </select>
                <Link
                  href="/guru-ai"
                  onClick={() => setOpen(false)}
                  title="Open full Guru AI page"
                  className="p-1.5 rounded-lg hover:bg-white/15 transition"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </Link>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Guru AI"
                  className="p-1.5 rounded-lg hover:bg-white/15 transition"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <div className="h-72 max-h-[45vh] overflow-y-auto p-3.5 space-y-2.5 bg-[#F8FAF8]/75">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.24 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs whitespace-pre-line leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#2E9E44] text-white"
                        : "bg-white text-[#01202B] border border-[#2E9E44]/15 shadow-sm"
                    }`}
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex items-center gap-1.5 px-2 py-1">
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="h-2 w-2 rounded-full bg-[#2E9E44]"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: dot * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="px-3 py-2 flex gap-1.5 overflow-x-auto border-t border-slate-200 bg-white">
              {["Newton's Laws", "7-Day Revision", "NEET Practice"].map((chip) => (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={chip}
                  type="button"
                  onClick={() => void handleSend(chip)}
                  className="shrink-0 rounded-full bg-[#2E9E44]/10 px-2.5 py-1 text-[10px] font-bold text-[#1E7330] hover:bg-[#2E9E44] hover:text-white transition"
                >
                  {chip}
                </motion.button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSend();
              }}
              className="p-3 bg-white border-t border-slate-200 flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your doubt..."
                className="flex-1 rounded-xl border border-[#2E9E44]/25 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#2E9E44]"
              />
              <motion.button
                whileTap={{ scale: 0.92 }}
                type="submit"
                disabled={loading}
                aria-label="Send message to Guru AI"
                className="rounded-xl bg-[#2E9E44] px-3.5 py-2 text-white hover:bg-[#1E7330] disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5 text-[#FFD447]" />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06, y: -3 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Toggle Guru AI Assistant"
        className="group flex items-center gap-2 rounded-full p-0.5 sm:pl-4 sm:pr-1.5 sm:py-1 bg-white border border-[#2E9E44]/25 shadow-[0_16px_38px_rgba(46,158,68,0.3)]"
      >
        <div className="hidden sm:block text-left">
          <div className="text-[11px] font-extrabold text-[#1E7330] flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <AnimatePresence mode="wait">
              <motion.span
                key={open ? "close" : "open"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                {open ? "Close Guru AI" : "Guru AI"}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="text-[9px] font-bold text-slate-500">
            {open ? "Tap to minimize" : "24/7 Tutor"}
          </div>
        </div>
        <WavingGuruAiMascot open={open} />
      </motion.button>
    </div>
  );
}
