import { env } from "../config/env";

export interface GuruAiResult {
  reply: string;
  providerMode: "demo" | "live";
}

const CANNED_SUBJECT_HINTS: Record<string, string> = {
  Physics:
    "1. **Identify the system & forces** (draw a clear Free Body Diagram).\n2. **Select the governing law**: Newton's 2nd Law ($F_{net} = m a$), Conservation of Mechanical Energy, or Impulse-Momentum.\n3. **Check units & boundary cases** before picking an MCQ option.",
  Chemistry:
    "1. **Spot the functional group / reagent** (nucleophile vs electrophile, oxidizing vs reducing agent).\n2. **Analyze electronic effects** (Inductive, Resonance, Hyperconjugation) and carbocation stability ($3^\\circ > 2^\\circ > 1^\\circ$).\n3. **Verify stereochemistry** (SN1 racemization vs SN2 inversion).",
  Biology:
    "1. **Anchor strictly to NCERT lines & diagrams** — over 90% of NEET Biology questions map directly to NCERT text.\n2. **Compare & contrast** key pathways (e.g., C3 vs C4 cycle, Mitosis vs Meiosis I).\n3. **Recall high-yield exceptions** in Plant Kingdom & Animal Physiology.",
  Mathematics:
    "1. **Check domain & constraints first** (denominators $\\neq 0$, log arguments $> 0$).\n2. **Simplify via substitution or symmetry** before expanding.\n3. **Verify edge values** ($x = 0, 1, -1$) to eliminate distractors in JEE Mains.",
  CUET:
    "1. **Section IA/IB**: Skim comprehension passage structure first, then answer vocabulary-in-context.\n2. **Section II**: Stick strictly to Class 12 NCERT chapters.\n3. **Section III (General Test)**: Attempt numerical & logical reasoning blocks in 25-minute sprints.",
};

export async function generateGuruAiResponse(prompt: string, subject: string): Promise<GuruAiResult> {
  // Provider-independent adapter: if real API key is configured, call external provider here.
  if (env.aiApiKey && env.aiProvider !== "demo") {
    // Future live adapter hook (OpenAI / Gemini / Anthropic via env.aiApiKey)
    return {
      reply: `[Live Provider: ${env.aiProvider}] Received prompt for ${subject}: "${prompt}".`,
      providerMode: "live",
    };
  }

  const normalized = prompt.toLowerCase();
  const hint = CANNED_SUBJECT_HINTS[subject] || CANNED_SUBJECT_HINTS.Physics;

  if (normalized.includes("newton")) {
    return {
      providerMode: "demo",
      reply:
        `**[Demo Mode — Guru AI Tutor • ${subject}]**\n\n` +
        `### Newton's Three Laws of Motion (Simple Breakdown)\n` +
        `1. **First Law (Inertia):** An object stays at rest or moves with constant velocity unless a net external force acts on it.\n` +
        `2. **Second Law ($\\vec{F}_{net} = m\\vec{a}$):** Acceleration is directly proportional to net force and inversely proportional to mass.\n` +
        `3. **Third Law (Action–Reaction):** Forces always occur in equal and opposite pairs acting on **two different bodies**.\n\n` +
        `💡 **Hind Guru Exam Tip:** Always draw separate FBDs before applying $F = ma$ on pulley or wedge problems!`,
    };
  }

  if (normalized.includes("7-day") || normalized.includes("seven-day") || normalized.includes("revision plan")) {
    return {
      providerMode: "demo",
      reply:
        `**[Demo Mode — Guru AI 7-Day Revision Plan • ${subject}]**\n\n` +
        `- **Day 1–2:** High-weightage core chapters + NCERT summary notes\n` +
        `- **Day 3–4:** Timed PYQ sprint (last 8 years) + mistake notebook\n` +
        `- **Day 5:** Formula & reaction-mechanism rapid drill + Guru Shorts review\n` +
        `- **Day 6:** Full-length Mock Test in Hind Guru Exam Engine\n` +
        `- **Day 7:** Error analysis + 1-on-1 doubt clearance via Guru Quick Meet`,
    };
  }

  if (normalized.includes("neet") && normalized.includes("practice")) {
    return {
      providerMode: "demo",
      reply:
        `**[Demo Mode — Sample NEET Practice Set]**\n\n` +
        `1. *Biology:* Which organelle is responsible for packaging and modification of glycoproteins? *(Ans: Golgi apparatus)*\n` +
        `2. *Physics:* Dimensional formula of Planck's constant matches which quantity? *(Ans: Angular momentum, $[ML^2T^{-1}]$)*\n` +
        `3. *Chemistry:* Which hybridization does $SF_6$ exhibit? *(Ans: $sp^3d^2$, Octahedral)*\n\n` +
        `👉 Head to **Test Series** to attempt a full timed NEET mock test with negative marking!`,
    };
  }

  return {
    providerMode: "demo",
    reply:
      `**[Demo Mode — Guru AI Academic Assistant • ${subject}]**\n\n` +
      `Here is a structured approach to your question: *"${prompt}"*\n\n` +
      `${hint}\n\n` +
      `> *Note: Guru AI is running in Demo Adapter mode because no external AI API key is configured in \`.env\`. For live faculty doubt solving, use **Guru Connect** or book a **Guru Quick Meet**!*`,
  };
}
