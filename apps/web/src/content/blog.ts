import type { Post } from "../lib/schemas";

/**
 * Built-in articles that ship with the site so the blog is never empty.
 * Articles written in the admin dashboard appear alongside these; an admin article with the same
 * slug replaces the built-in one.
 */
export const STARTER_POSTS: Post[] = [
  {
    id: "starter-choose-neet-coaching",
    slug: "how-to-choose-neet-coaching-checklist-for-parents",
    title: "How to choose the right NEET coaching: a checklist for parents",
    excerpt:
      "Batch size, doubt support, tests, safety and fees — ten questions to ask before you pay any coaching institute.",
    published: true,
    publishedAt: "2026-12-01T09:00:00.000Z",
    createdAt: "2026-12-01T09:00:00.000Z",
    updatedAt: "2026-12-01T09:00:00.000Z",
    body: `Choosing a coaching institute for NEET is one of the biggest decisions a family makes. Advertisements all look alike, so it helps to walk in with a list of questions. Here is the checklist our counsellors suggest — use it for any institute, including ours.

## 1. How many students sit in one batch?

A teacher can only notice who is struggling when the room is small enough. Ask for the exact batch size, not the size of the hall.

## 2. Who will actually teach my child?

Ask for the names of the Physics, Chemistry and Biology teachers of *your* batch, and how long they have been teaching NEET. Meet at least one of them before you decide.

## 3. What happens when my child has a doubt?

Good institutes have fixed doubt-clearing hours every day, not just "ask after class". Find out whether doubts can also be asked online in the evening.

## 4. How often are tests held, and what happens after a test?

Weekly tests matter only if someone sits with the student afterwards to go through mistakes. Ask to see a sample test analysis.

## 5. Will I, as a parent, be kept informed?

Ask how attendance and marks are shared with parents and how often parent–teacher meetings happen.

## 6. Is the study material based on NCERT?

NEET Biology and Chemistry lean heavily on NCERT. Coaching notes should build on NCERT, not replace it.

## 7. Is the campus safe and close enough?

Daily travel of two hours eats into study time. For girls, many parents prefer a separate girls' campus. If your child will stay away from home, visit the hostel and the mess yourself.

## 8. Are there scholarships?

Most institutes run a scholarship test. Ask what score earns what percentage, and whether the scholarship continues in the second year.

## 9. What is the total fee — including everything?

Ask for the full amount in writing: tuition, material, tests, hostel and any later charges, plus the refund policy.

## 10. Can I attend a demo class?

A demo class tells you more than any brochure. Let your child sit in one and ask them honestly how it felt.

---

### How The Hind Guru Academy answers these questions

We run separate Boys and Girls campuses in Okhla, New Delhi, with a hostel, daily lectures, doubt-clearing sessions, weekly tests and regular parent feedback. Through the **Hind Guru Scholarship Test (HGST)**, students can earn up to **100% scholarship** on the tuition fee.

[Register for HGST](/scholarship) or [book a free counselling session](/contact) and bring this checklist with you.`,
  },
  {
    id: "starter-class-11-neet-plan",
    slug: "neet-preparation-in-class-11-a-simple-plan",
    title: "Starting NEET preparation in Class 11: a simple plan that works",
    excerpt:
      "Class 11 decides half of your NEET syllabus. A practical weekly routine, how to use NCERT, and the mistakes to avoid.",
    published: true,
    publishedAt: "2026-11-20T09:00:00.000Z",
    createdAt: "2026-11-20T09:00:00.000Z",
    updatedAt: "2026-11-20T09:00:00.000Z",
    body: `Roughly half of the NEET syllabus comes from Class 11. Students who treat Class 11 as a "warm-up year" usually spend Class 12 trying to catch up. The good news: a steady routine started early is enough — you do not need 14-hour days.

## Make NCERT your base

Read every Biology and Chemistry chapter from NCERT line by line, including diagrams, tables and examples. Mark lines you keep forgetting and revise them every weekend. For Physics, NCERT builds the concepts; practise numericals from your coaching sheets on top of it.

## A weekly routine you can keep

- **Every school day:** 3–4 focused hours after school — one hour revising what was taught that day, the rest on practice questions.
- **Every day, 30 minutes:** Biology NCERT reading. Small, daily reading beats a weekend marathon.
- **Twice a week:** a timed chapter test. Sit at a table, set a timer, no phone.
- **Sunday:** go through every mistake of the week and write it in an "error notebook". Re-attempt those questions next Sunday.

## Do not skip the "boring" chapters

Units and measurements, mole concept, and the early Biology chapters on classification feel dry, but they come back again and again in later chapters and in the exam.

## Balance school and coaching

Board exams still matter, and school practicals and internal marks are part of your record. Keep a simple timetable that shows school, coaching, self-study and sleep — and protect the sleep.

## Mistakes to avoid

1. Collecting too many books. One good question bank per subject is enough.
2. Watching lectures without solving questions.
3. Ignoring weak chapters until Class 12.
4. Comparing your marks with others after every test instead of fixing your own mistakes.

## When to ask for help

If the same type of question keeps going wrong for two weeks, ask a teacher the same day. At The Hind Guru Academy, daily doubt-clearing sessions and weekly tests are built into every NEET batch for exactly this reason.

Want a plan built for you? [Book a free counselling session](/contact) or [take the HGST scholarship test](/scholarship).`,
  },
];
