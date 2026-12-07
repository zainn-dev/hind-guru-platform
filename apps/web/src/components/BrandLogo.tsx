"use client";

import React, { useState } from "react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

export function BrandLogo({
  white = false,
  className = "h-10 w-auto",
}: {
  white?: boolean;
  className?: string;
}) {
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
    <div className="inline-flex items-center gap-2 sm:gap-2.5 select-none">
      {failed ? (
        <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl font-extrabold shadow-md bg-[#2E9E44] text-[#FFD447] text-sm">
          HG
        </div>
      ) : (
        <div className="relative h-8 sm:h-10 w-[44px] sm:w-[54px] overflow-hidden shrink-0">
          {/* Official banyan tree mark from logo-white.png (x: 0..38px of 150px width) */}
          <img
            src={HIND_GURU_SITE_DATA.brand.logoWhiteUrl}
            alt="The Hind Guru Academy Emblem"
            className="h-8 sm:h-10 w-auto max-w-none object-left"
            onError={() => setFailed(true)}
          />
        </div>
      )}
      <div className="flex flex-col leading-none">
        <span className="text-[14px] sm:text-[18px] font-extrabold tracking-tight text-[#1E7330] whitespace-nowrap">
          THE HIND GURU
        </span>
        <span className="text-[8.5px] sm:text-[10px] font-extrabold tracking-[0.26em] text-[#45A834] uppercase mt-0.5 whitespace-nowrap">
          ACADEMY
        </span>
      </div>
    </div>
  );
}
