"use client";

import React, { useState } from "react";
import { Check, Copy, Plus, Send, ThumbsUp } from "lucide-react";
import { GuruAi2DCharacter } from "../../components/characters/HindGuruCharacters";
import { webApi } from "../../lib/webClient";

interface LocalChat {
  id: string;
  title: string;
  subject: string;
  messages: Array<{ id: string; role: "user" | "assistant"; content: string }>;
}

export default function GuruAiPage() {
  const [chats, setChats] = useState<LocalChat[]>([
    {
      id: "chat-1",
      title: "Newton's Laws & Mechanics",
      subject: "Physics",
      messages: [
        {
          id: "m-1",
          role: "assistant",
          content:
            "**[Demo Mode — Guru AI Tutor]**\nAsk me any NEET, IIT-JEE, CUET, or Class 11/12 concept! Configure `AI_PROVIDER_API_KEY` in `apps/api/.env` for live LLM responses.",
        },
      ],
    },
  ]);
  const [activeId, setActiveId] = useState("chat-1");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeChat = chats.find((c) => c.id === activeId) || chats[0]!;

  function handleNewChat() {
    const id = `chat-${Date.now()}`;
    setChats((prev) => [
      {
        id,
        title: "New Study Session",
        subject: "Biology",
        messages: [
          {
            id: `init-${id}`,
            role: "assistant",
            content: "Started a fresh Guru AI session (Demo Adapter). Pick a subject and ask your question!",
          },
        ],
      },
      ...prev,
    ]);
    setActiveId(id);
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt || loading) return;
    setInput("");
    setLoading(true);

    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? {
              ...c,
              title: c.messages.length <= 1 ? prompt.slice(0, 32) : c.title,
              messages: [...c.messages, { id: `u-${Date.now()}`, role: "user", content: prompt }],
            }
          : c
      )
    );

    let reply = `[Demo Mode • ${activeChat.subject}] Step-by-step guide for "${prompt}":\n1. Recall the governing formula/NCERT principle.\n2. Substitute known quantities with SI units.\n3. Verify extreme cases before selecting your MCQ option.`;

    try {
      const res = await webApi.guruAi.ask({ subject: activeChat.subject, prompt });
      reply = res.data.messages[res.data.messages.length - 1]?.content || reply;
    } catch {
      // Keep demo fallback reply
    }

    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? { ...c, messages: [...c.messages, { id: `a-${Date.now()}`, role: "assistant", content: reply }] }
          : c
      )
    );
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar */}
      <div className="lg:col-span-4 glass-card rounded-3xl p-5 space-y-4 h-fit">
        <div className="flex items-center gap-3">
          <GuruAi2DCharacter thinking={loading} />
          <div>
            <span className="rounded-full bg-[#FFD447] px-2.5 py-0.5 text-[10px] font-extrabold text-[#363C7A]">
              DEMO ADAPTER
            </span>
            <h1 className="text-xl font-extrabold text-[#101828] mt-1">Guru AI Tutor</h1>
          </div>
        </div>
        <button
          type="button"
          onClick={handleNewChat}
          className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#363C7A] py-2.5 text-xs font-extrabold text-white"
        >
          <Plus className="h-4 w-4" /> New Study Chat
        </button>
        <div className="space-y-2">
          {chats.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveId(c.id)}
              className={`w-full text-left rounded-2xl px-3.5 py-2.5 text-xs font-bold transition ${
                c.id === activeChat.id ? "bg-[#363C7A] text-white" : "bg-white/80 text-slate-700 hover:bg-white"
              }`}
            >
              <div className="truncate">{c.title}</div>
              <div className="text-[10px] opacity-75">{c.subject}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Pane */}
      <div className="lg:col-span-8 glass-card rounded-3xl p-6 flex flex-col h-[560px]">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="font-extrabold text-[#363C7A]">{activeChat.title}</div>
          <select
            aria-label="Subject"
            value={activeChat.subject}
            onChange={(e) =>
              setChats((prev) =>
                prev.map((c) => (c.id === activeChat.id ? { ...c, subject: e.target.value } : c))
              )
            }
            className="rounded-xl border border-[#363C7A]/20 bg-white px-3 py-1.5 text-xs font-bold text-[#363C7A]"
          >
            <option>Physics</option>
            <option>Chemistry</option>
            <option>Biology</option>
            <option>Mathematics</option>
            <option>CUET</option>
          </select>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {activeChat.messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line ${
                  m.role === "user" ? "bg-[#363C7A] text-white" : "bg-white border border-[#363C7A]/15 text-[#101828]"
                }`}
              >
                {m.content}
                {m.role === "assistant" && (
                  <div className="mt-2 flex items-center justify-end gap-3 text-[11px] text-[#363C7A] font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(m.content);
                        setCopiedId(m.id);
                        setTimeout(() => setCopiedId(null), 1400);
                      }}
                      className="inline-flex items-center gap-1"
                    >
                      {copiedId === m.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {copiedId === m.id ? "Copied" : "Copy"}
                    </button>
                    <span className="inline-flex items-center gap-1 opacity-75">
                      <ThumbsUp className="h-3 w-3" /> Helpful
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="pt-3 border-t border-slate-200 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Guru AI anything about NEET, IIT-JEE, CUET or Boards..."
            className="flex-1 rounded-xl border border-[#363C7A]/25 bg-white px-4 py-3 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-[#363C7A] px-5 py-3 text-white font-bold hover:bg-[#242856]"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
