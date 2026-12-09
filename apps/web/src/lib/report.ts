import type { AttendanceRecord, Student, TestRecord } from "./schemas";

/**
 * One student's marks, ranks and attendance. Used by the student portal and by the admin's reports,
 * so both always show the same numbers. Safe to import on the client.
 */

export const round1 = (n: number) => Math.round(n * 10) / 10;

export type TestRow = {
  id: string;
  name: string;
  date: string;
  max: number;
  marks: number | undefined;
  pct: number | null;
  rank: number | null;
  of: number;
  avgPct: number;
  highest: number | null;
};

export type StudentReport = {
  /** Every test held for the batch, oldest first (marks undefined = not taken). */
  rows: TestRow[];
  taken: TestRow[];
  avgPct: number | null;
  latest: TestRow | undefined;
  trend: Array<{ label: string; date: string; you: number; batch: number }>;
  /** Class days since the student joined, newest first. */
  days: Array<{ date: string; present: boolean }>;
  presentCount: number;
  attPct: number | null;
  absentDates: Array<{ date: string; present: boolean }>;
};

export function studentReport(
  student: Pick<Student, "id" | "batch" | "createdAt">,
  tests: TestRecord[],
  attendance: AttendanceRecord[],
): StudentReport {
  const sid = student.id;
  const rows: TestRow[] = tests
    .filter((t) => t.batch === student.batch)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((t) => {
      const all = Object.values(t.scores);
      const mine = t.scores[sid];
      const avg = all.length ? all.reduce((s, v) => s + v, 0) / all.length : 0;
      return {
        id: t.id,
        name: t.name,
        date: t.date,
        max: t.maxMarks,
        marks: mine,
        pct: mine === undefined ? null : round1((mine / t.maxMarks) * 100),
        rank: mine === undefined ? null : 1 + all.filter((v) => v > mine).length,
        of: all.length,
        avgPct: round1((avg / t.maxMarks) * 100),
        highest: all.length ? Math.max(...all) : null,
      };
    });
  const taken = rows.filter((r) => r.pct !== null);
  const avgPct = taken.length ? round1(taken.reduce((s, r) => s + r.pct!, 0) / taken.length) : null;
  const latest = taken[taken.length - 1];
  const trend = taken.map((r) => ({ label: r.name, date: r.date, you: r.pct!, batch: r.avgPct }));

  // Only class days since the student joined count towards attendance.
  const joined = student.createdAt.slice(0, 10);
  const days = attendance
    .filter((a) => a.batch === student.batch && a.date >= joined)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((a) => ({ date: a.date, present: !a.absent.includes(sid) }));
  const presentCount = days.filter((d) => d.present).length;
  const attPct = days.length ? round1((presentCount / days.length) * 100) : null;
  const absentDates = days.filter((d) => !d.present);

  return { rows, taken, avgPct, latest, trend, days, presentCount, attPct, absentDates };
}
