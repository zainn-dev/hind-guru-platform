/**
 * DEMO testimonials for the home page marquee (components/home/ReviewsSection.tsx).
 * Placeholder text so the section looks full until real reviews come in:
 * replace these with genuine parent/student reviews, or add real ones from /admin → Reviews
 * (those, and live Google reviews, are shown before these).
 */
export type DemoTestimonial = { id: string; name: string; role: string; rating: number; text: string };

export const DEMO_TESTIMONIALS: DemoTestimonial[] = [
  {
    id: "demo-1",
    name: "Rehana Khan",
    role: "Parent · NEET 2026 batch",
    rating: 5,
    text: "Weekly test reports and regular parent meetings meant we always knew exactly where our daughter stood. The faculty genuinely cares.",
  },
  {
    id: "demo-2",
    name: "Aman Verma",
    role: "Student · JEE Main",
    rating: 5,
    text: "Doubt sessions after every class were the game changer for me. No question was ever too small for the teachers here.",
  },
  {
    id: "demo-3",
    name: "Sana Parveen",
    role: "Student · Class 10 Foundation",
    rating: 5,
    text: "Concepts are taught from the basics with lots of practice. My Maths and Science marks jumped within one term.",
  },
  {
    id: "demo-4",
    name: "Mohd. Imran",
    role: "Parent · Okhla (Boys) campus",
    rating: 5,
    text: "Disciplined environment, separate campuses and a safe hostel. As a parent that peace of mind matters a lot.",
  },
  {
    id: "demo-5",
    name: "Priya Sharma",
    role: "Student · NEET Dropper batch",
    rating: 4,
    text: "The test series felt exactly like the real exam. Analysing every mock with my mentor helped me fix my weak chapters.",
  },
  {
    id: "demo-6",
    name: "Faizan Ali",
    role: "Student · HGST scholar",
    rating: 5,
    text: "I got a tuition scholarship through HGST, which made coaching possible for my family. Very grateful to the academy.",
  },
];
