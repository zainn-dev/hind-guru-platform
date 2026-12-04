import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { createHindGuruClient } from "@hind-guru/api-client";

export const MOBILE_API_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export const mobileApi = createHindGuruClient({
  baseUrl: MOBILE_API_URL,
});

export const MOBILE_COURSES = [
  {
    id: "course-neet-1yr",
    title: "NEET-UG One Year Program",
    category: "NEET",
    eligibility: "12th Studying / Passed",
    duration: "12 Months • 360+ Lectures",
    fee: "₹42,000 (Demo)",
    scholarship: "Up to 90% Scholarship",
    highlights: ["NCERT Line-by-Line Biology", "Weekly 180-MCQ Mock Tests", "1-on-1 Quick Meet"],
  },
  {
    id: "course-jee-2yr",
    title: "IIT-JEE (Mains & Advanced) 2-Year",
    category: "IIT_JEE",
    eligibility: "10th Passed / Class 11",
    duration: "24 Months • 680+ Lectures",
    fee: "₹76,000 (Demo)",
    scholarship: "Up to 90% Scholarship",
    highlights: ["Physics, Chemistry & Maths Mastery", "Rank Enhancement Workshops", "Weekly CBT Mocks"],
  },
  {
    id: "course-knowledge-train",
    title: "The Knowledge Train Program",
    category: "IIT_JEE",
    eligibility: "11th Pass Students (NEET & JEE)",
    duration: "12 Months • 380+ Lectures",
    fee: "₹44,000 (Demo)",
    scholarship: "Featured on thehindguru.com",
    highlights: ["Class 11 Bridge + Class 12 Boards", "Daily Assessment & Parent Feedback"],
  },
  {
    id: "course-foundation-9-10",
    title: "Foundation Coaching (8th, 9th & 10th)",
    category: "FOUNDATION",
    eligibility: "Class 8, 9 & 10",
    duration: "12–24 Months",
    fee: "₹28,000 (Demo)",
    scholarship: "AMU/JMI 11th + Olympiads",
    highlights: ["Strong Science & Maths Base", "Safe Environment for Girls"],
  },
  {
    id: "course-cuet-clat",
    title: "CUET-UG & CLAT Coaching",
    category: "CUET_CLAT",
    eligibility: "12th Studying / Passed",
    duration: "6–10 Months",
    fee: "₹24,000 (Demo)",
    scholarship: "Min. 15% Scholarship",
    highlights: ["CUET Sections IA, II & III", "CLAT 22 NLUs Passage Drills"],
  },
  {
    id: "course-upsc-gs",
    title: "UPSC Civil Services Foundation",
    category: "UPSC",
    eligibility: "Graduates & Final Year",
    duration: "12 Months",
    fee: "Counselling Required",
    scholarship: "Okhla Campus & Online",
    highlights: ["Prelims + Mains + CSAT", "1000+ Book Library Access"],
  },
];

export const MOBILE_MOCK_TEST = {
  title: "NEET-UG Quick Sprint #01 (Demo)",
  durationSeconds: 300,
  questions: [
    {
      id: "mq-1",
      subject: "Biology",
      prompt: "Which cell organelle packages and modifies proteins for secretion?",
      options: [
        { id: "a", text: "Peroxisome" },
        { id: "b", text: "Golgi Apparatus" },
        { id: "c", text: "Centriole" },
        { id: "d", text: "Ribosome" },
      ],
      correct: "b",
      explanation: "Golgi apparatus packages ER proteins into secretory vesicles (NCERT Ch. 8).",
    },
    {
      id: "mq-2",
      subject: "Physics",
      prompt: "A 2 kg body accelerates at 3 m/s². What is the net force acting on it?",
      options: [
        { id: "a", text: "1.5 N" },
        { id: "b", text: "5 N" },
        { id: "c", text: "6 N" },
        { id: "d", text: "9 N" },
      ],
      correct: "c",
      explanation: "By Newton's 2nd Law, F = m × a = 2 × 3 = 6 N.",
    },
    {
      id: "mq-3",
      subject: "Chemistry",
      prompt: "What is the hybridization of Sulphur in SF₆?",
      options: [
        { id: "a", text: "sp³d" },
        { id: "b", text: "sp³d²" },
        { id: "c", text: "sp³" },
        { id: "d", text: "dsp²" },
      ],
      correct: "b",
      explanation: "6 bond pairs + 0 lone pairs ⇒ octahedral sp³d².",
    },
  ],
};

export const MOBILE_SHORTS = [
  {
    id: "ms-1",
    title: "60-Sec Carbocation Hyperconjugation",
    faculty: "Mr. Razi Akhtar",
    subject: "Chemistry",
    likes: 248,
  },
  {
    id: "ms-2",
    title: "Pulley Constraint Virtual Work Trick",
    faculty: "Mr. Zameer Ahmad",
    subject: "Physics",
    likes: 312,
  },
  {
    id: "ms-3",
    title: "NCERT Cardiac Cycle in 45 Seconds",
    faculty: "Mr. Danish Kalim",
    subject: "Biology",
    likes: 419,
  },
];

export { HIND_GURU_SITE_DATA };
