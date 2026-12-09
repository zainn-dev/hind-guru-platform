import { z } from "zod";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import type { Course, FacultyProfile } from "@hind-guru/types";
import { DEFAULT_GALLERY, GALLERY_CATEGORIES, type GalleryPhoto } from "../content/gallery";
import { DEFAULT_FAQS, type Faq } from "../content/faqs";
import { FALLBACK_COURSES, FALLBACK_FACULTY } from "./webClient";

/**
 * Website content the admin can edit: courses, faculty, gallery, FAQs and contact / announcement info.
 * The lists in code are the defaults; the admin's changes are stored as overrides on top of them
 * (edit a default, hide a default, or add a new item). Safe to import on the client.
 */

export const MANAGED_KINDS = ["courses", "faculty", "gallery", "faqs"] as const;
export type ManagedKind = (typeof MANAGED_KINDS)[number];

export type ManagedItemMap = {
  courses: Course;
  faculty: FacultyProfile;
  gallery: GalleryPhoto;
  faqs: Faq;
};

/** What the admin sees for each entry. */
export type ManagedEntry<K extends ManagedKind = ManagedKind> = {
  key: string;
  order: number;
  item: ManagedItemMap[K];
  /** Comes from the built-in list (can be restored after editing / hiding). */
  isDefault: boolean;
  edited: boolean;
  hidden: boolean;
};

/** Stored override document (data part). */
export type ManagedOverride = { key: string; hidden?: boolean; order?: number; item?: Record<string, unknown> };

const text = (min: number, max: number, msg?: string) => z.string().trim().min(min, msg).max(max);
const optional = (max: number) => z.string().trim().max(max).optional().or(z.literal("").transform(() => undefined));
/** Full URL, site path (/images/…) or an uploaded file (/api/media/…). */
const link = z
  .string()
  .trim()
  .max(2000)
  .refine((v) => v === "" || /^(https?:\/\/|\/)/i.test(v), "Use a full link (https://…) or upload a file");
const lines = z.array(z.string().trim().min(1).max(300)).max(30);

export const EXAM_CATEGORIES = ["NEET", "IIT_JEE", "FOUNDATION", "CUET_CLAT", "UPSC", "BOARD", "TEST_SERIES"] as const;
export const EXAM_CATEGORY_LABEL: Record<(typeof EXAM_CATEGORIES)[number], string> = {
  NEET: "NEET-UG",
  IIT_JEE: "IIT-JEE",
  FOUNDATION: "Foundation",
  CUET_CLAT: "CUET & CLAT",
  UPSC: "UPSC",
  BOARD: "Boards",
  TEST_SERIES: "Test Series",
};

export const MANAGED_SCHEMAS = {
  courses: z.object({
    title: text(3, 140, "Course name is required"),
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Web address: lowercase letters, numbers and hyphens only")
      .max(100),
    subtitle: text(0, 300),
    category: z.enum(EXAM_CATEGORIES),
    batchLabel: text(0, 80),
    classEligibility: text(0, 120),
    durationLabel: text(0, 60),
    lectureCount: z.coerce.number().int().min(0).max(100000),
    testCount: z.coerce.number().int().min(0).max(10000),
    priceInr: z.coerce.number().min(0).max(10000000).nullable(),
    scholarshipNote: text(0, 200),
    thumbnailUrl: link,
    facultyIds: z.array(z.string()).max(50),
    outcomes: lines,
    description: text(0, 4000),
    published: z.boolean(),
  }),
  faculty: z.object({
    name: text(2, 80, "Name is required"),
    subject: text(1, 80, "Subject is required"),
    department: optional(80),
    employeeCode: optional(40),
    contactNumber: optional(30),
    qualification: text(0, 200),
    experienceYears: z.coerce.number().int().min(0).max(70),
    bio: text(0, 2000),
    imageUrl: link,
    availability: text(0, 120),
  }),
  gallery: z.object({
    title: text(2, 120, "Title is required"),
    caption: text(0, 300),
    category: z.enum(GALLERY_CATEGORIES as [GalleryPhoto["category"], ...GalleryPhoto["category"][]]),
    src: link.refine((v) => v !== "", "Upload a photo or paste its link"),
    ratio: z.coerce.number().min(0.2).max(6),
  }),
  faqs: z.object({
    q: text(5, 300, "Write the question"),
    a: text(5, 3000, "Write the answer"),
  }),
} satisfies Record<ManagedKind, z.ZodTypeAny>;

