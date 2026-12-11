/**
 * Topper cards shown in the swipe deck in the home hero.
 *
 * To add a photo: put the image in `apps/web/public/images/toppers/` and set `photo`,
 * e.g. photo: "/images/toppers/fahad.jpg". A square, face-centred image works best.
 * Cards without a photo show the student's initial instead.
 * The photos are transparent cut-outs, so the card colour shows behind them.
 *
 * The second card in this list is the one shown in front when the page loads.
 */

export interface TopperCardData {
  id: string;
  name: string;
  /** Small text after the name, e.g. the exam and year. */
  meta: string;
  /** The headline number shown in the first pill. */
  score: string;
  /** College / achievement shown in the dashed pill. */
  detail: string;
  /** Batch line above the button. */
  batch: string;
  /** Course page the "Join this batch" button opens. */
  href: string;
  photo?: string;
}

export const TOPPER_CARDS: TopperCardData[] = [
  { id: "tahir", name: "Mohd. Tahir", meta: "JEE Adv. 2025", score: "AIR 334", detail: "IIT-BHU (CSE)", batch: "IIT-JEE Two Year Program", href: "/courses/iit-jee-mains-advanced-two-year", photo: "/images/toppers/tahir.png" },
  { id: "fahad", name: "Fahad", meta: "NEET 2024", score: "706/720", detail: "VMMC New Delhi", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "/images/toppers/fahad.png" },
  { id: "atiqua", name: "Atiqua", meta: "Class 10, 2026", score: "98.3%", detail: "3rd in Jamia", batch: "Foundation & Jamia Batch", href: "/courses/foundation-9th-10th-olympiad", photo: "/images/toppers/atiqua.png" },
  { id: "areeba", name: "Areeba", meta: "NEET 2024", score: "685/720", detail: "Medical", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "" },
  { id: "keshav", name: "Keshav", meta: "JEE 2024-25", score: "98.43%ile", detail: "JEE Main", batch: "IIT-JEE Two Year Program", href: "/courses/iit-jee-mains-advanced-two-year", photo: "" },
  { id: "mehwish", name: "Mehwish", meta: "Class 10, 2026", score: "97.86%", detail: "Jamia & CBSE topper", batch: "Foundation & Jamia Batch", href: "/courses/foundation-9th-10th-olympiad", photo: "/images/toppers/mehwish.png" },
  { id: "faiz-alam", name: "Faiz Alam", meta: "NEET 2025", score: "571/720", detail: "JNMC, Aligarh", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "/images/toppers/faiz-alam.png" },
  { id: "haseen", name: "Haseen", meta: "NEET 2026", score: "620/720", detail: "Medical", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "/images/toppers/haseen.png" },
  { id: "ayaan", name: "Ayaan", meta: "Jamia JEE 2025", score: "B.Tech CSE", detail: "Jamia Millia Islamia", batch: "IIT-JEE Two Year Program", href: "/courses/iit-jee-mains-advanced-two-year", photo: "" },
  { id: "samiya", name: "Samiya", meta: "NEET 2026", score: "614/720", detail: "NEET-UG 2026", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "/images/toppers/samiya.png" },
  { id: "simra", name: "Simra", meta: "NEET 2026", score: "613/720", detail: "NEET-UG 2026", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "/images/toppers/simra.png" },
  { id: "harsh", name: "Harsh", meta: "NEET 2026", score: "580/720", detail: "NEET-UG 2026", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "/images/toppers/harsh.png" },
  { id: "samiya-fazal", name: "Samiya Fazal", meta: "Class 12 CBSE", score: "97%", detail: "First position, XII", batch: "School Integrated Program", href: "/courses/foundation-9th-10th-olympiad", photo: "/images/toppers/samiya-fazal.png" },
  { id: "abu-bakar", name: "Abu Bakar", meta: "NEET 2026", score: "573/720", detail: "NEET-UG 2026", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "/images/toppers/abu-bakar.png" },
  { id: "sajid", name: "Sajid", meta: "NEET 2026", score: "570/720", detail: "NEET-UG 2026", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "/images/toppers/sajid.png" },
  { id: "alshifa", name: "Alshifa", meta: "Class 10, 2024", score: "100/100", detail: "Maths & Science", batch: "Foundation & Jamia Batch", href: "/courses/foundation-9th-10th-olympiad", photo: "/images/toppers/alshifa.png" },
  { id: "nisha", name: "Nisha", meta: "NEET 2026", score: "567/720", detail: "NEET-UG 2026", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "/images/toppers/nisha.png" },
];
