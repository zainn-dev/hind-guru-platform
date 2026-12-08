import { createHindGuruClient } from "@hind-guru/api-client";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import type { Course, FacultyProfile, GuruShort, LiveClass, TestQuestion, TestSeries, User } from "@hind-guru/types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

const TOKEN_STORAGE_KEY = "hind_guru_auth_session_v1";
const LOCAL_USERS_KEY = "hind_guru_local_users_v1";

export interface StoredSession {
  user: User;
  accessToken: string;
  refreshToken: string;
}

interface LocalRegisteredRecord {
  user: User;
  password: string;
}

export function saveLocalRegisteredUser(user: User, password: string) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(LOCAL_USERS_KEY);
    const list: LocalRegisteredRecord[] = raw ? (JSON.parse(raw) as LocalRegisteredRecord[]) : [];
    const next = list.filter((item) => item.user.email.toLowerCase() !== user.email.toLowerCase());
    next.push({ user, password });
    window.localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
}

export function findLocalRegisteredUser(email: string, password: string): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LOCAL_USERS_KEY);
    const list: LocalRegisteredRecord[] = raw ? (JSON.parse(raw) as LocalRegisteredRecord[]) : [];
    const found = list.find(
      (item) =>
        item.user.email.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password
    );
    return found ? found.user : null;
  } catch {
    return null;
  }
}

export function getSavedSession(): StoredSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredSession) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: StoredSession | null) {
  if (typeof window === "undefined") return;
  if (!session) {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } else {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(session));
  }
}

export const webApi = createHindGuruClient({
  baseUrl: API_BASE_URL,
  getAccessToken: () => getSavedSession()?.accessToken ?? null,
});

export const FALLBACK_FACULTY: FacultyProfile[] = HIND_GURU_SITE_DATA.faculty.map((f, idx) => ({
  ...f,
  ratingDemo: Number((4.8 + (idx % 2) * 0.1).toFixed(1)),
  assignedCourseIds: ["course-neet-1yr", "course-jee-2yr"],
}));

