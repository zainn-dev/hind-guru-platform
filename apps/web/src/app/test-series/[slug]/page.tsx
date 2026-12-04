"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, Clock, Flag, XCircle } from "lucide-react";
import type { TestAttempt, TestQuestion, TestSeries } from "@hind-guru/types";
import { FALLBACK_TEST_QUESTIONS, FALLBACK_TESTS, getSavedSession, webApi } from "../../../lib/webClient";

export default function ExamEnginePage() {
  const params = useParams<{ slug: string }>();
  const [test, setTest] = useState<TestSeries>(
    FALLBACK_TESTS.find((t) => t.slug === params.slug || t.id === params.slug) || FALLBACK_TESTS[0]!
  );
  const [questions, setQuestions] = useState<TestQuestion[]>(
    FALLBACK_TEST_QUESTIONS[params.slug] || FALLBACK_TEST_QUESTIONS["neet-grand-mock-demo-01"] || []
  );
  const [started, setStarted] = useState(false);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [review, setReview] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [result, setResult] = useState<{
    attempt: Partial<TestAttempt>;
    breakdown: Array<{ questionId: string; isCorrect: boolean; explanation?: string }>;
  } | null>(null);

  useEffect(() => {
    if (!params.slug) return;
    webApi.tests
      .bySlug(params.slug)
      .then((res) => {
        setTest(res.data.test);
        setQuestions(res.data.questions);
        setSecondsLeft(res.data.test.durationMinutes * 60);
      })
      .catch(() => {
        // Keep local fallback
      });
  }, [params.slug]);

  useEffect(() => {
    if (!started || result) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          void handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, result]);

  async function handleStart() {
    setStarted(true);
    setSecondsLeft(test.durationMinutes * 60);
    if (getSavedSession()) {
      try {
        const res = await webApi.tests.startAttempt(test.id);
        setAttemptId(res.data.attempt.id);
        setQuestions(res.data.questions);
      } catch {
        // Fallback to local demo attempt
      }
    }
  }

  async function handleSubmit() {
    if (attemptId && getSavedSession()) {
      try {
        const res = await webApi.tests.submitAttempt(attemptId, { answers, markedForReview: review });
        setResult(res.data);
        return;
      } catch {
        // Fallback below
      }
    }

    // Offline Demo Evaluation Fallback
    let score = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;
    const breakdown = questions.map((q) => {
      const val = answers[q.id];
      if (!val) {
        unattemptedCount++;
        return { questionId: q.id, isCorrect: false, explanation: q.explanation };
      }
      const fallbackQ = (FALLBACK_TEST_QUESTIONS[test.slug] || []).find((fq) => fq.id === q.id) || q;
      const isCorrect =
        q.type === "MCQ"
          ? val === fallbackQ.correctOptionId
          : fallbackQ.correctNumerical !== undefined && Math.abs(Number(val) - fallbackQ.correctNumerical) < 0.01;
      if (isCorrect) {
        correctCount++;
        score += q.marks;
      } else {
        incorrectCount++;
        score -= q.negativeMarks;
      }
      return { questionId: q.id, isCorrect, explanation: fallbackQ.explanation };
    });
    const attempted = correctCount + incorrectCount;
    setResult({
      attempt: {
        score: Number(score.toFixed(2)),
        correctCount,
        incorrectCount,
        unattemptedCount,
        accuracyPercent: attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0,
      },
      breakdown,
    });
  }

  const currentQ = questions[currentIdx];
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  if (result) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 space-y-6">
        <div className="glass-indigo rounded-3xl p-8 text-white text-center space-y-3">
          <span className="rounded-full bg-[#FFD447] text-[#363C7A] px-3 py-1 text-xs font-extrabold">
            EXAM SUBMITTED • RESULTS SUMMARY
          </span>
          <h1 className="text-3xl font-extrabold">{test.title}</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            <div className="rounded-2xl bg-white/15 p-3">
              <div className="text-2xl font-extrabold text-[#FFD447]">{result.attempt.score}</div>
              <div className="text-xs">Total Score</div>
            </div>
            <div className="rounded-2xl bg-white/15 p-3">
              <div className="text-2xl font-extrabold text-emerald-300">{result.attempt.correctCount}</div>
              <div className="text-xs">Correct</div>
            </div>
            <div className="rounded-2xl bg-white/15 p-3">
              <div className="text-2xl font-extrabold text-rose-300">{result.attempt.incorrectCount}</div>
              <div className="text-xs">Incorrect</div>
            </div>
            <div className="rounded-2xl bg-white/15 p-3">
              <div className="text-2xl font-extrabold">{result.attempt.accuracyPercent}%</div>
              <div className="text-xs">Accuracy</div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {questions.map((q, idx) => {
            const b = result.breakdown.find((item) => item.questionId === q.id);
            return (
              <div key={q.id} className="glass-card rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#363C7A]">Q{idx + 1} • {q.subject}</span>
                  {b?.isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-rose-600">
                      <XCircle className="h-4 w-4" /> Incorrect / Unattempted
                    </span>
                  )}
                </div>
                <p className="font-semibold text-sm text-[#101828]">{q.prompt}</p>
                {b?.explanation && (
                  <p className="text-xs text-slate-600 bg-[#EAF5FF] rounded-xl p-3">
                    <strong>Explanation:</strong> {b.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <Link href="/test-series" className="inline-block rounded-xl bg-[#363C7A] px-5 py-2.5 text-sm font-bold text-white">
          ← Back to Test Series
        </Link>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="glass-card rounded-3xl p-8 space-y-5">
          <span className="rounded-full bg-[#363C7A]/10 px-3 py-1 text-xs font-extrabold text-[#363C7A]">
            TEST INSTRUCTIONS
          </span>
          <h1 className="text-3xl font-extrabold text-[#101828]">{test.title}</h1>
          <p className="text-sm text-slate-600">{test.description}</p>
          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            {test.instructions.map((ins) => (
              <li key={ins}>{ins}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={handleStart}
            className="rounded-2xl bg-[#363C7A] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg hover:bg-[#242856]"
          >
            Begin Timed Test Now ({test.durationMinutes} Minutes)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 glass-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-bold text-[#363C7A]">{currentQ?.subject}</div>
            <h1 className="font-extrabold text-lg text-[#101828]">
              Question {currentIdx + 1} of {questions.length}
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 rounded-2xl bg-[#363C7A] px-4 py-2 text-sm font-extrabold text-[#FFD447]">
            <Clock className="h-4 w-4" /> {mm}:{ss}
          </div>
        </div>

        {currentQ && (
          <div className="space-y-5">
            <p className="text-base font-semibold text-[#101828] leading-relaxed">{currentQ.prompt}</p>

            {currentQ.type === "MCQ" && currentQ.options ? (
              <div className="space-y-2.5">
                {currentQ.options.map((opt) => {
                  const selected = answers[currentQ.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: opt.id }))}
                      className={`w-full text-left rounded-2xl px-4 py-3.5 text-sm font-medium border transition flex items-center gap-3 ${
                        selected
                          ? "bg-[#363C7A] text-white border-[#363C7A]"
                          : "bg-white/80 text-slate-800 border-[#363C7A]/15 hover:border-[#363C7A]"
                      }`}
                    >
                      <span
                        className={`h-7 w-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                          selected ? "bg-[#FFD447] text-[#363C7A]" : "bg-[#363C7A]/10 text-[#363C7A]"
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold text-[#363C7A] mb-2">Enter Numerical Answer:</label>
                <input
                  type="number"
                  value={answers[currentQ.id] || ""}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))}
                  placeholder="Type numeric value..."
                  className="rounded-xl border border-[#363C7A]/25 bg-white px-4 py-2.5 text-sm w-full sm:w-64"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setReview((prev) =>
                      prev.includes(currentQ.id) ? prev.filter((id) => id !== currentQ.id) : [...prev, currentQ.id]
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800"
                >
                  <Flag className="h-3.5 w-3.5" />
                  {review.includes(currentQ.id) ? "Marked" : "Mark for Review"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[currentQ.id];
                      return next;
                    })
                  }
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-600"
                >
                  Clear Response
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="rounded-xl border border-[#363C7A]/25 px-4 py-2 text-xs font-bold text-[#363C7A] disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={currentIdx === questions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="rounded-xl bg-[#363C7A] px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
                >
                  Save & Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Question Palette */}
      <div className="lg:col-span-4 glass-card rounded-3xl p-6 space-y-5 h-fit">
        <h2 className="font-extrabold text-[#101828]">Question Palette</h2>
        <div className="grid grid-cols-5 gap-2">
          {questions.map((q, idx) => {
            const answered = Boolean(answers[q.id]);
            const flagged = review.includes(q.id);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`h-10 rounded-xl text-xs font-extrabold border transition ${
                  currentIdx === idx ? "ring-2 ring-[#363C7A]" : ""
                } ${
                  flagged
                    ? "bg-amber-400 text-[#101828] border-amber-500"
                    : answered
                    ? "bg-emerald-600 text-white border-emerald-700"
                    : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => void handleSubmit()}
          className="w-full rounded-2xl bg-[#FFD447] py-3 text-sm font-extrabold text-[#363C7A] shadow-md hover:brightness-95"
        >
          Submit Test & View Results
        </button>
      </div>
    </div>
  );
}
