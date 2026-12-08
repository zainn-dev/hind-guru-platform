"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Clock, RotateCcw, X } from "lucide-react";

type Q = { subject: string; q: string; options: string[]; answer: number; why: string };
type Track = "NEET" | "JEE" | "FOUNDATION";

const TRACKS: Array<{ id: Track; label: string }> = [
  { id: "NEET", label: "NEET" },
  { id: "JEE", label: "IIT-JEE" },
  { id: "FOUNDATION", label: "Class 8–10" },
];

const POOL: Record<Track, Q[]> = {
  NEET: [
    { subject: "Biology", q: "Which cell organelle is known as the 'suicidal bag' of the cell?", options: ["Ribosome", "Lysosome", "Golgi body", "Mitochondrion"], answer: 1, why: "Lysosomes hold hydrolytic enzymes; if they burst, the enzymes digest the cell itself." },
    { subject: "Biology", q: "The natural pacemaker of the human heart is the:", options: ["AV node", "Bundle of His", "SA node", "Purkinje fibres"], answer: 2, why: "The sino-atrial (SA) node generates the impulses that set the heart's rhythm." },
    { subject: "Biology", q: "In which phase of mitosis do chromosomes line up at the equatorial plate?", options: ["Prophase", "Metaphase", "Anaphase", "Telophase"], answer: 1, why: "At metaphase, spindle fibres align all chromosomes on the metaphase plate." },
    { subject: "Biology", q: "Insulin is secreted by which cells of the pancreas?", options: ["α-cells", "β-cells", "δ-cells", "Acinar cells"], answer: 1, why: "β-cells of the islets of Langerhans secrete insulin; α-cells secrete glucagon." },
    { subject: "Biology", q: "Which blood group is known as the universal donor?", options: ["A", "B", "AB", "O"], answer: 3, why: "Group O red cells carry no A or B antigens, so they are not attacked by recipient antibodies." },
    { subject: "Chemistry", q: "The hybridisation of carbon in methane (CH₄) is:", options: ["sp", "sp²", "sp³", "sp³d"], answer: 2, why: "Carbon forms four equivalent σ-bonds in a tetrahedral geometry — sp³." },
    { subject: "Chemistry", q: "Which element has the highest electronegativity?", options: ["Oxygen", "Chlorine", "Nitrogen", "Fluorine"], answer: 3, why: "Fluorine is the most electronegative element (3.98 on the Pauling scale)." },
    { subject: "Chemistry", q: "The pH of pure water at 25 °C is:", options: ["0", "7", "10", "14"], answer: 1, why: "[H⁺] = 10⁻⁷ M in neutral water at 25 °C, so pH = 7." },
    { subject: "Physics", q: "The SI unit of electric charge is the:", options: ["Ampere", "Volt", "Coulomb", "Ohm"], answer: 2, why: "Charge is measured in coulombs; 1 C = 1 A × 1 s." },
    { subject: "Physics", q: "A body in uniform circular motion has:", options: ["Zero acceleration", "Constant velocity", "Acceleration towards the centre", "Acceleration along the tangent"], answer: 2, why: "Speed is constant but direction changes, giving a centripetal acceleration v²/r." },
  ],
  JEE: [
    { subject: "Mathematics", q: "If f(x) = x³, then f′(2) equals:", options: ["6", "8", "12", "4"], answer: 2, why: "f′(x) = 3x², so f′(2) = 3 × 4 = 12." },
    { subject: "Mathematics", q: "The value of ∫₀^π sin x dx is:", options: ["0", "1", "2", "π"], answer: 2, why: "[−cos x]₀^π = −(−1) − (−1) = 2." },
    { subject: "Mathematics", q: "Number of distinct arrangements of the letters of LEVEL:", options: ["120", "60", "30", "20"], answer: 2, why: "5! / (2! · 2!) = 120 / 4 = 30, since L and E each repeat twice." },
    { subject: "Mathematics", q: "If z = 1 + i, then |z|² equals:", options: ["1", "2", "√2", "4"], answer: 1, why: "|z|² = 1² + 1² = 2." },
    { subject: "Mathematics", q: "The sum of the first 20 natural numbers is:", options: ["190", "200", "210", "220"], answer: 2, why: "n(n + 1)/2 = 20 × 21 / 2 = 210." },
    { subject: "Physics", q: "A ball is dropped from rest. Distance fallen in the first 2 s (g = 10 m/s²):", options: ["10 m", "20 m", "40 m", "5 m"], answer: 1, why: "s = ½gt² = ½ × 10 × 4 = 20 m." },
    { subject: "Physics", q: "The dimensional formula of Planck's constant is:", options: ["[ML²T⁻¹]", "[MLT⁻²]", "[ML²T⁻²]", "[MLT⁻¹]"], answer: 0, why: "h = E/ν → [ML²T⁻²] / [T⁻¹] = [ML²T⁻¹]." },
    { subject: "Physics", q: "Two 6 Ω resistors connected in parallel give an equivalent resistance of:", options: ["12 Ω", "6 Ω", "3 Ω", "1.5 Ω"], answer: 2, why: "R = (6 × 6) / (6 + 6) = 3 Ω." },
    { subject: "Chemistry", q: "The shape of the SF₆ molecule is:", options: ["Trigonal bipyramidal", "Square planar", "Octahedral", "Tetrahedral"], answer: 2, why: "Six bond pairs and no lone pairs around S (sp³d²) give an octahedral shape." },
    { subject: "Chemistry", q: "How many moles are present in 22 g of CO₂?", options: ["0.25", "0.5", "1", "2"], answer: 1, why: "Molar mass of CO₂ is 44 g/mol, so 22 / 44 = 0.5 mol." },
  ],
  FOUNDATION: [
    { subject: "Science", q: "The chemical formula of common salt is:", options: ["NaCl", "KCl", "NaOH", "CaCO₃"], answer: 0, why: "Common salt is sodium chloride, NaCl." },
    { subject: "Science", q: "Which gas do green plants release during photosynthesis?", options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"], answer: 2, why: "Water is split during photosynthesis and oxygen is given off." },
    { subject: "Science", q: "The image formed by a plane mirror is:", options: ["Real and inverted", "Virtual and erect", "Real and erect", "Virtual and inverted"], answer: 1, why: "A plane mirror forms a virtual, erect image of the same size, laterally inverted." },
    { subject: "Science", q: "A car covers 150 km in 3 hours. Its average speed is:", options: ["45 km/h", "50 km/h", "60 km/h", "450 km/h"], answer: 1, why: "Speed = distance / time = 150 / 3 = 50 km/h." },
    { subject: "Science", q: "The functional unit of the kidney is the:", options: ["Neuron", "Nephron", "Alveolus", "Villus"], answer: 1, why: "Each kidney has about a million nephrons that filter blood and form urine." },
    { subject: "Mathematics", q: "The HCF of 12 and 18 is:", options: ["3", "6", "9", "36"], answer: 1, why: "12 = 2² × 3, 18 = 2 × 3² → common factors 2 × 3 = 6." },
    { subject: "Mathematics", q: "The value of (−3)³ is:", options: ["9", "−9", "27", "−27"], answer: 3, why: "(−3) × (−3) × (−3) = −27; an odd power keeps the negative sign." },
    { subject: "Mathematics", q: "The discriminant of x² − 5x + 6 = 0 is:", options: ["1", "−1", "11", "49"], answer: 0, why: "D = b² − 4ac = 25 − 24 = 1." },
  ],
};

const QUESTIONS_PER_DAY = 5;

/** Deterministic pick so everyone gets the same 5 questions on a given day. */
function pickForDay(track: Track, dayKey: string): Q[] {
  let seed = 0;
  for (const ch of dayKey + track) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const arr = [...POOL[track]];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr.slice(0, QUESTIONS_PER_DAY);
}

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function DailyQuiz() {
  const [track, setTrack] = useState<Track>("NEET");
  const [dayKey, setDayKey] = useState<string | null>(null);
  const [phase, setPhase] = useState<"intro" | "play" | "done">("intro");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [seconds, setSeconds] = useState(0);

  // Date is read on the client only, so server and client render the same markup.
  useEffect(() => setDayKey(todayKey()), []);

  const questions = useMemo(() => (dayKey ? pickForDay(track, dayKey) : []), [track, dayKey]);
  const current = questions[idx];
  const picked = answers[idx];
  const locked = picked !== undefined;
  const score = answers.filter((a, i) => a === questions[i]?.answer).length;

  useEffect(() => {
    if (phase !== "play") return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  const reset = (nextTrack: Track = track) => {
    setTrack(nextTrack);
    setPhase("intro");
    setIdx(0);
    setAnswers([]);
    setSeconds(0);
  };

  const choose = (i: number) => {
    if (locked) return;
    setAnswers((a) => {
      const next = [...a];
      next[idx] = i;
      return next;
    });
  };

  const next = () => {
    if (idx + 1 < questions.length) setIdx(idx + 1);
    else setPhase("done");
  };

  const dateLabel = dayKey
    ? new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })
    : "Today";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
      {/* Header: track tabs */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 sm:px-6">
        <div className="flex gap-5" role="tablist" aria-label="Quiz track">
          {TRACKS.map((t) => {
            const active = t.id === track;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => reset(t.id)}
                className={`relative py-3.5 text-[13px] font-semibold transition ${
                  active ? "text-[#01202B]" : "text-slate-400 hover:text-slate-700"
                }`}
              >
                {t.label}
                {active && <motion.span layoutId="quiz-track" className="absolute inset-x-0 bottom-0 h-[2px] bg-[#2E9E44]" />}
              </button>
            );
          })}
        </div>
        {phase === "play" && (
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium tabular-nums text-slate-500">
            <Clock className="h-3.5 w-3.5" /> {fmt(seconds)}
          </span>
        )}
      </div>

      <div className="p-5 sm:p-7 min-h-[380px] flex flex-col">
        <AnimatePresence mode="wait" initial={false}>
          {phase === "intro" && (
            <motion.div
              key={`intro-${track}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex flex-1 flex-col"
            >
              <div className="text-[13px] text-slate-500">{dateLabel}</div>
              <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#01202B]">
                Today&apos;s {TRACKS.find((t) => t.id === track)!.label} challenge
              </h3>
              <dl className="mt-6 grid grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200">
                {[
                  ["Questions", String(QUESTIONS_PER_DAY)],
                  ["Time", "~5 min"],
                  ["Marking", "+4 / 0"],
                ].map(([k, v]) => (
                  <div key={k} className="px-3 py-3.5 text-center">
                    <dd className="font-display text-lg font-bold text-[#01202B]">{v}</dd>
                    <dt className="text-[12px] text-slate-500">{k}</dt>
                  </div>
                ))}
              </dl>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-600">
                {["NCERT-level questions picked by our faculty", "Instant answer with a one-line explanation", "New set every day — no login needed"].map((l) => (
                  <li key={l} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E9E44]" /> {l}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={!dayKey}
                onClick={() => setPhase("play")}
                className="btn-primary mt-auto self-start disabled:opacity-60 !mt-8"
              >
                Start quiz <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}

          {phase === "play" && current && (
            <motion.div
              key={`q-${track}-${idx}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.22 }}
              className="flex flex-1 flex-col"
            >
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-semibold text-[#1E7330]">{current.subject}</span>
                <span className="tabular-nums text-slate-500">
                  {idx + 1} / {questions.length}
                </span>
              </div>
              <div className="mt-2.5 h-1 rounded-full bg-slate-100">
                <motion.div
                  className="h-full rounded-full bg-[#2E9E44]"
                  initial={false}
                  animate={{ width: `${((idx + (locked ? 1 : 0)) / questions.length) * 100}%` }}
                />
              </div>

              <p className="mt-5 text-[17px] font-semibold leading-snug text-[#01202B]">{current.q}</p>

              <div className="mt-5 grid gap-2.5">
                {current.options.map((opt, i) => {
                  const isAnswer = i === current.answer;
                  const isPicked = i === picked;
                  let tone = "border-slate-200 hover:border-slate-400 bg-white";
                  if (locked && isAnswer) tone = "border-[#2E9E44] bg-[#ECF8EE]";
                  else if (locked && isPicked) tone = "border-rose-400 bg-rose-50";
                  else if (locked) tone = "border-slate-200 bg-white opacity-60";
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={locked}
                      onClick={() => choose(i)}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium text-slate-800 transition ${tone}`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[12px] font-semibold ${
                          locked && isAnswer
                            ? "bg-[#2E9E44] text-white"
                            : locked && isPicked
                              ? "bg-rose-500 text-white"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {locked && isAnswer ? <Check className="h-3.5 w-3.5" /> : locked && isPicked ? <X className="h-3.5 w-3.5" /> : String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {locked && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 text-[13px] leading-relaxed text-slate-600">
                      <strong className={picked === current.answer ? "text-[#1E7330]" : "text-rose-600"}>
                        {picked === current.answer ? "Correct. " : "Not quite. "}
                      </strong>
                      {current.why}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-auto pt-6 flex justify-end">
                <button type="button" onClick={next} disabled={!locked} className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed">
                  {idx + 1 < questions.length ? "Next" : "See result"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {phase === "done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-1 flex-col"
            >
              <div className="text-[13px] text-slate-500">Your result</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold text-[#01202B]">{score * 4}</span>
                <span className="text-lg font-semibold text-slate-400">/ {questions.length * 4}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                {score === questions.length
                  ? "Perfect score. That's topper form — keep the streak going tomorrow."
                  : score >= 3
                    ? "Solid attempt. Review the misses below and you're there."
                    : "Good start. Revisit these NCERT topics and try again tomorrow."}
              </p>

              <div className="mt-6 grid grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200 text-center">
                {[
                  ["Correct", `${score}/${questions.length}`],
                  ["Accuracy", `${Math.round((score / questions.length) * 100)}%`],
                  ["Time", fmt(seconds)],
                ].map(([k, v]) => (
                  <div key={k} className="px-3 py-3.5">
                    <div className="font-display text-lg font-bold text-[#01202B] tabular-nums">{v}</div>
                    <div className="text-[12px] text-slate-500">{k}</div>
                  </div>
                ))}
              </div>

              <ol className="mt-5 flex gap-2">
                {questions.map((q, i) => {
                  const ok = answers[i] === q.answer;
                  return (
                    <li
                      key={q.q}
                      title={`Q${i + 1} · ${q.subject}`}
                      className={`flex h-8 flex-1 items-center justify-center rounded-lg text-[12px] font-semibold ${
                        ok ? "bg-[#ECF8EE] text-[#1E7330]" : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      Q{i + 1}
                    </li>
                  );
                })}
              </ol>

              <div className="mt-auto pt-7 flex flex-wrap items-center gap-3">
                <Link href="/test-series" className="btn-primary">
                  Take a full mock test <ArrowRight className="h-4 w-4" />
                </Link>
                <button type="button" onClick={() => reset()} className="btn-secondary">
                  <RotateCcw className="h-4 w-4" /> Retry
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
