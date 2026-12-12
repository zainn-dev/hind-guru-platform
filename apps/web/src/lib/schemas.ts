import { z } from "zod";

/** Shapes shared by the admin dashboard, the API routes and the public forms. */

export type Meta = { id: string; createdAt: string; updatedAt: string };

const mobile = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ""))
  .refine((v) => /^(\+?91)?[6-9]\d{9}$/.test(v), "Enter a valid 10-digit mobile number");
const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal("").transform(() => undefined));

/* ---------------- Leads ---------------- */

export const LEAD_STATUSES = ["new", "called", "interested", "admitted", "not_interested"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New",
  called: "Called",
  interested: "Interested",
  admitted: "Admitted",
  not_interested: "Not interested",
};

/** Where a lead came from: the full contact form, a study-material PDF, or a course "Enrol now". */
export const LEAD_SOURCES = ["contact", "study-material", "enrollment"] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];
export const LEAD_SOURCE_LABEL: Record<LeadSource, string> = {
  contact: "Enquiry form",
  "study-material": "Study material",
  enrollment: "Enrolment",
};

export type Lead = Meta & {
  source?: LeadSource;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  courseInterest?: string;
  message: string;
  page?: string;
  status: LeadStatus;
  notes?: string;
};

/** Short "name + mobile" form before a PDF opens and on course enrolment. */
export const quickLeadSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  mobile,
  source: z.enum(["study-material", "enrollment"]),
  /** What they opened / enrolled for, e.g. "R-27 NEET · Test 03 · Question paper". */
  detail: z.string().trim().max(200).optional(),
  course: z.string().trim().max(120).optional(),
});
export type QuickLeadInput = z.input<typeof quickLeadSchema>;

/* ---------- Guru Connect chat ---------- */

/** One chat message between a student and the academy (faculty replies are sent from Admin → Messages). */
export type ChatMessage = Meta & {
  threadId: string;
  facultyId: string;
  facultyName?: string;
  studentName: string;
  mobile: string;
  from: "student" | "faculty";
  text: string;
};

/** Random per-device thread token; it is the only key to read a conversation, so keep it long. */
const threadId = z.string().regex(/^[A-Za-z0-9_-]{20,64}$/, "Invalid conversation");
const chatText = z.string().trim().min(1, "Type a message").max(1500, "Message is too long");

export const chatSendSchema = z.object({
  thread: threadId,
  facultyId: z.string().trim().min(1).max(80),
  facultyName: z.string().trim().max(120).optional(),
  name: z.string().trim().min(2, "Enter your full name").max(80),
  mobile,
  text: chatText,
});

export const chatReplySchema = z.object({ threadId, text: chatText });

/* ---------- Teacher logins (Guru Connect inbox per faculty) ---------- */

/** A faculty member who can log in at /teacher and answer their own Guru Connect chats. */
export type Teacher = Meta & {
  facultyId: string;
  name: string;
  email: string;
  active: boolean;
  /** Email the teacher when a student writes. */
  notify: boolean;
  /** Returned to the admin instead of the password hash. */
  pinSet?: boolean;
};

export const teacherSchema = z.object({
  facultyId: z.string().trim().min(1, "Choose the faculty member").max(80),
  name: z.string().trim().min(2, "Enter the teacher's name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(120),
  password: z.string().min(6, "Password must be at least 6 characters").max(100).optional().or(z.literal("").transform(() => undefined)),
  active: z.boolean().default(true),
  notify: z.boolean().default(true),
});
export type TeacherInput = z.input<typeof teacherSchema>;

export const teacherLoginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(120),
  password: z.string().min(1, "Enter your password").max(100),
});

export const leadUpdateSchema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  notes: z.string().max(2000).optional(),
});

/* ---------------- HGST ---------------- */

export const HGST_CLASSES = ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12", "12th Pass"] as const;
export const HGST_STREAMS = ["NEET (Medical)", "IIT-JEE (Engineering)", "Foundation", "CUET / CLAT"] as const;
export const HGST_CAMPUSES = ["Okhla - Girls Campus", "Okhla - Boys Campus", "Shamli (U.P.)"] as const;
export const HGST_STATUSES = ["registered", "appeared", "absent", "result_declared"] as const;
export type HgstStatus = (typeof HGST_STATUSES)[number];

export const hgstRegistrationSchema = z.object({
  name: z.string().trim().min(2, "Enter the student's full name").max(80),
  parentName: z.string().trim().min(2, "Enter the parent's name").max(80),
  mobile,
  email: z.string().trim().email("Enter a valid email").max(120).optional().or(z.literal("").transform(() => undefined)),
  classLevel: z.enum(HGST_CLASSES, { error: "Choose the current class" }),
  stream: z.enum(HGST_STREAMS, { error: "Choose a course" }),
  campus: z.enum(HGST_CAMPUSES, { error: "Choose a campus" }),
  school: optionalText(120),
});
export type HgstRegistrationInput = z.infer<typeof hgstRegistrationSchema>;