export const FALLBACK_COURSES: Course[] = [
  {
    id: "course-neet-1yr",
    slug: "neet-one-year-classroom-digital",
    title: "NEET-UG One Year Classroom & Digital Program",
    subtitle: "Comprehensive Medical Entrance prep for 12th Studying & 12th Passed (Droppers) — Physics, Chemistry & Biology.",
    category: "NEET",
    batchLabel: "Target NEET 2027",
    classEligibility: "12th Studying / 12th Passed",
    durationLabel: "12 Months",
    lectureCount: 360,
    testCount: 42,
    priceInr: null,
    scholarshipNote: "Up to 100% HGST Scholarship • Merit-based",
    isDemoPricing: false,
    thumbnailUrl: "https://thehindguru.com/images/neet.jpg",
    facultyIds: ["fac-dr-md-misbahuddin-azhar", "fac-mohd-faraz-saifi", "fac-ravish-khan", "fac-dwijesh-kumar"],
    outcomes: [
      "Complete NCERT line-by-line mastery for Botany & Zoology",
      "Daily practice sheets & weekly NTA-pattern 180-MCQ tests",
      "1-on-1 doubt clearing via Guru Connect & Quick Meet",
    ],
    description:
      "The Hind Guru Academy's flagship NEET classroom & digital program in Okhla, New Delhi — blending daily lectures, non-crowded mentorship, and 24/7 Guru AI support.",
    published: true,
    modules: [
      {
        id: "mod-neet-bio-1",
        title: "Human Physiology & Cell Biology",
        subject: "Biology",
        orderIndex: 1,
        lessons: [
          {
            id: "les-neet-1",
            moduleId: "mod-neet-bio-1",
            title: "Cell: The Unit of Life — Membrane & Organelles (Free Preview)",
            durationMinutes: 48,
            videoProvider: "demo",
            videoRef: "lecture://neet-cell-biology-01",
            notesTitle: "NCERT Annotated Cell Notes",
            isFreePreview: true,
            orderIndex: 1,
          },
          {
            id: "les-neet-2",
            moduleId: "mod-neet-bio-1",
            title: "Breathing, Exchange of Gases & Cardiac Cycle",
            durationMinutes: 54,
            videoProvider: "demo",
            videoRef: "LOCKED_ENROLLMENT_REQUIRED",
            isFreePreview: false,
            orderIndex: 2,
          },
        ],
      },
    ],
  },
  {
    id: "course-neet-2yr",
    slug: "neet-two-year-integrated",
    title: "NEET-UG Two Year Classroom Program",
    subtitle: "Structured 2-year medical foundation + Board exam excellence for Class 10th Passed students.",
    category: "NEET",
    batchLabel: "Class 11 + 12 Integrated",
    classEligibility: "10th Passed Students",
    durationLabel: "24 Months",
    lectureCount: 640,
    testCount: 72,
    priceInr: null,
    scholarshipNote: "Up to 100% Scholarship via HGST Admission Test",
    isDemoPricing: false,
    thumbnailUrl: "https://thehindguru.com/images/neet.jpg",
    facultyIds: ["fac-dr-md-misbahuddin-azhar", "fac-dwijesh-kumar", "fac-mubarak-ali"],
    outcomes: ["Synchronized Class 11 & 12 Boards + NEET preparation", "Library access with 1,000+ books"],
    description: "Two-year medical entrance program for 10th-passed students.",
    published: true,
    modules: [
      {
        id: "mod-neet2-1",
        title: "Diversity in Living World",
        subject: "Biology",
        orderIndex: 1,
        lessons: [
          {
            id: "les-neet2-1",
            moduleId: "mod-neet2-1",
            title: "Biological Classification Basics (Free Preview)",
            durationMinutes: 44,
            videoProvider: "demo",
            videoRef: "lecture://neet2-bio-01",
            isFreePreview: true,
            orderIndex: 1,
          },
        ],
      },
    ],
  },
  {
    id: "course-jee-2yr",
    slug: "iit-jee-mains-advanced-two-year",
    title: "IIT-JEE (Mains & Advanced) Two Year Program",
    subtitle: "Rigorous Physics, Chemistry & Mathematics coaching for engineering aspirants.",
    category: "IIT_JEE",
    batchLabel: "Sankalp JEE 2028",
    classEligibility: "10th Passed / 11th Moving",
    durationLabel: "24 Months",
    lectureCount: 680,
    testCount: 80,
    priceInr: null,
    scholarshipNote: "Up to 100% HGST Scholarship • Merit-based",
    isDemoPricing: false,
    thumbnailUrl: "https://thehindguru.com/images/iit-jee.jpg",
    facultyIds: ["fac-ravish-khan", "fac-dwijesh-kumar", "fac-minhaz-ahmad", "fac-shahid-nawaz-khan"],
    outcomes: ["Deep problem-solving from NCERT to JEE Advanced rankers level", "Weekly CBT mock tests"],
    description: "Complete IIT-JEE (Mains & Advanced) training led by 21+ years experienced faculty.",
    published: true,
    modules: [
      {
        id: "mod-jee-phy-1",
        title: "Mechanics & Rotational Motion",
        subject: "Physics",
        orderIndex: 1,
        lessons: [
          {
            id: "les-jee-1",
            moduleId: "mod-jee-phy-1",
            title: "Vectors, Kinematics & Relative Motion (Free Preview)",
            durationMinutes: 58,
            videoProvider: "demo",
            videoRef: "lecture://jee-physics-01",
            isFreePreview: true,
            orderIndex: 1,
          },
        ],
      },
    ],
  },
  {
    id: "course-knowledge-train",
    slug: "the-knowledge-train-program",
    title: "The Knowledge Train Program (11th Pass)",
    subtitle: "Specialized one-year career-shaping program for 11th pass students (IIT-JEE & NEET tracks).",
    category: "IIT_JEE",
    batchLabel: "Knowledge Train 1-Year",
    classEligibility: "11th Pass Students",
    durationLabel: "12 Months",
    lectureCount: 380,
    testCount: 45,
    priceInr: null,
    scholarshipNote: "Available for both IIT-JEE and NEET",
    isDemoPricing: false,
    thumbnailUrl: "https://thehindguru.com/images/iit-jee.jpg",
    facultyIds: ["fac-ravish-khan", "fac-dwijesh-kumar", "fac-dr-md-misbahuddin-azhar"],
    outcomes: ["Rapid Class 11 backlog recovery + Class 12 mastery", "Weekly parent progress feedback"],
    description: "Featured program on thehindguru.com for 11th pass students aiming for IIT-JEE and NEET.",
    published: true,
    modules: [],
  },
  {
    id: "course-foundation-9-10",
    slug: "foundation-9th-10th-olympiad",
    title: "Foundation Program (Class 8th, 9th & 10th)",
    subtitle: "Two-year & four-year foundation tracks for School Boards, AMU/JMI 11th Entrance & Olympiads.",
    category: "FOUNDATION",
    batchLabel: "Junior Scholars",
    classEligibility: "Class 8th, 9th & 10th",
    durationLabel: "12–24 Months",
    lectureCount: 280,
    testCount: 36,
    priceInr: null,
    scholarshipNote: "Up to 100% HGST Scholarship Available",
    isDemoPricing: false,
    thumbnailUrl: "https://thehindguru.com/images/9th-10th.jpg",
    facultyIds: ["fac-minhaz-ahmad", "fac-md-meraj-ansari"],
    outcomes: ["Early analytical thinking for IIT-JEE & NEET", "AMU/JMI 11th Entrance & Maths Olympiad prep"],
    description: "Early foundation coaching for Classes 8, 9 & 10 in Okhla, New Delhi.",
    published: true,
    modules: [],
  },
  {
    id: "course-cuet-clat",
    slug: "cuet-ug-and-clat-mastery",
    title: "CUET-UG & CLAT Entrance Coaching",
    subtitle: "Complete NTA CUET (Languages, NCERT Domain & General Test) + CLAT 22 NLUs Legal & Logical prep.",
    category: "CUET_CLAT",
    batchLabel: "CUET + CLAT 2027",
    classEligibility: "12th Studying / Passed",
    durationLabel: "6–10 Months",
    lectureCount: 220,
    testCount: 30,
    priceInr: null,
    scholarshipNote: "Min. 15% Scholarship on Qualifying",
    isDemoPricing: false,
    thumbnailUrl: "https://thehindguru.com/images/cuet-clat.jpg",
    facultyIds: ["fac-shahid-nawaz-khan", "fac-fozia-tabasum"],
    outcomes: ["CUET Sections IA, II & III mastery", "CLAT 150-question passage drills"],
    description: "Prepares students for DU, JMI, AMU, BHU via CUET-UG and Top NLUs via CLAT.",
    published: true,
    modules: [],
  },
  {
    id: "course-upsc-gs",
    slug: "upsc-civil-services-foundation",
    title: "UPSC Civil Services Foundation (GS + CSAT)",
    subtitle: "Integrated Prelims, Mains & CSAT mentorship program at The Hind Guru Academy, New Delhi.",
    category: "UPSC",
    batchLabel: "Civil Services",
    classEligibility: "Graduates & Final Year Students",
    durationLabel: "12 Months",
    lectureCount: 420,
    testCount: 35,
    priceInr: null,
    scholarshipNote: "Counselling & Scholarship Assessment Available",
    isDemoPricing: false,
    thumbnailUrl: "https://thehindguru.com/images/upsc.jpg",
    facultyIds: ["fac-fozia-tabasum"],
    outcomes: ["NCERT to Standard GS + Editorial Analysis", "Structured answer writing"],
    description: "Comprehensive UPSC Civil Services coaching program.",
    published: true,
    modules: [],
  },
];

