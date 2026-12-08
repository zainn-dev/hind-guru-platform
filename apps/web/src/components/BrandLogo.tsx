"use client";

import React, { useState } from "react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

export function BrandLogo({
  white = false,
  className = "h-10 w-auto",
  size = "md",
}: {
  white?: boolean;
  className?: string;
  size?: "sm" | "md";
}) {
  const sm = size === "sm";
  const [failed, setFailed] = useState(false);

  if (white) {
    if (failed) {
      return (
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl font-extrabold shadow-md bg-white text-[#1E7330]">
            HG
          </div>
          <div className="leading-tight">
            <div className="text-base font-extrabold tracking-tight text-white">
              THE HIND GURU
            </div>
            <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#FFD447]">
              Academy
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-center gap-2.5">
        <img
          src={HIND_GURU_SITE_DATA.brand.logoWhiteUrl}
          alt="The Hind Guru Academy Logo"
          className={`${className} object-contain`}
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${sm ? "gap-1.5" : "gap-2 sm:gap-2.5"}`}>
      {failed ? (
        <div
          className={`flex items-center justify-center rounded-xl font-extrabold bg-[#2E9E44] text-[#FFD447] ${
            sm ? "h-7 w-7 text-[10px]" : "h-9 w-9 sm:h-10 sm:w-10 text-sm"
          }`}
        >
          HG
        </div>
      ) : (
        <div className={`relative overflow-hidden shrink-0 ${sm ? "h-7 w-[38px]" : "h-8 sm:h-10 w-[44px] sm:w-[54px]"}`}>
          {/* Banyan tree mark: left 38px of the 150×29 logo-white.png sprite */}
          <img
            src={HIND_GURU_SITE_DATA.brand.logoWhiteUrl}
            alt="The Hind Guru Academy"
            className={`w-auto max-w-none object-left ${sm ? "h-7" : "h-8 sm:h-10"}`}
            onError={() => setFailed(true)}
          />
        </div>
      )}
      <div className="flex flex-col leading-none text-left">
        <span
          className={`font-extrabold tracking-tight text-[#1E7330] whitespace-nowrap ${
            sm ? "text-[13px]" : "text-[15px] sm:text-[18px]"
          }`}
        >
          THE HIND GURU
        </span>
        <span
          className={`font-extrabold uppercase text-[#45A834] mt-0.5 whitespace-nowrap ${
            sm ? "text-[7.5px] tracking-[0.3em]" : "text-[8.5px] sm:text-[10px] tracking-[0.3em]"
          }`}
        >
          ACADEMY
        </span>
      </div>
    </div>
  );
}
