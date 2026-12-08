"use client";

import React, { useState } from "react";
import { Bell, Clock, Video, X } from "lucide-react";
import { FALLBACK_LIVE_CLASSES } from "../../lib/webClient";
import { PageHero } from "../../components/PageHero";

export default function LiveClassesPage() {
  const [reminded, setReminded] = useState<string[]>([]);
  const [activeStream, setActiveStream] = useState<string | null>(null);

  return (
    <>
    <PageHero
      crumb="Live Classes"
      eyebrow="Live & Recorded Schedule"
      title="Daily Live Classes"
      description="Interactive live sessions with recordings available after every class."
    />
    <div className="container-page py-10 sm:py-14 space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FALLBACK_LIVE_CLASSES.map((cls) => {
          const isReminded = reminded.includes(cls.id);
          return (
            <div key={cls.id} className="glass-card rounded-3xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span
                    className={`px-3 py-1 rounded-full ${
                      cls.status === "LIVE" ? "bg-rose-500 text-white" : "bg-[#2E9E44]/10 text-[#1E7330]"
                    }`}
                  >
                    {cls.status}
                  </span>
                  <span className="text-[#1E7330]">{cls.subject}</span>
                </div>
                <h2 className="text-lg font-extrabold text-[#01202B]">{cls.title}</h2>
                <p className="text-xs text-slate-600">{cls.topic}</p>
                <div className="text-xs font-bold text-[#1E7330]">{cls.facultyName}</div>
                <div className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {cls.startsAt} ({cls.durationMinutes} min)
                </div>
              </div>

              <div className="flex gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveStream(cls.title)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2E9E44] py-2.5 text-xs font-bold text-white"
                >
                  <Video className="h-3.5 w-3.5 text-[#FFD447]" /> Join Class
                </button>
                <button
                  type="button"
                  onClick={() => setReminded((prev) => (isReminded ? prev : [...prev, cls.id]))}
                  className="rounded-xl border border-[#2E9E44]/25 px-3 py-2 text-xs font-bold text-[#1E7330]"
                >
                  <Bell className="h-4 w-4 inline mr-1" />
                  {isReminded ? "Set" : "Remind"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {activeStream && (
        <div onClick={() => setActiveStream(null)} className="fixed inset-0 z-[80] bg-black/60 flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" className="glass-card rounded-3xl max-w-lg w-full p-6 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-[#1E7330]">Interactive Live Classroom</h3>
              <button type="button" onClick={() => setActiveStream(null)} aria-label="Close" className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#2E9E44] text-white p-7 text-center space-y-3">
              <Video className="h-10 w-10 text-[#FFD447] mx-auto animate-pulse" />
              <div className="font-bold text-base">{activeStream}</div>
              <p className="text-xs text-white/85 leading-relaxed">
                Classroom session active for enrolled batches. Ask live doubts in Guru Connect or reserve a 1-on-1 faculty slot in Quick Meet.
              </p>
              <a
                href="/guru-connect"
                className="inline-block rounded-full bg-[#FFD447] px-5 py-2 text-xs font-extrabold text-[#1E7330]"
              >
                Open Live Doubt Chat
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