export const FALLBACK_LIVE_CLASSES: LiveClass[] = [
  {
    id: "live-1",
    courseId: "course-neet-1yr",
    title: "NCERT Line-by-Line: Human Reproduction & Embryology",
    subject: "Biology",
    topic: "Gametogenesis & Hormonal Regulation",
    facultyId: "fac-dr-md-misbahuddin-azhar",
    facultyName: "Dr. Md Misbahuddin Azhar",
    startsAt: "Today • 5:30 PM IST",
    durationMinutes: 60,
    status: "LIVE",
    meetingUrl: "/live-classes",
    providerMode: "demo",
    isDemo: false,
  },
  {
    id: "live-2",
    courseId: "course-jee-2yr",
    title: "Rotational Dynamics: Moment of Inertia & Rolling",
    subject: "Physics",
    topic: "Parallel Axis Theorem & Pure Rolling",
    facultyId: "fac-ravish-khan",
    facultyName: "Mr. Ravish Khan",
    startsAt: "Tomorrow • 10:00 AM IST",
    durationMinutes: 75,
    status: "UPCOMING",
    meetingUrl: "/live-classes",
    providerMode: "demo",
    isDemo: false,
  },
  {
    id: "live-3",
    courseId: "course-neet-1yr",
    title: "Aldehydes, Ketones & Named Organic Reactions",
    subject: "Chemistry",
    topic: "Aldol Condensation & Cannizzaro Mechanism",
    facultyId: "fac-dwijesh-kumar",
    facultyName: "Mr. Dwijesh Kumar",
    startsAt: "Tomorrow • 2:00 PM IST",
    durationMinutes: 60,
    status: "UPCOMING",
    meetingUrl: "/live-classes",
    providerMode: "demo",
    isDemo: false,
  },
];

