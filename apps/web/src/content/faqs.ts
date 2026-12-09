/** Default FAQs (home page shows the first four). The admin can edit, hide or add questions. */
export type Faq = { id: string; q: string; a: string };

export const DEFAULT_FAQS: Faq[] = [
  {
    id: "faq-what-courses-does-the-hind-guru-academy-",
    q: "What courses does The Hind Guru Academy offer?",
    a: "We offer Four-Year, Two-Year, One-Year and Crash Courses for NEET-UG (Medical) and IIT-JEE (Mains & Advanced), Foundation programs for Classes 8th, 9th & 10th, The Knowledge Train Program for 11th pass students, CUET-UG & CLAT, and UPSC Civil Services.",
  },
  {
    id: "faq-where-are-the-hind-guru-academy-campuses",
    q: "Where are The Hind Guru Academy campuses located?",
    a: "Head Office & Girls Campus: D-6, AFE-1, Thokar No. 3, Kalindi Kunj Road, Abul Fazal Enclave, Jamia Nagar, Okhla, New Delhi - 110025. Boys Campus: D-307, Radiance Building, Okhla. We also have a centre at Jamia Hamdard and The Hind Guru International School in Shamli (U.P.).",
  },
  {
    id: "faq-are-scholarships-available-for-admission",
    q: "Are scholarships available for admission?",
    a: "Yes. Through the Hind Guru Scholarship Test (HGST) and merit criteria, deserving students can receive up to 100% scholarship on tuition fee.",
  },
  {
    id: "faq-what-facilities-are-provided-at-the-acad",
    q: "What facilities are provided at the academy?",
    a: "A library with 1,000+ books, highly experienced faculty, separate Boys & Girls campuses, Shams Hostel, daily lectures, doubt-clearing sessions, weekly tests, regular parent feedback and online support.",
  },
  {
    id: "faq-how-do-i-apply-for-admission-or-scholars",
    q: "How do I apply for admission or scholarship?",
    a: "Visit our Contact page, fill out the enquiry form, or call +91-9206961786. Students can earn up to 100% tuition scholarship through the Hind Guru Scholarship Test (HGST).",
  },
  {
    id: "faq-which-boards-and-exams-are-covered",
    q: "Which boards and exams are covered?",
    a: "NEET-UG, IIT-JEE (Mains & Advanced), Foundation (8th, 9th & 10th), AMU/JMI 11th Entrance, CUET-UG, CLAT, UPSC & Class 11–12 Boards.",
  },
  {
    id: "faq-is-there-a-safe-campus-for-girl-students",
    q: "Is there a safe campus for girl students?",
    a: "Yes. The Hind Guru Academy runs separate campuses for boys and girls, with a nurturing, disciplined and safe environment for every student.",
  },
  {
    id: "faq-what-is-the-hgst-scholarship-test",
    q: "What is the HGST scholarship test?",
    a: "The Hind Guru Scholarship Test (HGST) is our merit-based admission test. Depending on performance, students can receive a tuition scholarship of up to 100%.",
  },
  {
    id: "faq-are-classes-available-online-as-well-as-",
    q: "Are classes available online as well as offline?",
    a: "Yes. Our classroom programs at Okhla are supported by live online classes, recorded lectures, study materials and an online test series.",
  },
  {
    id: "faq-how-do-guru-ai-guru-connect-and-quick-me",
    q: "How do Guru AI, Guru Connect and Quick Meet work?",
    a: "Guru AI provides instant 24/7 academic help, Guru Connect enables private student-to-faculty messaging without sharing phone numbers, and Guru Quick Meet lets you reserve 1-on-1 faculty doubt slots.",
  },
];
