"use client";

import React, { useState } from "react";
import { Paperclip, Send, ShieldCheck } from "lucide-react";
import { getSavedSession, webApi } from "../../lib/webClient";
import { useSiteContent } from "../../components/SiteContentProvider";

export default function GuruConnectPage() {
  const { faculty: FACULTY } = useSiteContent();
  const [selectedFacultyId, setSelectedFacultyId] = useState((FACULTY[2] ?? FACULTY[0])?.id ?? "");
  const [messages, setMessages] = useState([
    {
      id: "m1",
      sender: "Student",
      text: "Sir, in SN1 reactions when does 1,2-hydride shift occur?",
      mine: true,
    },
    {
      id: "m2",
      sender: "Mr. Razi Akhtar",
      text: "Whenever shifting converts a less stable 2° carbocation into a more stable 3° or resonance-stabilized carbocation.",
      mine: false,
    },
  ]);
  const [input, setInput] = useState("");
  const [attachment, setAttachment] = useState("");

  const activeFaculty = FACULTY.find((f) => f.id === selectedFacultyId) || FACULTY[0]!;

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: `m-${Date.now()}`, sender: "You", text: attachment ? `${text} [Attachment: ${attachment}]` : text, mine: true },
    ]);
    setAttachment("");

    if (getSavedSession()) {
      try {
        await webApi.connect.send({ facultyId: selectedFacultyId, content: text, attachmentName: attachment || undefined });
      } catch {
        // Optimistic demo fallback
      }
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-4 glass-card rounded-3xl p-5 space-y-3">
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

      <div className="lg:col-span-8 glass-card rounded-3xl p-6 flex flex-col h-[540px]">
        <div className="pb-3 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div className="font-extrabold text-[#01202B]">{activeFaculty.name}</div>
            <div className="text-xs text-[#1E7330] font-semibold">
              {activeFaculty.subject} • {activeFaculty.availability}
            </div>
          </div>
          <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-[11px] font-bold">
            Secure Messaging
          </span>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.mine ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  m.mine ? "bg-[#2E9E44] text-white" : "bg-white border border-[#2E9E44]/15"
                }`}
              >
                <div className="text-[10px] font-bold opacity-75 mb-1">{m.sender}</div>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="pt-3 border-t border-slate-200 space-y-2">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Message ${activeFaculty.name} about your doubt...`}
              className="min-w-0 flex-1 rounded-xl border border-[#2E9E44]/25 bg-white px-3 sm:px-4 py-2.5 text-sm"
            />
            <button
              type="button"
              onClick={() => setAttachment("doubt-screenshot.png")}
              title="Attach sample file"
              className="shrink-0 rounded-xl border border-[#2E9E44]/25 bg-white px-3 text-[#1E7330]"
            >
              <Paperclip className="h-4 w-4" />
            </button>
            <button type="submit" aria-label="Send" className="shrink-0 rounded-xl bg-[#2E9E44] px-4 sm:px-5 text-white font-bold">
              <Send className="h-4 w-4" />
            </button>
          </div>
          {attachment && <div className="text-[11px] text-[#1E7330] font-semibold">Attached: {attachment}</div>}
        </form>
      </div>
    </div>
  );
}