export type HgstRegistration = Meta &
  HgstRegistrationInput & {
    regNo: string;
    status: HgstStatus;
    score?: string;
    scholarship?: string;
    notes?: string;
  };

export const hgstUpdateSchema = z.object({
  status: z.enum(HGST_STATUSES).optional(),
  score: z.string().max(40).optional(),
  scholarship: z.string().max(40).optional(),
  notes: z.string().max(2000).optional(),
});

/* ---------------- Students, tests, attendance ---------------- */

export type Student = Meta & {
  rollNo: string;
  name: string;
  batch: string;
  phone?: string;
  parentName?: string;
  parentPhone?: string;
  /** Gmail addresses (student and/or parent) that may log in with "Continue with Google". */
  googleEmails?: string[];
  active: boolean;
};

export const studentSchema = z.object({
  rollNo: z.string().trim().min(1, "Roll number is required").max(30).transform((v) => v.toUpperCase()),
  name: z.string().trim().min(2, "Name is required").max(80),
  batch: z.string().trim().min(1, "Batch is required").max(60),
  phone: optionalText(20),
  parentName: optionalText(80),
  parentPhone: optionalText(20),
  googleEmails: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((v) => (Array.isArray(v) ? v : (v ?? "").split(/[\s,;]+/)).map((e) => e.trim().toLowerCase()).filter(Boolean))
    .pipe(z.array(z.string().email("Enter valid Google email addresses")).max(4, "At most 4 Google emails")),
  active: z.boolean().default(true),
  pin: z
    .string()
    .regex(/^\d{4,8}$/, "PIN must be 4–8 digits")
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

export type TestRecord = Meta & {
  name: string;
  date: string;
  batch: string;
  maxMarks: number;
  scores: Record<string, number>;
};

export const testSchema = z.object({
  name: z.string().trim().min(2, "Test name is required").max(80),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date"),
  batch: z.string().trim().min(1, "Batch is required").max(60),
  maxMarks: z.coerce.number().positive("Max marks must be above 0").max(10000),
  scores: z.record(z.string(), z.coerce.number().min(-1000).max(10000)).default({}),
});

export type AttendanceRecord = Meta & { batch: string; date: string; absent: string[] };

export const attendanceSchema = z.object({
  batch: z.string().trim().min(1).max(60),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  absent: z.array(z.string()).default([]),
});

/* ---------------- Results wall, reviews, blog ---------------- */

export const RESULT_EXAMS = ["NEET", "IIT-JEE", "Class 10", "Class 12", "Other"] as const;

export type ResultEntry = Meta & {
  name: string;
  exam: (typeof RESULT_EXAMS)[number];
  year: number;
  score: string;
  detail?: string;
};

export const resultSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  exam: z.enum(RESULT_EXAMS),
  year: z.coerce.number().int().min(2000).max(2100),
  score: z.string().trim().min(1, "Score / rank is required").max(40),
  detail: optionalText(80),
});

export type Review = Meta & { author: string; role: "Parent" | "Student"; rating: number; text: string };

export const reviewSchema = z.object({
  author: z.string().trim().min(2, "Name is required").max(80),
  role: z.enum(["Parent", "Student"]),
  rating: z.coerce.number().int().min(1).max(5),
  text: z.string().trim().min(10, "Write at least a sentence").max(1200),
});

export type Post = Meta & {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover?: string;
  published: boolean;
  publishedAt?: string;
};

export const postSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug: lowercase letters, numbers and hyphens only")
    .max(100),
  title: z.string().trim().min(5, "Title is required").max(140),
  excerpt: z.string().trim().min(10, "Write a one-line summary").max(300),
  body: z.string().trim().min(50, "The article is too short").max(60000),
  cover: z.string().trim().url("Cover must be a full image URL").optional().or(z.literal("").transform(() => undefined)),
  published: z.boolean().default(false),
});

/* ---------------- Settings ---------------- */

export type Settings = {
  hgstRegistrationOpen: boolean;
  /** ISO date-time of the exam, e.g. 2027-01-18T10:00 (India time). */
  hgstExamDate?: string;
  hgstLastDate?: string;
  hgstVenue?: string;
  hgstReportingTime?: string;
  hgstNote?: string;
  batches: string[];
};

export const settingsSchema = z.object({
  hgstRegistrationOpen: z.boolean(),
  hgstExamDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, "Pick the exam date and time")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  hgstLastDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  hgstVenue: optionalText(200),
  hgstReportingTime: optionalText(60),
  hgstNote: optionalText(300),
  batches: z.array(z.string().trim().min(1).max(60)).max(100),
});

export const DEFAULT_SETTINGS: Settings = { hgstRegistrationOpen: true, batches: [] };

/** Exam date entered in India time → absolute instant. */
export function istInstant(local: string) {
  return new Date(`${local}:00+05:30`);
}
