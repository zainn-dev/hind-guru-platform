"use client";

import React, { useState } from "react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

export function BrandLogo({ white = false, className = "h-10 w-auto" }: { white?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false);
  const src = white ? HIND_GURU_SITE_DATA.brand.logoWhiteUrl : HIND_GURU_SITE_DATA.brand.logoUrl;

  if (failed) {
    return (
      <div className="flex items-center gap-2.5">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl font-extrabold shadow-md ${
            white ? "bg-white text-[#363C7A]" : "bg-[#363C7A] text-[#FFD447]"
          }`}
        >
          HG
        </div>
        <div className="leading-tight">
          <div className={`text-sm font-extrabold tracking-tight ${white ? "text-white" : "text-[#363C7A]"}`}>
            THE HIND GURU
          </div>
          <div className={`text-[10px] font-semibold tracking-widest uppercase ${white ? "text-white/80" : "text-slate-500"}`}>
            Academy • New Delhi
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      {/* Official Logo URL from https://thehindguru.com/images/logo.png */}
      <img
        src={src}
        alt="The Hind Guru Academy Logo"
        className={`${className} object-contain rounded-lg`}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
