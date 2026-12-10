import { redirect } from "next/navigation";
import { CalendarCheck, ClipboardList, Medal, TrendingUp } from "lucide-react";
import type { AttendanceRecord, Student, TestRecord } from "../../lib/schemas";
import { currentMember, currentStudentId } from "../../lib/server/auth";
import { store } from "../../lib/server/store";
import { ScoreTrend } from "../../components/portal/ScoreTrend";
import { studentReport } from "../../lib/report";
import { LogoutButton } from "../../components/portal/LogoutButton";
import { getSiteInfo } from "../../lib/server/siteContent";

export const dynamic = "force-dynamic";

const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default async function StudentDashboardPage() {
  const sid = await currentStudentId();
  if (!sid) redirect((await currentMember()) ? "/account" : "/login");
  const ADMISSIONS_PHONE = (await getSiteInfo()).phones[0] ?? "";

  let student: Student | null;
  let tests: TestRecord[];
  let attendance: AttendanceRecord[];
  try {
    [student, tests, attendance] = await Promise.all([
      store.get<Student>("students", sid),
      store.list<TestRecord>("tests"),
      store.list<AttendanceRecord>("attendance"),
    ]);
  } catch {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-semibold">The portal is not available right now</h1>
        <p className="mt-2 text-slate-600">Please try again in a few minutes, or call {ADMISSIONS_PHONE}.</p>
      </div>
    );
  }
  if (!student || !student.active) redirect("/login");

  const { rows, taken, avgPct, latest, trend, days, presentCount, attPct, absentDates } = studentReport(student, tests, attendance);

  const tiles = [
    {
      icon: CalendarCheck,
      label: "Attendance",
      value: attPct === null ? "—" : `${attPct}%`,
      note: days.length ? `${presentCount} of ${days.length} class days` : "Not marked yet",
    },
    { icon: ClipboardList, label: "Tests taken", value: String(taken.length), note: `${rows.length} held for your batch` },
    { icon: TrendingUp, label: "Average score", value: avgPct === null ? "—" : `${avgPct}%`, note: "Across all tests taken" },
    {
      icon: Medal,
      label: "Latest rank",
      value: latest ? `${latest.rank} / ${latest.of}` : "—",
      note: latest ? latest.name : "After your first test",
    },
  ];

  return (
    <div className="bg-[#F8F8F8]">
      <div className="container-page space-y-6 py-8 sm:py-10">
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="text-sm font-semibold text-[#1E7330]">Student &amp; Parent Portal</p>
            <h1 className="mt-1 text-2xl font-semibold text-[#01202B] sm:text-3xl">{student.name}</h1>
            <p className="mt-1 text-sm text-slate-600">
              Roll no. {student.rollNo} · {student.batch}
            </p>
          </div>
          <LogoutButton />
        </div>

        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {tiles.map((t) => (
            <div key={t.label} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <dt className="flex items-center gap-2 text-[13px] text-slate-600">
                <t.icon className="h-4 w-4 text-[#1E7330]" aria-hidden="true" /> {t.label}
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-[#01202B] sm:text-[28px]">{t.value}</dd>
              <dd className="mt-0.5 truncate text-[12px] text-slate-500">{t.note}</dd>
            </div>
          ))}
        </dl>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="text-lg font-semibold text-[#01202B]">Test performance</h2>
          {taken.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600">Your marks will appear here after your first test.</p>
          ) : (
            <div className="mt-4">
              <ScoreTrend points={trend} />
            </div>
          )}

          {rows.length > 0 && (
            <ul className="mt-6 divide-y divide-slate-100 sm:hidden">
              {[...rows].reverse().map((r) => (
                <li key={r.id} className="py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="min-w-0 truncate text-[14px] font-medium text-[#01202B]">{r.name}</span>
                    <span className="shrink-0 text-[14px] font-semibold tabular-nums text-[#01202B]">
                      {r.marks === undefined ? "Not taken" : `${r.marks} / ${r.max}`}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[12.5px] tabular-nums text-slate-600">
                    <span>{fmtDate(r.date)}</span>
                    {r.pct !== null && <span>Score {r.pct}%</span>}
                    {r.rank !== null && <span>Rank {r.rank}/{r.of}</span>}
                    {r.of > 0 && <span>Batch avg {r.avgPct}%</span>}
                    {r.highest !== null && <span>Highest {r.highest}</span>}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {rows.length > 0 && (
            <div className="mt-6 hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[560px] text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-slate-200 text-[12px] uppercase tracking-wide text-slate-500">
                    <th className="py-2 pr-3 font-medium">Test</th>
                    <th className="py-2 pr-3 font-medium">Date</th>
                    <th className="py-2 pr-3 text-right font-medium">Marks</th>
                    <th className="py-2 pr-3 text-right font-medium">Score</th>
                    <th className="py-2 pr-3 text-right font-medium">Rank</th>
                    <th className="py-2 pr-3 text-right font-medium">Batch avg</th>
                    <th className="py-2 text-right font-medium">Highest</th>
                  </tr>
                </thead>
                <tbody>
                  {[...rows].reverse().map((r) => (
                    <tr key={r.id} className="border-b border-slate-100 last:border-0">
                      <td className="py-2.5 pr-3 font-medium text-[#01202B]">{r.name}</td>
                      <td className="whitespace-nowrap py-2.5 pr-3 text-slate-600">{fmtDate(r.date)}</td>
                      <td className="py-2.5 pr-3 text-right tabular-nums">{r.marks === undefined ? "Not taken" : `${r.marks} / ${r.max}`}</td>
                      <td className="py-2.5 pr-3 text-right font-semibold tabular-nums">{r.pct === null ? "—" : `${r.pct}%`}</td>
                      <td className="py-2.5 pr-3 text-right tabular-nums">{r.rank === null ? "—" : `${r.rank} / ${r.of}`}</td>
                      <td className="py-2.5 pr-3 text-right tabular-nums text-slate-600">{r.of ? `${r.avgPct}%` : "—"}</td>
                      <td className="py-2.5 text-right tabular-nums text-slate-600">{r.highest ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="text-lg font-semibold text-[#01202B]">Attendance</h2>
          {days.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600">Attendance will appear here once the academy starts marking it.</p>
          ) : (
            <>
              <p className="mt-1 text-sm text-slate-600">
                {absentDates.length === 0
                  ? "Present on every class day so far."
                  : `Absent on ${absentDates.length} day${absentDates.length > 1 ? "s" : ""}.`}{" "}
                {days.length === 1 ? "Marked so far:" : `Last ${Math.min(days.length, 42)} class days, newest first:`}
              </p>
              <ul className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-[repeat(14,minmax(0,1fr))]">
                {days.slice(0, 42).map((d) => (
                  <li
                    key={d.date}
                    className={`rounded-lg border px-1 py-1.5 text-center ${
                      d.present ? "border-[#BFE5C8] bg-[#ECF8EE] text-[#1E7330]" : "border-rose-200 bg-rose-50 text-rose-700"
                    }`}
                    title={`${fmtDate(d.date)} — ${d.present ? "Present" : "Absent"}`}
                  >
                    <div className="text-[11px] text-slate-600">
                      {new Date(d.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </div>
                    <div className="text-[13px] font-semibold">{d.present ? "P" : "A"}</div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <p className="text-center text-[12.5px] text-slate-500">
          Something looks wrong? Call the academy at {ADMISSIONS_PHONE}.
        </p>
      </div>
    </div>
  );
}
