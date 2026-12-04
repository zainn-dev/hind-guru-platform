"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Heart,
  MessageCircle,
  Pause,
  Play,
  Send,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

interface ReelItem {
  id: string;
  title: string;
  handle: string;
  faculty: string;
  subject: string;
  tag: string;
  caption: string;
  thumbnail: string;
  accentGradient: string;
  formula: string;
  likes: number;
  comments: string[];
  youtubeUrl: string;
}

const INITIAL_REELS: ReelItem[] = [
  {
    id: "reel-1",
    title: "The Hind Guru Academy — Official Campus Tour & Vision",
    handle: "@thehindguruacademy",
    faculty: "Mr. Noor Nawaz Khan & Faculty Team",
    subject: "Academy Intro",
    tag: "OFFICIAL",
    caption: "Inside The Hind Guru Academy (Okhla, New Delhi) — Learn. Practice. Achieve. Up to 90% Scholarships!",
    thumbnail: "https://thehindguru.com/images/about/about.jpg",
    accentGradient: "from-[#363C7A] via-[#242856] to-[#064A91]",
    formula: "100+ Years Collective Faculty Experience",
    likes: 842,
    comments: ["Best NEET & JEE environment in Jamia Nagar!", "Alhamdulillah, amazing teachers."],
    youtubeUrl: HIND_GURU_SITE_DATA.brand.youtubeIntroUrl,
  },
  {
    id: "reel-2",
    title: "60-Sec Carbocation Stability & Hyperconjugation",
    handle: "@razi_akhtar_chem",
    faculty: "Mr. Razi Akhtar (M.Tech JMI • 13 Yrs)",
    subject: "Organic Chemistry",
    tag: "NEET / JEE",
    caption: "Count α-hydrogens next to sp² carbon in 3 seconds! 3° > 2° > 1° > CH₃⁺ #OrganicChemistry",
    thumbnail: "https://thehindguru.com/images/teachers/3.jpg",
    accentGradient: "from-[#363C7A] via-[#4F57A6] to-[#0879CE]",
    formula: "Stability ∝ Number of α-Hydrogens (3° has 9 α-H)",
    likes: 615,
    comments: ["Crystal clear explanation sir!", "Saved for NEET revision!"],
    youtubeUrl: HIND_GURU_SITE_DATA.contact.socials.youtube,
  },
  {
    id: "reel-3",
    title: "Pulley Constraint Virtual Work Trick",
    handle: "@zameer_physics",
    faculty: "Mr. Zameer Ahmad (B.Tech • 21 Yrs)",
    subject: "Physics",
    tag: "IIT-JEE",
    caption: "Crack string-pulley acceleration problems in 10 seconds using Σ(T · a) = 0!",
    thumbnail: "https://thehindguru.com/images/teachers/2.jpg",
    accentGradient: "from-[#242856] via-[#363C7A] to-[#159BEF]",
    formula: "Σ T · a = 0  ⇒  Instant Constraint Equation",
    likes: 734,
    comments: ["Virtual work method saved me 2 mins in mock test!"],
    youtubeUrl: HIND_GURU_SITE_DATA.contact.socials.youtube,
  },
  {
    id: "reel-4",
    title: "NCERT Cardiac Cycle 0.8s Mnemonic",
    handle: "@danish_kalim_bio",
    faculty: "Mr. Danish Kalim (M.Sc Biotech • 10 Yrs)",
    subject: "NEET Biology",
    tag: "NEET-UG",
    caption: "Atrial Systole (0.1s) + Ventricular Systole (0.3s) + Joint Diastole (0.4s) = 0.8s!",
    thumbnail: "https://thehindguru.com/images/teachers/1.jpg",
    accentGradient: "from-[#363C7A] via-[#159B72]/80 to-[#242856]",
    formula: "CO = Stroke Volume (70 mL) × HR (72) ≈ 5 L/min",
    likes: 928,
    comments: ["Direct NCERT table question!", "Thank you Danish sir!"],
    youtubeUrl: HIND_GURU_SITE_DATA.contact.socials.youtube,
  },
  {
    id: "reel-5",
    title: "King's Property in Definite Integration",
    handle: "@kayamuddin_maths",
    faculty: "Mr. Kayamuddin Khan (M.Sc • 11 Yrs)",
    subject: "Mathematics",
    tag: "JEE MAINS",
    caption: "∫[a→b] f(x)dx = ∫[a→b] f(a+b-x)dx — Most repeated JEE Mains shortcut!",
    thumbnail: "https://thehindguru.com/images/teachers/5.jpg",
    accentGradient: "from-[#363C7A] via-[#242856] to-[#363C7A]",
    formula: "2I = ∫(f(x) + f(a+b-x))dx",
    likes: 519,
    comments: ["Classic JEE Advanced & Mains saver!"],
    youtubeUrl: HIND_GURU_SITE_DATA.contact.socials.youtube,
  },
];

