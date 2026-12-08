/**
 * Topper cards shown in the swipe deck in the home hero.
 *
 * To add a photo: put the image in `apps/web/public/images/toppers/` and set `photo`,
 * e.g. photo: "/images/toppers/fahad.jpg". A square, face-centred image works best.
 * Cards without a photo show the student's initial instead.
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
  { id: "tahir", name: "Mohd. Tahir", meta: "JEE Adv. 2025", score: "AIR 334", detail: "IIT-BHU (CSE)", batch: "IIT-JEE Two Year Program", href: "/courses/iit-jee-mains-advanced-two-year", photo: "" },
  { id: "fahad", name: "Fahad", meta: "NEET 2024", score: "706/720", detail: "VMMC New Delhi", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "" },
  { id: "atiqua", name: "Atiqua", meta: "Class 10, 2026", score: "98.3%", detail: "3rd in Jamia", batch: "Foundation & Jamia Batch", href: "/courses/foundation-9th-10th-olympiad", photo: "" },
  { id: "areeba", name: "Areeba", meta: "NEET 2024", score: "685/720", detail: "Medical", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "" },
  { id: "keshav", name: "Keshav", meta: "JEE 2024-25", score: "98.43%ile", detail: "JEE Main", batch: "IIT-JEE Two Year Program", href: "/courses/iit-jee-mains-advanced-two-year", photo: "" },
  { id: "mehwish", name: "Mehwish", meta: "Class 10, 2026", score: "97.86%", detail: "Jamia & CBSE topper", batch: "Foundation & Jamia Batch", href: "/courses/foundation-9th-10th-olympiad", photo: "" },
  { id: "faiz-alam", name: "Faiz Alam", meta: "NEET 2025", score: "571/720", detail: "JNMC, Aligarh", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "" },
  { id: "haseen", name: "Haseen", meta: "NEET 2026", score: "620/720", detail: "Medical", batch: "NEET Medical Program", href: "/courses/neet-one-year-classroom-digital", photo: "" },
  { id: "ayaan", name: "Ayaan", meta: "Jamia JEE 2025", score: "B.Tech CSE", detail: "Jamia Millia Islamia", batch: "IIT-JEE Two Year Program", href: "/courses/iit-jee-mains-advanced-two-year", photo: "" },
];
