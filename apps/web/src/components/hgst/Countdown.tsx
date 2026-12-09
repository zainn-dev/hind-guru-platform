"use client";

import React, { useEffect, useState } from "react";
import { istInstant } from "../../lib/schemas";

/** Days / hours / minutes / seconds until the HGST exam (date entered in India time). */
export function Countdown({ examDate, tone = "light" }: { examDate: string; tone?: "light" | "dark" }) {
  const target = istInstant(examDate).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const left = now === null ? null : Math.max(0, target - now);
  if (left === 0) {
    return <p className={`text-[15px] font-semibold ${tone === "dark" ? "text-white" : "text-[#1E7330]"}`}>The exam has started — best of luck!</p>;
  }
  const parts: Array<[string, number | null]> = [
    ["Days", left === null ? null : Math.floor(left / 864e5)],
    ["Hours", left === null ? null : Math.floor(left / 36e5) % 24],
    ["Mins", left === null ? null : Math.floor(left / 6e4) % 60],
    ["Secs", left === null ? null : Math.floor(left / 1e3) % 60],
  ];

  return (
    <div className="flex gap-2 sm:gap-3" role="timer" aria-label="Time left until the HGST exam">
      {parts.map(([label, v]) => (
        <div
          key={label}
          className={`w-[62px] rounded-xl py-2 text-center sm:w-[72px] ${tone === "dark" ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-white text-[#01202B] ring-1 ring-slate-200"}`}
        >
          <div className="text-[22px] font-semibold tabular-nums leading-tight sm:text-[26px]">{v === null ? "--" : String(v).padStart(2, "0")}</div>
          <div className={`text-[11px] ${tone === "dark" ? "text-white/75" : "text-slate-500"}`}>{label}</div>
        </div>
      ))}
    </div>
  );
}