export default function InstaVideoReelsGalleryPage() {
  const feedRef = useRef<HTMLDivElement | null>(null);
  const [reels, setReels] = useState<ReelItem[]>(INITIAL_REELS);
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [commentOpen, setCommentOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [floatingHeart, setFloatingHeart] = useState(false);

  const scrollToReel = (index: number) => {
    const clamped = Math.max(0, Math.min(reels.length - 1, index));
    setActiveIdx(clamped);
    const el = feedRef.current;
    if (el) {
      el.scrollTo({ top: clamped * el.clientHeight, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const el = feedRef.current;
    if (!el || el.clientHeight === 0) return;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    if (idx !== activeIdx && idx >= 0 && idx < reels.length) {
      setActiveIdx(idx);
    }
  };

  const toggleLike = (id: string) => {
    const already = likedIds.includes(id);
    setLikedIds((prev) => (already ? prev.filter((x) => x !== id) : [...prev, id]));
    setReels((prev) =>
      prev.map((r) => (r.id === id ? { ...r, likes: r.likes + (already ? -1 : 1) } : r))
    );
    if (!already) {
      setFloatingHeart(true);
      setTimeout(() => setFloatingHeart(false), 700);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const current = reels[activeIdx];
    if (!current) return;
    setReels((prev) =>
      prev.map((r) => (r.id === current.id ? { ...r, comments: [commentText.trim(), ...r.comments] } : r))
    );
    setCommentText("");
  };

  const currentReel = reels[activeIdx] || reels[0]!;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Info & Reel Playlist (Desktop) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="glass-card rounded-3xl p-6 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#363C7A] px-3 py-1 text-[11px] font-extrabold text-[#FFD447]">
              <Sparkles className="h-3.5 w-3.5" /> INSTA REELS VIDEO GALLERY
            </span>
            <h1 className="text-3xl font-extrabold text-[#101828]">Hind Guru Video Reels</h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Swipe or scroll vertically through Instagram Reels-style concept hacks, campus highlights & faculty tips from The Hind Guru Academy.
            </p>
            <a
              href={HIND_GURU_SITE_DATA.contact.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#363C7A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#242856]"
            >
              Official YouTube Channel <ExternalLink className="h-3.5 w-3.5 text-[#FFD447]" />
            </a>
          </div>

          {/* Quick Jump Playlist */}
          <div className="hidden lg:block glass-card rounded-3xl p-5 space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#363C7A] mb-2">
              Up Next in Reels Feed
            </div>
            {reels.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                onClick={() => scrollToReel(idx)}
                className={`w-full flex items-center gap-3 rounded-2xl p-2.5 text-left transition ${
                  idx === activeIdx ? "bg-[#363C7A] text-white shadow-md" : "bg-white/75 hover:bg-white"
                }`}
              >
                <img src={r.thumbnail} alt={r.title} className="h-11 w-11 rounded-xl object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-extrabold truncate">{r.title}</div>
                  <div className="text-[11px] opacity-75 truncate">
                    {r.subject} • {r.handle}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Center-Right: Authentic Vertical 9:16 Insta Reels Feed */}
        <div className="lg:col-span-7 flex items-center justify-center gap-4">
          <div className="relative w-full max-w-[400px] h-[76vh] min-h-[540px] max-h-[760px] rounded-[34px] border-[5px] border-[#363C7A] bg-[#242856] shadow-[0_24px_60px_-12px_rgba(54,60,122,0.55)] overflow-hidden">
            <div
              ref={feedRef}
              onScroll={handleScroll}
              className="h-full w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar"
            >
              {reels.map((reel, idx) => {
                const isLiked = likedIds.includes(reel.id);
                const isSaved = savedIds.includes(reel.id);
                return (
                  <div
                    key={reel.id}
                    onDoubleClick={() => toggleLike(reel.id)}
                    className={`relative h-full w-full snap-start snap-always bg-gradient-to-b ${reel.accentGradient} text-white select-none overflow-hidden`}
                  >
                    {/* Background Faculty / Campus Visual */}
                    <img
                      src={reel.thumbnail}
                      alt={reel.title}
                      className="absolute inset-0 h-full w-full object-cover opacity-55"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16193B] via-[#363C7A]/25 to-black/45" />

                    {/* Top Animated Reel Progress Bars */}
                    <div className="absolute top-3 left-4 right-4 z-20 flex gap-1.5">
                      {reels.map((r, rIdx) => (
                        <div key={r.id} className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
                          {rIdx === activeIdx && playing ? (
                            <motion.div
                              initial={{ width: "0%" }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                              className="h-full bg-[#FFD447]"
                            />
                          ) : (
                            <div className={`h-full ${rIdx < activeIdx ? "w-full bg-white" : "w-0"}`} />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Top Header */}
                    <div className="absolute top-7 left-4 right-4 z-20 flex items-center justify-between">
                      <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-[11px] font-extrabold text-[#FFD447]">
                        Reels • {reel.tag}
                      </span>
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        aria-label="Toggle sound"
                        className="h-9 w-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center"
                      >
                        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>
                    </div>

                    {/* Center Animated 2D Chalkboard Formula Card & Play Toggle */}
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="absolute inset-0 z-10 flex flex-col items-center justify-center px-8 text-center"
                    >
                      <motion.div
                        animate={playing ? { y: [0, -6, 0], scale: [1, 1.02, 1] } : { scale: 0.96 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="rounded-3xl bg-white/15 backdrop-blur-xl border border-white/30 px-5 py-4 shadow-2xl mb-4"
                      >
                        <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#FFD447]">
                          {reel.subject} KEY CONCEPT
                        </div>
                        <div className="text-sm sm:text-base font-extrabold mt-1">{reel.formula}</div>
                      </motion.div>

                      <div className="h-14 w-14 rounded-full bg-black/40 backdrop-blur-md border border-white/30 flex items-center justify-center">
                        {playing ? (
                          <Pause className="h-6 w-6 text-white" />
                        ) : (
                          <Play className="h-6 w-6 text-[#FFD447] fill-[#FFD447]" />
                        )}
                      </div>
                    </button>

                    {/* Double-tap Floating Heart */}
                    {floatingHeart && idx === activeIdx && (
                      <motion.div
                        initial={{ scale: 0.4, opacity: 1 }}
                        animate={{ scale: 1.8, opacity: 0 }}
                        transition={{ duration: 0.65 }}
                        className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                      >
                        <Heart className="h-20 w-20 text-[#FFD447] fill-[#FFD447]" />
                      </motion.div>
                    )}

                    {/* Right-Side Insta Action Bar */}
                    <div className="absolute right-3 bottom-24 z-20 flex flex-col items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleLike(reel.id)}
                        className="flex flex-col items-center gap-1 text-xs font-bold"
                      >
                        <div className="h-11 w-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
                          <Heart className={`h-5 w-5 ${isLiked ? "text-rose-500 fill-rose-500" : "text-white"}`} />
                        </div>
                        <span>{reel.likes}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCommentOpen(true)}
                        className="flex flex-col items-center gap-1 text-xs font-bold"
                      >
                        <div className="h-11 w-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
                          <MessageCircle className="h-5 w-5" />
                        </div>
                        <span>{reel.comments.length}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setSavedIds((prev) =>
                            isSaved ? prev.filter((x) => x !== reel.id) : [...prev, reel.id]
                          )
                        }
                        className="flex flex-col items-center gap-1 text-xs font-bold"
                      >
                        <div className="h-11 w-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
                          <Bookmark className={`h-5 w-5 ${isSaved ? "text-[#FFD447] fill-[#FFD447]" : "text-white"}`} />
                        </div>
                        <span>{isSaved ? "Saved" : "Save"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => navigator.clipboard?.writeText(window.location.href)}
                        className="flex flex-col items-center gap-1 text-xs font-bold"
                      >
                        <div className="h-11 w-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
                          <Share2 className="h-5 w-5" />
                        </div>
                        <span>Share</span>
                      </button>
                    </div>

                    {/* Bottom Caption Overlay */}
                    <div className="absolute bottom-4 left-4 right-16 z-20 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={reel.thumbnail}
                          alt={reel.faculty}
                          className="h-9 w-9 rounded-full object-cover border-2 border-[#FFD447]"
                        />
                        <div>
                          <div className="text-xs font-extrabold">{reel.handle}</div>
                          <div className="text-[11px] text-[#FFD447] font-semibold">{reel.faculty}</div>
                        </div>
                      </div>
                      <p className="text-xs text-white/95 leading-snug">{reel.caption}</p>
                      <div className="flex gap-2">
                        <a
                          href={reel.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg bg-white/20 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold hover:bg-[#FFD447] hover:text-[#363C7A]"
                        >
                          Watch on YouTube
                        </a>
                        <Link
                          href="/courses"
                          className="rounded-lg bg-[#FFD447] text-[#363C7A] px-2.5 py-1 text-[10px] font-extrabold"
                        >
                          Explore Batch
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Comment Sheet Drawer */}
            {commentOpen && (
              <div className="absolute inset-x-0 bottom-0 z-30 rounded-t-3xl bg-white text-[#101828] p-5 space-y-3 shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-[#363C7A]">
                    Reel Comments ({currentReel.comments.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setCommentOpen(false)}
                    className="text-xs font-bold text-slate-500"
                  >
                    Close
                  </button>
                </div>
                <div className="max-h-36 overflow-y-auto space-y-2">
                  {currentReel.comments.map((c, i) => (
                    <div key={i} className="rounded-xl bg-[#F4F7FF] px-3 py-2 text-xs font-medium">
                      {c}
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddComment} className="flex gap-2">
                  <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 rounded-xl border border-[#363C7A]/25 px-3 py-2 text-xs"
                  />
                  <button type="submit" className="rounded-xl bg-[#363C7A] px-3 text-white">
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Up/Down Desktop Navigation Controls */}
          <div className="hidden sm:flex flex-col gap-3">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => scrollToReel(activeIdx - 1)}
              aria-label="Previous reel"
              className="h-11 w-11 rounded-full glass-card flex items-center justify-center text-[#363C7A] disabled:opacity-35 hover:bg-white"
            >
              <ChevronUp className="h-5 w-5" />
            </button>
            <div className="text-center text-xs font-extrabold text-[#363C7A]">
              {activeIdx + 1}/{reels.length}
            </div>
            <button
              type="button"
              disabled={activeIdx === reels.length - 1}
              onClick={() => scrollToReel(activeIdx + 1)}
              aria-label="Next reel"
              className="h-11 w-11 rounded-full glass-card flex items-center justify-center text-[#363C7A] disabled:opacity-35 hover:bg-white"
            >
              <ChevronDown className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