export const FALLBACK_SHORTS: GuruShort[] = [
  {
    id: "short-1",
    title: "60-Sec Trick: Carbocation Stability & Hyperconjugation",
    subject: "Chemistry",
    category: "NEET",
    facultyId: "fac-dwijesh-kumar",
    facultyName: "Mr. Dwijesh Kumar",
    durationSeconds: 58,
    thumbnailUrl: "https://thehindguru.com/images/teachers/3.jpg",
    videoPreviewColor: "#2E9E44",
    caption: "Count α-hydrogens adjacent to sp² carbon in 3 seconds",
    likes: 248,
    views: 3420,
    isDemo: false,
  },
  {
    id: "short-2",
    title: "Pulley Constraint Trick for JEE Mains",
    subject: "Physics",
    category: "IIT_JEE",
    facultyId: "fac-ravish-khan",
    facultyName: "Mr. Ravish Khan",
    durationSeconds: 52,
    thumbnailUrl: "https://thehindguru.com/images/teachers/2.jpg",
    videoPreviewColor: "#166534",
    caption: "Virtual work method Σ T·a = 0 solves 90% of string problems",
    likes: 312,
    views: 4890,
    isDemo: false,
  },
  {
    id: "short-3",
    title: "NCERT Cardiac Cycle Mnemonic in 45 Seconds",
    subject: "Biology",
    category: "NEET",
    facultyId: "fac-dr-md-misbahuddin-azhar",
    facultyName: "Dr. Md Misbahuddin Azhar",
    durationSeconds: 45,
    thumbnailUrl: "https://thehindguru.com/images/teachers/1.jpg",
    videoPreviewColor: "#2E9E44",
    caption: "0.8s cycle split into Atrial Systole, Ventricular Systole & Joint Diastole",
    likes: 419,
    views: 6150,
    isDemo: false,
  },
  {
    id: "short-4",
    title: "Fast Integration by Symmetry (King's Property)",
    subject: "Mathematics",
    category: "IIT_JEE",
    facultyId: "fac-minhaz-ahmad",
    facultyName: "Mr. Minhaz Ahmad",
    durationSeconds: 60,
    thumbnailUrl: "https://thehindguru.com/images/teachers/5.jpg",
    videoPreviewColor: "#4F57A6",
    caption: "Replace x with a+b-x to crack definite integrals in 15 seconds",
    likes: 186,
    views: 2740,
    isDemo: false,
  },
];

export const FALLBACK_TESTS: TestSeries[] = [
  {
    id: "test-neet-mock-1",
    slug: "neet-grand-mock-demo-01",
    title: "NEET-UG Practice Mock Test #01",
    category: "NEET",
    description: "NTA-pattern timed objective test covering Physics, Chemistry & Biology (+4 / -1).",
    durationMinutes: 15,
    totalQuestions: 5,
    totalMarks: 20,
    negativeMarking: 1,
    instructions: [
      "Each correct answer awards +4 marks; each wrong MCQ deducts 1 mark.",
      "Countdown timer automatically submits when time expires.",
      "Use Mark for Review to revisit tricky questions before final submission.",
    ],
    isDemo: false,
    published: true,
  },
  {
    id: "test-jee-mock-1",
    slug: "iit-jee-mains-sprint-demo-01",
    title: "IIT-JEE Mains Concept Sprint #01",
    category: "IIT_JEE",
    description: "High-yield Physics, Chemistry & Mathematics sprint including numerical questions.",
    durationMinutes: 15,
    totalQuestions: 4,
    totalMarks: 16,
    negativeMarking: 1,
    instructions: ["MCQs carry +4 / -1 marking.", "Numerical questions have 0 negative marking."],
    isDemo: false,
    published: true,
  },
  {
    id: "test-cuet-mock-1",
    slug: "cuet-general-test-demo-01",
    title: "CUET-UG Section III General Test #01",
    category: "CUET_CLAT",
    description: "Quantitative reasoning, logical puzzles and general awareness (+1 / -0.25).",
    durationMinutes: 10,
    totalQuestions: 3,
    totalMarks: 3,
    negativeMarking: 0.25,
    instructions: ["CUET-UG Section III pattern (+1 mark correct, -0.25 wrong)."],
    isDemo: false,
    published: true,
  },
];

