/** Small seeded random generator (mulberry32), so one seed always gives the same order. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fresh random seed for one test attempt. */
export function newSeed(): number {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    return crypto.getRandomValues(new Uint32Array(1))[0]!;
  }
  return Math.floor(Math.random() * 4294967296);
}

/** Fisher-Yates shuffle of a copy of `list`, driven by `next()`. */
function shuffleWith<T>(list: readonly T[], next: () => number): T[] {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

type Shufflable = { options?: { id: string }[] };

/**
 * Shuffles a test for one attempt: the questions and the options inside each question
 * come in a random order, so two students sitting the same test see different papers.
 * Answers are stored by question id and option id, so scoring is unaffected.
 */
export function shuffleTest<Q extends Shufflable>(questions: readonly Q[], seed: number): Q[] {
  const next = rng(seed);
  return shuffleWith(questions, next).map((q) => (q.options ? { ...q, options: shuffleWith(q.options, next) } : q));
}
