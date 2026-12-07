"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bookmark, Heart, Pause, Play, Share2 } from "lucide-react";
import { FALLBACK_SHORTS, webApi } from "../../lib/webClient";

export default function GuruShortsPage() {
  const [shorts, setShorts] = useState(FALLBACK_SHORTS);
  const [filter, setFilter] = useState("ALL");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const list = filter === "ALL" ? shorts : shorts.filter((s) => s.category === filter);

  async function handleLike(id: string) {
    setShorts((prev) => prev.map((s) => (s.id === id ? { ...s, likes: s.likes + 1 } : s)));
    try {
      await webApi.shorts.toggleLike(id);
    } catch {
      // Optimistic demo like
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="glass-card rounded-3xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold text-[#1E7330] uppercase">GURU SHORTS • CONCEPT BITES</span>
          <h1 className="text-3xl font-extrabold text-[#101828] mt-1">60-Second Concept Boosters</h1>
        </div>
        <div className="flex gap-2">
          {["ALL", "NEET", "IIT_JEE"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold ${
                filter === cat ? "bg-[#2E9E44] text-white" : "bg-white text-[#1E7330]"
              }`}
            >
              {cat === "ALL" ? "All" : cat.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {list.map((s) => {
          const playing = playingId === s.id;
          const saved = savedIds.includes(s.id);
          return (
            <div key={s.id} className="glass-card rounded-3xl overflow-hidden flex flex-col">
              <div className="relative h-96 bg-[#2E9E44] text-white">
                <img src={s.thumbnailUrl} alt={s.title} className="h-full w-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E7330] via-transparent to-black/20" />
                <div className="absolute top-3 left-3 rounded-full bg-black/40 px-3 py-1 text-[11px] font-bold">
                  {s.subject} • {s.durationSeconds}s
                </div>
                <button
                  type="button"
                  onClick={() => setPlayingId(playing ? null : s.id)}
                  className="absolute inset-0 m-auto h-14 w-14 rounded-full bg-[#FFD447] text-[#1E7330] flex items-center justify-center shadow-2xl"
                >
                  {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 fill-[#1E7330]" />}
                </button>
                {playing && (
                  <div className="absolute top-12 left-3 right-3 rounded-xl bg-black/60 p-2.5 text-[11px]">
                    ▶ Playing Concept Reel: {s.caption}
                  </div>
                )}
                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <div className="font-extrabold text-sm">{s.title}</div>
                  <Link href={`/faculty/${s.facultyId}`} className="text-xs text-[#FFD447] hover:underline">
                    {s.facultyName}
                  </Link>
                </div>
              </div>
              <div className="p-3.5 flex items-center justify-between text-xs font-bold text-[#1E7330]">
                <button type="button" onClick={() => void handleLike(s.id)} className="inline-flex items-center gap-1">
                  <Heart className="h-4 w-4 text-rose-500" /> {s.likes}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSavedIds((prev) => (saved ? prev.filter((id) => id !== s.id) : [...prev, s.id]))
                  }
                  className="inline-flex items-center gap-1"
                >
                  <Bookmark className={`h-4 w-4 ${saved ? "fill-[#1E7330]" : ""}`} /> {saved ? "Saved" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(window.location.href)}
                  className="inline-flex items-center gap-1"
                >
                  <Share2 className="h-4 w-4" /> Share
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
