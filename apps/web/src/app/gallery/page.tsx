"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

const GALLERY_ITEMS = [
  {
    id: "g-1",
    title: "The Hind Guru Academy — Campus & Leadership",
    category: "Campus",
    src: "https://thehindguru.com/images/about/about.jpg",
    caption: `Director ${HIND_GURU_SITE_DATA.brand.director} & Academic Excellence at Okhla, New Delhi`,
  },
  {
    id: "g-2",
    title: "Achievement & Rankers Showcase",
    category: "Results",
    src: "https://thehindguru.com/images/achievement-cover.jpg",
    caption: "Celebrating student dedication across NEET-UG & IIT-JEE",
  },
  {
    id: "g-3",
    title: "NEET-UG Medical Entrance Highlight",
    category: "Programs",
    src: "https://thehindguru.com/images/neet.jpg",
    caption: "Four-Year, Two-Year, One-Year & Crash Course for Medical Aspirants",
  },
  {
    id: "g-4",
    title: "IIT-JEE Mains & Advanced Track",
    category: "Programs",
    src: "https://thehindguru.com/images/iit-jee.jpg",
    caption: "Physics, Chemistry & Mathematics Mastery in Jamia Nagar, Delhi",
  },
  {
    id: "g-5",
    title: "Foundation Batch (Class 8th, 9th & 10th)",
    category: "Programs",
    src: "https://thehindguru.com/images/9th-10th.jpg",
    caption: "Early Olympiad, NTSE, AMU & JMI Entrance Preparation",
  },
  {
    id: "g-6",
    title: "CUET & CLAT Coaching Program",
    category: "Programs",
    src: "https://thehindguru.com/images/cuet-clat.jpg",
    caption: "Top Central Universities & 22 National Law Universities Prep",
  },
  {
    id: "g-7",
    title: "UPSC Civil Services Foundation",
    category: "Programs",
    src: "https://thehindguru.com/images/upsc.jpg",
    caption: "GS + CSAT Integrated Civil Services Mentorship",
  },
  {
    id: "g-8",
    title: "Hamdard & Medical Entrance Achievers Banner",
    category: "Results",
    src: "https://thehindguru.com/images/1.jpg",
    caption: "Featured Banner from thehindguru.com",
  },
  {
    id: "g-9",
    title: "All India Rankers & Scholarship Program",
    category: "Results",
    src: "https://thehindguru.com/images/2.jpg",
    caption: "Up to 90% Scholarships on Qualifying",
  },
  {
    id: "g-10",
    title: "AMU & Jamia Entrance Batch",
    category: "Campus",
    src: "https://thehindguru.com/images/3.jpg",
    caption: "Dedicated Coaching for AMU & JMI Admissions",
  },
  {
    id: "g-11",
    title: "Maths Olympiad & Analytical Training",
    category: "Campus",
    src: "https://thehindguru.com/images/4.jpg",
    caption: "Building Problem-Solving Foundations Early",
  },
  {
    id: "g-12",
    title: "Okhla & Shamli Coaching Campus",
    category: "Campus",
    src: "https://thehindguru.com/images/5.jpg",
    caption: "Spacious Classrooms, Safe Environment & 1000+ Book Library",
  },
];

export default function PhotoGalleryPage() {
  const [filter, setFilter] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visible = filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="glass-indigo rounded-3xl p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="rounded-full bg-[#FFD447] px-3 py-1 text-xs font-extrabold text-[#363C7A]">
            THEHINDGURU.COM • PHOTO GALLERY
          </span>
          <h1 className="text-3xl font-extrabold mt-2">Campus, Programs & Achievers Gallery</h1>
          <p className="text-sm text-white/80 mt-1">
            Official campus visuals, course banners & highlights from The Hind Guru Academy.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", "Campus", "Programs", "Results"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                filter === cat ? "bg-[#FFD447] text-[#363C7A]" : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="group card-3d shimmer-card rounded-[28px] p-3 text-left flex flex-col gap-3"
          >
            <div className="relative rounded-2xl aspect-[16/10] bg-[#363C7A] overflow-hidden flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(54,60,122,0.4)]">
              <img
                src={item.src}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover blur-2xl opacity-55 scale-125"
              />
              <img
                src={item.src}
                alt={item.title}
                className="relative z-10 h-full w-full object-contain group-hover:scale-105 transition duration-500"
              />
              <span className="absolute z-20 top-2.5 left-2.5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-extrabold text-[#363C7A] shadow">
                {item.category}
              </span>
              <span className="absolute z-20 top-2.5 right-2.5 h-8 w-8 rounded-full bg-[#363C7A]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <Maximize2 className="h-4 w-4" />
              </span>
            </div>
            <div className="px-2 pb-1.5 space-y-1">
              <h2 className="font-extrabold text-base text-[#162230]">{item.title}</h2>
              <p className="text-xs text-[#667085]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxIdx !== null && visible[lightboxIdx] && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-3xl w-full bg-white/95 overflow-hidden relative">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full bg-[#363C7A] text-white flex items-center justify-center"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-[60vh] bg-[#242856] flex items-center justify-center">
              <img
                src={visible[lightboxIdx]!.src}
                alt={visible[lightboxIdx]!.title}
                className="max-h-full max-w-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + visible.length) % visible.length)}
                className="absolute left-3 h-10 w-10 rounded-full bg-white/85 text-[#363C7A] flex items-center justify-center shadow-lg"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % visible.length)}
                className="absolute right-3 h-10 w-10 rounded-full bg-white/85 text-[#363C7A] flex items-center justify-center shadow-lg"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5">
              <div className="text-xs font-bold text-[#363C7A]">{visible[lightboxIdx]!.category}</div>
              <div className="font-extrabold text-lg text-[#101828]">{visible[lightboxIdx]!.title}</div>
              <p className="text-xs text-slate-600 mt-1">{visible[lightboxIdx]!.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