/** Built-in list for each kind, with a stable key per item. */
export function managedDefaults<K extends ManagedKind>(kind: K): Array<{ key: string; item: ManagedItemMap[K] }> {
  const list =
    kind === "courses"
      ? FALLBACK_COURSES.map((c) => ({ key: c.id, item: c }))
      : kind === "faculty"
        ? FALLBACK_FACULTY.map((f) => ({ key: f.id, item: f }))
        : kind === "gallery"
          ? DEFAULT_GALLERY.map((p) => ({ key: p.id, item: p }))
          : DEFAULT_FAQS.map((f) => ({ key: f.id, item: f }));
  return list as Array<{ key: string; item: ManagedItemMap[K] }>;
}

/** Blank shape for a brand-new item (fields not in the admin form). */
export function newItemBase<K extends ManagedKind>(kind: K, key: string): Partial<ManagedItemMap[K]> {
  const base: Record<ManagedKind, object> = {
    courses: { id: key, modules: [], isDemoPricing: false },
    faculty: { id: key, assignedCourseIds: [] },
    gallery: { id: key },
    faqs: { id: key },
  };
  return base[kind] as Partial<ManagedItemMap[K]>;
}

/** Defaults + overrides → every entry (hidden ones included), sorted by position. */
export function mergeManaged<K extends ManagedKind>(kind: K, overrides: ManagedOverride[]): ManagedEntry<K>[] {
  const byKey = new Map(overrides.map((o) => [o.key, o]));
  const defaults = managedDefaults(kind);
  const defaultKeys = new Set(defaults.map((d) => d.key));
  const out: ManagedEntry<K>[] = defaults.map((d, i) => {
    const o = byKey.get(d.key);
    return {
      key: d.key,
      order: o?.order ?? (i + 1) * 10,
      item: { ...d.item, ...(o?.item ?? {}) } as ManagedItemMap[K],
      isDefault: true,
      edited: Boolean(o?.item),
      hidden: Boolean(o?.hidden),
    };
  });
  for (const o of overrides) {
    if (defaultKeys.has(o.key) || !o.item) continue;
    out.push({
      key: o.key,
      order: o.order ?? 100000,
      item: { ...newItemBase(kind, o.key), ...o.item } as ManagedItemMap[K],
      isDefault: false,
      edited: true,
      hidden: Boolean(o.hidden),
    });
  }
  return out.sort((a, b) => a.order - b.order);
}

export const visibleItems = <K extends ManagedKind>(entries: ManagedEntry<K>[]) => entries.filter((e) => !e.hidden).map((e) => e.item);

/* ---------------- Contact & announcement ---------------- */

export type SiteInfo = {
  announcementTitle: string;
  announcementText: string;
  phones: string[];
  whatsapp: string;
  email: string;
  prospectusUrl: string;
};

export const DEFAULT_SITE_INFO: SiteInfo = {
  announcementTitle: "Admissions open 2026–27",
  announcementText: "NEET, IIT-JEE & Foundation · Up to 100% tuition scholarship (HGST)",
  phones: [...HIND_GURU_SITE_DATA.contact.phones],
  whatsapp: HIND_GURU_SITE_DATA.contact.phones[0]!,
  email: HIND_GURU_SITE_DATA.contact.email,
  prospectusUrl: "/docs/hind-guru-prospectus-2026.pdf",
};

const phone = z
  .string()
  .trim()
  .min(8, "Enter a phone number")
  .max(30)
  .regex(/^[+\d][\d\s()-]+$/, "Only digits, spaces, + and -");

export const siteInfoSchema = z.object({
  announcementTitle: text(0, 60),
  announcementText: text(0, 160),
  phones: z.array(phone).min(1, "Add at least one phone number").max(6),
  whatsapp: phone,
  email: z.string().trim().email("Enter a valid email").max(120),
  prospectusUrl: link,
});

/** "+91-9206961786" → "+919206961786" for tel: links. */
export const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;
/** "+91-9206961786" → "+91 92069 61786" (other formats are shown as typed). */
export function fmtPhone(p: string) {
  const d = p.replace(/\D/g, "");
  const local = d.length === 12 && d.startsWith("91") ? d.slice(2) : d.length === 10 ? d : null;
  return local ? `+91 ${local.slice(0, 5)} ${local.slice(5)}` : p;
}
export const waHref = (number: string, message: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

/* ---------------- What every page receives ---------------- */

export type SiteContent = { courses: Course[]; faculty: FacultyProfile[]; faqs: Faq[]; info: SiteInfo };

export const DEFAULT_SITE_CONTENT: SiteContent = {
  courses: FALLBACK_COURSES,
  faculty: FALLBACK_FACULTY,
  faqs: DEFAULT_FAQS,
  info: DEFAULT_SITE_INFO,
};
