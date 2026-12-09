import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

/** Default gallery photos. The admin can edit, hide or add photos on top of these. */
export type GalleryCategory = "Campus & People" | "Batches & Events" | "Programmes";

export type GalleryPhoto = {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  src: string;
  /** width / height of the source image — drives the justified layout so nothing is cropped. */
  ratio: number;
};

const IMG = "https://thehindguru.com/images";

export const DEFAULT_GALLERY: GalleryPhoto[] = [
  {
    id: "founder",
    title: "Founder & Managing Director",
    caption: `${HIND_GURU_SITE_DATA.brand.director} — “Padho, aage badho.”`,
    category: "Campus & People",
    src: `${IMG}/about/about.jpg`,
    ratio: 570 / 430,
  },
  {
    id: "hamdard-batch",
    title: "Hamdard Batch — NEET Repeaters 2027",
    caption: "Toppers Haseen (620), Faizalam (571), Fahad (706) and Tahir (JEE Adv. AIR 334).",
    category: "Batches & Events",
    src: `${IMG}/1.jpg`,
    ratio: 1920 / 601,
  },
  {
    id: "achievers",
    title: "Our Medical Achievers",
    caption: "Hind Guru alumni now studying at medical colleges across India.",
    category: "Campus & People",
    src: `${IMG}/achievement-cover.jpg`,
    ratio: 801 / 401,
  },
  {
    id: "neet",
    title: "NEET-UG Medical",
    caption: "Four-year, two-year, one-year and crash courses for medical aspirants.",
    category: "Programmes",
    src: `${IMG}/neet.jpg`,
    ratio: 350 / 301,
  },
  {
    id: "residential",
    title: "Free Residential Coaching — AIR-1 Batch",
    caption: "20 seats (10 girls, 10 boys) for NEET 2027, selected on merit.",
    category: "Batches & Events",
    src: `${IMG}/2.jpg`,
    ratio: 1920 / 600,
  },
  {
    id: "iit-jee",
    title: "IIT-JEE Engineering",
    caption: "Physics, Chemistry & Mathematics for JEE Mains and Advanced.",
    category: "Programmes",
    src: `${IMG}/iit-jee.jpg`,
    ratio: 351 / 302,
  },
  {
    id: "foundation",
    title: "Foundation — Class 9th & 10th",
    caption: "Boards, Olympiads, NTSE and AMU / JMI entrance preparation.",
    category: "Programmes",
    src: `${IMG}/9th-10th.jpg`,
    ratio: 351 / 302,
  },
  {
    id: "campus",
    title: "Coaching Campus & School Integrated Program",
    caption: "Residential campus with separate wings for girls & boys, library and sports area.",
    category: "Campus & People",
    src: `${IMG}/5.jpg`,
    ratio: 1920 / 601,
  },
  {
    id: "amu-jamia",
    title: "AMU / Jamia 9th & 11th Entrance 2027",
    caption: "Complete session with live & recorded classes, PYQs and DPPs.",
    category: "Batches & Events",
    src: `${IMG}/3.jpg`,
    ratio: 1920 / 601,
  },
  {
    id: "cuet-clat",
    title: "CUET & CLAT",
    caption: "Central universities and the 22 National Law Universities.",
    category: "Programmes",
    src: `${IMG}/cuet-clat.jpg`,
    ratio: 351 / 302,
  },
  {
    id: "upsc",
    title: "UPSC — IAS / PCS",
    caption: "GS + CSAT integrated civil services mentorship.",
    category: "Programmes",
    src: `${IMG}/upsc.jpg`,
    ratio: 351 / 302,
  },
  {
    id: "olympiad",
    title: "Hind Inter-School Maths Olympiad",
    caption: "For Class 8th, 9th & 10th — cash prizes for the top three ranks.",
    category: "Batches & Events",
    src: `${IMG}/4.jpg`,
    ratio: 1920 / 601,
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = ["Campus & People", "Batches & Events", "Programmes"];
