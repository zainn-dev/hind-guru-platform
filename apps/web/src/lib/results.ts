import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

/** One achiever on the results wall: prospectus data and admin-added entries share this shape. */
export type WallEntry = {
  key: string;
  name: string;
  exam: "NEET" | "IIT-JEE" | "Class 10" | "Class 12" | "Other";
  year: number;
  /** Big number / rank shown on the card. */
  score: string;
  /** Small line under it: college, branch, board, etc. */
  detail: string;
  /** Exam label as printed, e.g. "JEE Adv. 2025". */
  label: string;
};

export type ClientResultEntry = { id: string; name: string; exam: WallEntry["exam"]; year: number; score: string; detail?: string };

/** Split "706 (VMMC New Delhi)" / "AIR 334 • IIT-BHU (CSE)" into a big part and a small part. */
export function splitScore(raw: string) {
  const bullet = raw.indexOf("•");
  const paren = raw.indexOf("(");
  if (paren > 0 && (bullet < 0 || paren < bullet)) return { big: raw.slice(0, paren).trim(), small: raw.slice(paren + 1).replace(/\)$/, "").trim() };
  if (bullet > 0) return { big: raw.slice(0, bullet).trim(), small: raw.slice(bullet + 1).trim() };
  return { big: raw, small: "" };
}

/** "JEE 2024-25" → 2025, "NEET 2024" → 2024. */
function yearOf(label: string, fallback: number) {
  const range = label.match(/(20\d\d)\s*-\s*(\d\d)\b/);
  if (range) return 2000 + Number(range[2]);
  const y = label.match(/20\d\d/);
  return y ? Number(y[0]) : fallback;
}

const R = HIND_GURU_SITE_DATA.prospectus2026.results2026;

function fromConfig(): WallEntry[] {
  const exam = (list: ReadonlyArray<{ name: string; score: string; exam: string }>, kind: WallEntry["exam"]) =>
    list.map((t) => {
      const { big, small } = splitScore(t.score);
      return { key: `cfg-${t.exam}-${t.name}`, name: t.name, exam: kind, year: yearOf(t.exam, 2026), score: big, detail: small, label: t.exam };
    });
  return [
    ...exam(R.neet2026, "NEET"),
    ...exam(R.neet2025, "NEET"),
    ...exam(R.neet2024, "NEET"),
    ...exam(R.jee2025, "IIT-JEE"),
    ...R.class10_2026.map((t) => {
      const { big, small } = splitScore(t.score);
      return { key: `cfg-c10-${t.name}`, name: t.name, exam: "Class 10" as const, year: 2026, score: big, detail: [t.note, small].filter(Boolean).join(" · "), label: "Class 10 2026" };
    }),
  ];
}

export function fromDb(entries: ClientResultEntry[]): WallEntry[] {
  return entries.map((e) => ({
    key: `db-${e.id}`,
    name: e.name,
    exam: e.exam,
    year: e.year,
    score: e.score,
    detail: e.detail ?? "",
    label: e.exam === "Other" ? String(e.year) : `${e.exam} ${e.year}`,
  }));
}

/** Admin entries first (newest year first), then the prospectus list. Same name + exam + year is shown once. */
export function wallEntries(db: ClientResultEntry[] = []): WallEntry[] {
  const seen = new Set<string>();
  const out: WallEntry[] = [];
  for (const e of [...fromDb(db).sort((a, b) => b.year - a.year), ...fromConfig()]) {
    const k = `${e.name.toLowerCase()}|${e.exam}|${e.year}`;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(e);
  }
  return out;
}

export const EXAM_TONES: Record<WallEntry["exam"], { bg: string; fg: string }> = {
  NEET: { bg: "#E9E5FF", fg: "#5B3FD6" },
  "IIT-JEE": { bg: "#FFF1DB", fg: "#C46A00" },
  "Class 10": { bg: "#D5F8EA", fg: "#08805A" },
  "Class 12": { bg: "#DCEEFF", fg: "#1D5FA8" },
  Other: { bg: "#EEF1F3", fg: "#475467" },
};