export const FALLBACK_TEST_QUESTIONS: Record<string, TestQuestion[]> = {
  "neet-grand-mock-demo-01": [
    {
      id: "q-neet-1",
      testId: "test-neet-mock-1",
      subject: "Biology",
      prompt: "Which cell organelle is primarily involved in modification, sorting and packaging of proteins for secretion?",
      type: "MCQ",
      options: [
        { id: "a", label: "A", text: "Peroxisome" },
        { id: "b", label: "B", text: "Golgi Apparatus" },
        { id: "c", label: "C", text: "Smooth Endoplasmic Reticulum" },
        { id: "d", label: "D", text: "Centriole" },
      ],
      correctOptionId: "b",
      explanation: "Golgi apparatus modifies and packages proteins from the ER into vesicles (NCERT Class 11 Ch. 8).",
      marks: 4,
      negativeMarks: 1,
    },
    {
      id: "q-neet-2",
      testId: "test-neet-mock-1",
      subject: "Physics",
      prompt: "If a body of mass 2 kg accelerates at 3 m/s² under a single horizontal force, what is the magnitude of the force?",
      type: "MCQ",
      options: [
        { id: "a", label: "A", text: "1.5 N" },
        { id: "b", label: "B", text: "5 N" },
        { id: "c", label: "C", text: "6 N" },
        { id: "d", label: "D", text: "9 N" },
      ],
      correctOptionId: "c",
      explanation: "F = m × a = 2 kg × 3 m/s² = 6 N.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      id: "q-neet-3",
      testId: "test-neet-mock-1",
      subject: "Chemistry",
      prompt: "What is the hybridization of the central Sulphur atom in SF₆?",
      type: "MCQ",
      options: [
        { id: "a", label: "A", text: "sp³d" },
        { id: "b", label: "B", text: "sp³d²" },
        { id: "c", label: "C", text: "sp³" },
        { id: "d", label: "D", text: "dsp²" },
      ],
      correctOptionId: "b",
      explanation: "SF₆ has 6 bond pairs and 0 lone pairs around Sulphur ⇒ sp³d² octahedral.",
      marks: 4,
      negativeMarks: 1,
    },
  ],
  "iit-jee-mains-sprint-demo-01": [
    {
      id: "q-jee-1",
      testId: "test-jee-mock-1",
      subject: "Physics",
      prompt: "A projectile is thrown at 45° with speed 20 m/s (take g = 10 m/s²). What is its horizontal range in metres?",
      type: "NUMERICAL",
      correctNumerical: 40,
      explanation: "Range R = u² sin(2θ) / g = (400 × sin 90°) / 10 = 40 m.",
      marks: 4,
      negativeMarks: 0,
    },
    {
      id: "q-jee-2",
      testId: "test-jee-mock-1",
      subject: "Mathematics",
      prompt: "What is the derivative of f(x) = x³ + 5x at x = 2?",
      type: "MCQ",
      options: [
        { id: "a", label: "A", text: "12" },
        { id: "b", label: "B", text: "17" },
        { id: "c", label: "C", text: "19" },
        { id: "d", label: "D", text: "22" },
      ],
      correctOptionId: "b",
      explanation: "f'(x) = 3x² + 5 ⇒ f'(2) = 12 + 5 = 17.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      id: "q-jee-3",
      testId: "test-jee-mock-1",
      subject: "Chemistry",
      prompt: "What is the pH of a 0.001 M HCl aqueous solution at 298 K?",
      type: "MCQ",
      options: [
        { id: "a", label: "A", text: "1" },
        { id: "b", label: "B", text: "2" },
        { id: "c", label: "C", text: "3" },
        { id: "d", label: "D", text: "4" },
      ],
      correctOptionId: "c",
      explanation: "[H⁺] = 10⁻³ M ⇒ pH = 3.",
      marks: 4,
      negativeMarks: 1,
    },
  ],
  "cuet-general-test-demo-01": [
    {
      id: "q-cuet-1",
      testId: "test-cuet-mock-1",
      subject: "General Test",
      prompt: "Which body conducts the CUET-UG examination in India?",
      type: "MCQ",
      options: [
        { id: "a", label: "A", text: "UGC" },
        { id: "b", label: "B", text: "NTA" },
        { id: "c", label: "C", text: "CBSE" },
        { id: "d", label: "D", text: "AICTE" },
      ],
      correctOptionId: "b",
      explanation: "National Testing Agency (NTA) conducts CUET-UG.",
      marks: 1,
      negativeMarks: 0.25,
    },
    {
      id: "q-cuet-2",
      testId: "test-cuet-mock-1",
      subject: "Logical Reasoning",
      prompt: "Find the next term in the series: 2, 6, 12, 20, 30, ?",
      type: "MCQ",
      options: [
        { id: "a", label: "A", text: "38" },
        { id: "b", label: "B", text: "40" },
        { id: "c", label: "C", text: "42" },
        { id: "d", label: "D", text: "44" },
      ],
      correctOptionId: "c",
      explanation: "Differences increase by +2 (+4, +6, +8, +10, +12 ⇒ 42).",
      marks: 1,
      negativeMarks: 0.25,
    },
  ],
};
