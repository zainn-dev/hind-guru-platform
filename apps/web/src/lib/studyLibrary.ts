// Real study material of The Hind Guru Academy, served as static PDFs from
// /public/docs. Notes live under /docs/notes, batch test papers and their
// answer keys under /docs/papers/<batch>.

export type DocFile = { href: string; pages: number; mb: number };

export type Note = {
  id: string;
  subject: "Physics" | "Chemistry" | "Botany" | "Zoology";
  title: string;
  detail: string;
  file: DocFile;
};

export type PaperTest = {
  id: string;
  label: string;
  date: string; // ISO yyyy-mm-dd
  topics: [string, string][];
  paper: DocFile;
  key?: DocFile;
  keyLabel?: string;
};

export type PaperBatch = {
  id: string;
  exam: "NEET" | "JEE";
  name: string;
  classLabel: string;
  blurb: string;
  marks: string;
  tests: PaperTest[];
};

const f = (href: string, pages: number, mb: number): DocFile => ({ href, pages, mb });

const N = "/docs/notes/class-11";

export const NOTES: Note[] = [
  { id: "phy-basic-maths", subject: "Physics", title: "Basic Mathematics used in Physics", detail: "Quadratics, binomial, trigonometry, differentiation & integration", file: f(`${N}/physics-basic-mathematics.pdf`, 3, 1.2) },
  { id: "phy-units", subject: "Physics", title: "Units & Measurement", detail: "SI units, dimensions, errors and significant figures", file: f(`${N}/physics-units-and-measurement.pdf`, 21, 0.6) },
  { id: "chem-module-1", subject: "Chemistry", title: "Chemistry Module 1 (3 chapters)", detail: "Some Basic Concepts · Structure of Atom · Periodic Classification", file: f(`${N}/chemistry-module-1.pdf`, 184, 3.4) },
  { id: "chem-basic", subject: "Chemistry", title: "Some Basic Concepts of Chemistry", detail: "Mole concept, stoichiometry and concentration terms", file: f(`${N}/chemistry-some-basic-concepts.pdf`, 62, 0.8) },
  { id: "chem-bonding", subject: "Chemistry", title: "Chemical Bonding & Molecular Structure", detail: "Ionic & covalent bonds, VSEPR, hybridisation, MOT", file: f(`${N}/chemistry-chemical-bonding.pdf`, 87, 2.8) },
  { id: "chem-thermo", subject: "Chemistry", title: "Thermodynamics", detail: "Laws of thermodynamics, enthalpy, entropy and Gibbs energy", file: f(`${N}/chemistry-thermodynamics.pdf`, 73, 1.4) },
  { id: "bot-living-world", subject: "Botany", title: "The Living World", detail: "Characteristics of life, taxonomy and nomenclature", file: f(`${N}/botany-the-living-world.pdf`, 20, 0.5) },
  { id: "bot-classification", subject: "Botany", title: "Biological Classification", detail: "Five-kingdom system: Monera, Protista, Fungi, viruses", file: f(`${N}/botany-biological-classification.pdf`, 36, 1.1) },
  { id: "bot-photosynthesis", subject: "Botany", title: "Photosynthesis in Higher Plants", detail: "Light reaction, Calvin cycle, C4 pathway, photorespiration", file: f(`${N}/botany-photosynthesis.pdf`, 31, 1.1) },
  { id: "bot-respiration", subject: "Botany", title: "Respiration in Plants", detail: "Glycolysis, Krebs cycle, ETS and respiratory quotient", file: f(`${N}/botany-respiration-in-plants.pdf`, 26, 1.0) },
  { id: "zoo-animal-kingdom", subject: "Zoology", title: "Animal Kingdom", detail: "Basis of classification and all animal phyla", file: f(`${N}/zoology-animal-kingdom.pdf`, 45, 1.8) },
  { id: "zoo-structural", subject: "Zoology", title: "Structural Organisation in Animals", detail: "Animal tissues, cockroach and frog", file: f(`${N}/zoology-structural-organisation-in-animals.pdf`, 38, 1.4) },
  { id: "zoo-breathing", subject: "Zoology", title: "Breathing & Exchange of Gases", detail: "Respiratory organs, mechanism, volumes and transport of gases", file: f(`${N}/zoology-breathing-and-exchange-of-gases.pdf`, 30, 0.7) },
  { id: "zoo-module-2", subject: "Zoology", title: "Zoology Module 2 (6 chapters)", detail: "Breathing · Body Fluids · Excretion · Locomotion · Neural & Chemical Control", file: f(`${N}/zoology-module-2.pdf`, 174, 4.4) },
];

const p = (batch: string, name: string, pages: number, mb: number) => f(`/docs/papers/${batch}/${name}.pdf`, pages, mb);

export const PAPER_BATCHES: PaperBatch[] = [
  {
    id: "r27-neet",
    exam: "NEET",
    name: "Ranker-27 (R-27)",
    classLabel: "Class 11 · NEET 2027",
    blurb: "Weekly Test & Discussion Series for the Ranker batch.",
    marks: "180 min · 720 marks",
    tests: [
      { id: "r27-t1", label: "Test 01", date: "2026-05-02", topics: [["Physics", "Dimensions & Errors, Application of Dimensions"], ["Chemistry", "Some Basic Concepts of Chemistry"], ["Botany", "Biological Classification"], ["Zoology", "Epithelial & Connective Tissue"]], paper: p("r27-neet", "test-01-paper", 18, 2.4), key: p("r27-neet", "test-01-answer-key", 2, 0.1) },
      { id: "r27-t2", label: "Test 02", date: "2026-05-18", topics: [["Physics", "Kinematics"], ["Chemistry", "Mole Concept & Redox"], ["Botany", "Algae + Bryophytes"], ["Zoology", "Cockroach"]], paper: p("r27-neet", "test-02-paper", 16, 3.1), key: p("r27-neet", "test-02-answer-key", 2, 0.2) },
      { id: "r27-t3", label: "Test 03", date: "2026-06-14", topics: [["Physics", "Motion in a Plane with Projectile"], ["Chemistry", "Atomic Structure"], ["Botany", "Photosynthesis in Higher Plants, Pteridophytes, Gymnosperms"], ["Zoology", "Frog + Carbohydrates, Amino Acids, Proteins"]], paper: p("r27-neet", "test-03-paper", 18, 3.1), key: p("r27-neet", "test-03-answer-key", 2, 0.2) },
      { id: "r27-t4", label: "Test 04 (Set-A)", date: "2026-06-21", topics: [["Physics", "Newton's Laws of Motion"], ["Chemistry", "Atomic Structure"], ["Botany", "Photosynthesis in Higher Plants"], ["Zoology", "Nucleic Acids, Lipids, Enzymes (starting part)"]], paper: p("r27-neet", "test-04-paper", 15, 3.2), key: p("r27-neet", "test-04-answer-key", 2, 0.2) },
      { id: "r27-t5", label: "Test 05", date: "2026-06-27", topics: [["Physics", "Friction"], ["Chemistry", "Periodic Table & Periodicity"], ["Botany", "Respiration in Plants"], ["Zoology", "Biomolecules (complete)"]], paper: p("r27-neet", "test-05-paper", 15, 3.0), key: p("r27-neet", "test-05-answer-key", 2, 0.1) },
      { id: "r27-t6", label: "Test 06", date: "2026-07-04", topics: [["Physics", "Friction + Work, Power & Energy"], ["Chemistry", "Periodic Table & Periodicity"], ["Botany", "Respiration in Plants"], ["Zoology", "Breathing & Exchange up to Mechanism of Breathing"]], paper: p("r27-neet", "test-06-paper", 17, 3.2), key: p("r27-neet", "test-06-answer-key", 2, 0.1) },
      { id: "r27-t7", label: "Test 07", date: "2026-07-11", topics: [["Physics", "NLM + Work, Power & Energy"], ["Chemistry", "Periodicity + Chemical Bonding"], ["Botany", "Respiration in Plants"], ["Zoology", "Pulmonary Volumes & Capacities, Exchange and Transport of Oxygen"]], paper: p("r27-neet", "test-07-paper", 17, 3.4), key: p("r27-neet", "test-07-answer-key", 2, 0.1) },
    ],
  },
  {
    id: "s10-neet",
    exam: "NEET",
    name: "S-10 NEET",
    classLabel: "Class 11 · NEET",
    blurb: "Test & Discussion Series for the Class 11 S-10 NEET batch.",
    marks: "180 min · 720 marks",
    tests: [
      { id: "s10n-t1", label: "Test 01", date: "2026-05-26", topics: [["Physics", "Units, Dimensions & Measurements"], ["Chemistry", "Some Basic Concepts of Chemistry"], ["Botany", "The Living World"], ["Zoology", "Tissue"]], paper: p("s10-neet", "test-01-paper", 14, 2.8), key: p("s10-neet", "test-01-answer-key", 2, 0.1) },
      { id: "s10n-t2", label: "Test 02", date: "2026-06-14", topics: [["Physics", "Differentiation & Integration"], ["Chemistry", "Quantum Numbers, Aufbau Principle, Electronic Configuration"], ["Botany", "Kingdom Monera, Protista, Fungi"], ["Zoology", "Carbohydrates, Amino Acids & Proteins"]], paper: p("s10-neet", "test-02-paper", 13, 2.9), key: p("s10-neet", "test-02-answer-key", 2, 0.1) },
      { id: "s10n-t3", label: "Test 03", date: "2026-06-21", topics: [["Physics", "Kinematics & 1-D Motion up to Equations of Motion"], ["Chemistry", "Periodic Table & Atomic Radius"], ["Botany", "Photosynthesis in Higher Plants"], ["Zoology", "Nucleic Acids, Lipids, Enzymes (starting part)"]], paper: p("s10-neet", "test-03-paper", 14, 2.9), key: p("s10-neet", "test-03-answer-key", 1, 0.2) },
      { id: "s10n-t4", label: "Test 04", date: "2026-06-27", topics: [["Physics", "Motion in 1-D with Graphs"], ["Chemistry", "Lanthanoid Contraction, Ionisation Energy & its Applications"], ["Botany", "Photosynthesis in Higher Plants"], ["Zoology", "Enzymes"]], paper: p("s10-neet", "test-04-paper", 17, 3.1), key: p("s10-neet", "test-04-answer-key", 2, 0.1) },
      { id: "s10n-t5", label: "Test 05", date: "2026-07-04", topics: [["Physics", "Motion in a Straight Line"], ["Chemistry", "Electron Gain Enthalpy & Electronegativity"], ["Botany", "Photosynthesis in Higher Plants"], ["Zoology", "Breathing & Exchange up to Mechanism of Breathing"]], paper: p("s10-neet", "test-05-paper", 18, 3.1), key: p("s10-neet", "test-05-answer-key", 2, 0.1) },
      { id: "s10n-t6", label: "Test 06", date: "2026-07-11", topics: [["Physics", "Vectors"], ["Chemistry", "Chemical Bonding: Lewis Structure, Covalent & Co-ordinate Bond"], ["Botany", "Photosynthesis in Higher Plants"], ["Zoology", "Pulmonary Volumes & Capacities, Exchange of Gases"]], paper: p("s10-neet", "test-06-paper", 15, 3.1), key: p("s10-neet", "test-06-answer-key", 2, 0.1) },
      { id: "s10n-t7", label: "Test 07", date: "2026-07-18", topics: [["Physics", "Vectors"], ["Chemistry", "VBT + Hybridisation"], ["Botany", "Photosynthesis & Respiration in Plants"], ["Zoology", "Transport of Gases"]], paper: p("s10-neet", "test-07-paper", 15, 3.0), key: p("s10-neet", "test-07-answer-key", 2, 0.1) },
      { id: "s10n-t8", label: "Test 08", date: "2026-07-25", topics: [["Physics", "Motion in a Plane + Projectile"], ["Chemistry", "VSEPR, Bond Parameters, Bent's Rule, Drago Molecules"], ["Botany", "Respiration in Plants"], ["Zoology", "Breathing & Exchange of Gases"]], paper: p("s10-neet", "test-08-paper", 16, 3.1), key: p("s10-neet", "test-08-answer-key", 2, 0.1) },
    ],
  },
  {
    id: "a10-neet",
    exam: "NEET",
    name: "A-10 NEET",
    classLabel: "Class 12 · NEET",
    blurb: "Test & Discussion Series for the Class 12 A-10 NEET batch.",
    marks: "180 min · 720 marks",
    tests: [
      { id: "a10-t1", label: "Test 01", date: "2026-05-04", topics: [["Physics", "Electric Charges & Field (up to Electric Field)"], ["Chemistry", "Solutions up to Raoult's Law"], ["Botany", "Sexual Reproduction in Flowering Plants"], ["Zoology", "Male & Female Reproductive System"]], paper: p("a10-neet", "test-01-paper", 18, 2.8), key: p("a10-neet", "test-01-answer-key", 2, 0.1) },
      { id: "a10-t2", label: "Test 02", date: "2026-05-26", topics: [["Physics", "Charge & Coulomb's Law"], ["Chemistry", "Solutions & Electrochemistry"], ["Botany", "Principles of Inheritance & Variation"], ["Zoology", "Gametogenesis, Menstrual Cycle"]], paper: p("a10-neet", "test-02-paper", 16, 3.5), key: p("a10-neet", "test-02-answer-key", 2, 0.2) },
      { id: "a10-t3", label: "Test 03", date: "2026-06-14", topics: [["Physics", "Electric Potential & Potential Energy (without Capacitor)"], ["Chemistry", "Chemical Kinetics"], ["Botany", "Principles of Inheritance & Variation"], ["Zoology", "Human Reproduction + Reproductive Health up to Population Explosion"]], paper: p("a10-neet", "test-03-paper", 16, 3.4), key: p("a10-neet", "test-03-answer-key", 2, 0.1) },
      { id: "a10-t4", label: "Test 04", date: "2026-06-21", topics: [["Physics", "Capacitor"], ["Chemistry", "Chemical Kinetics"], ["Botany", "Principles of Inheritance & Variation"], ["Zoology", "Reproductive Health (Birth Control, STD, MTP, ART)"]], paper: p("a10-neet", "test-04-paper", 18, 3.5), key: p("a10-neet", "test-04-answer-key", 2, 0.1) },
      { id: "a10-t5", label: "Test 05", date: "2026-06-27", topics: [["Physics", "Current Electricity up to Ohm's Law"], ["Chemistry", "Chemical Kinetics + d & f Block Elements"], ["Botany", "Molecular Basis of Inheritance"], ["Zoology", "Evolution (Origin of Life, Origin of Universe)"]], paper: p("a10-neet", "test-05-paper", 15, 3.3), key: p("a10-neet", "test-05-answer-key", 2, 0.1) },
      { id: "a10-t6", label: "Test 06", date: "2026-07-04", topics: [["Physics", "Electrostatics with Capacitor (complete)"], ["Chemistry", "d & f Block Elements"], ["Botany", "Principles of Inheritance & Variation"], ["Zoology", "Evolution (Biogeny, Evidences)"]], paper: p("a10-neet", "test-06-paper", 18, 3.5), key: p("a10-neet", "test-06-answer-key", 2, 0.1) },
      { id: "a10-t7", label: "Test 07", date: "2026-07-11", topics: [["Physics", "Current Electricity up to Kirchhoff's Laws"], ["Chemistry", "Actinoids + Co-ordination Compounds"], ["Botany", "Molecular Basis of Inheritance"], ["Zoology", "Evolution (Evidences, Speciation, Adaptive Radiation)"]], paper: p("a10-neet", "test-07-paper", 16, 3.4), key: p("a10-neet", "test-07-answer-key", 2, 0.1) },
    ],
  },
  {
    id: "s10-jee",
    exam: "JEE",
    name: "S-10 JEE",
    classLabel: "Class 11 · JEE Main",
    blurb: "Test & Discussion Series for the Class 11 S-10 JEE batch.",
    marks: "180 min · 300 marks",
    tests: [
      { id: "s10j-t1", label: "Test 01", date: "2026-05-26", topics: [["Physics", "Units, Dimensions & Measurements"], ["Chemistry", "Some Basic Concepts of Chemistry"], ["Maths", "Sets & Inequalities"]], paper: p("s10-jee", "test-01-paper", 5, 1.2), key: p("s10-jee", "test-01-answer-key", 1, 0.1) },
      { id: "s10j-t2", label: "Test 02", date: "2026-06-14", topics: [["Physics", "Differentiation & Integration"], ["Chemistry", "Quantum Numbers, Aufbau Principle, Electronic Configuration"], ["Maths", "Sets & Inequalities"]], paper: p("s10-jee", "test-02-paper", 6, 1.1), key: p("s10-jee", "test-02-answer-key", 1, 0.1) },
      { id: "s10j-t3", label: "Test 03", date: "2026-06-21", topics: [["Physics", "Kinematics & 1-D Motion up to Equations of Motion"], ["Chemistry", "Periodic Table & Atomic Radius"], ["Maths", "Trigonometry"]], paper: p("s10-jee", "test-03-paper", 5, 1.2), key: p("s10-jee", "test-03-answer-key", 1, 0.1) },
      { id: "s10j-t4", label: "Test 04", date: "2026-06-27", topics: [["Physics", "Motion in 1-D with Graphs"], ["Chemistry", "Lanthanoid Contraction, Ionisation Energy & its Applications"], ["Maths", "Trigonometry"]], paper: p("s10-jee", "test-04-paper", 8, 1.4), key: p("s10-jee", "test-04-answer-key", 1, 0.1) },
    ],
  },
  {
    id: "a8-jee",
    exam: "JEE",
    name: "A-8 JEE",
    classLabel: "Class 12 · JEE Main",
    blurb: "Test & Discussion Series for the Class 12 A-8 JEE batch (2025).",
    marks: "180 min · 300 marks",
    tests: [
      { id: "a8-t1", label: "Test 01", date: "2025-05-30", topics: [["Physics", "Electric Charges & Field"], ["Chemistry", "Solutions"], ["Maths", "Inverse Trigonometric Functions, Relations"]], paper: p("a8-jee", "test-01-paper", 8, 1.2), key: p("a8-jee", "test-01-answer-key", 1, 0.1) },
      { id: "a8-t2", label: "Test 02", date: "2025-07-01", topics: [["Physics", "Electric Charges & Field, Electrostatic Potential"], ["Chemistry", "Electrochemistry"], ["Maths", "Inverse Trigonometric Functions & Relations"]], paper: p("a8-jee", "test-02-paper", 7, 1.3), key: p("a8-jee", "test-02-answer-key", 1, 0.1) },
      { id: "a8-t3", label: "Test 03", date: "2025-07-28", topics: [["Physics", "Electrostatics & Current Electricity"], ["Chemistry", "Chemical Kinetics"], ["Maths", "Functions"]], paper: p("a8-jee", "test-03-paper", 8, 1.4), key: p("a8-jee", "test-03-answer-key", 1, 0.1) },
      { id: "a8-t4", label: "Test 04", date: "2025-08-25", topics: [["Physics", "Capacitance & Electromagnetic Induction"], ["Chemistry", "Co-ordination Compounds"], ["Maths", "Limits, Continuity & Differentiability"]], paper: p("a8-jee", "test-04-paper", 8, 1.4), key: p("a8-jee", "test-04-answer-key", 1, 0.1) },
    ],
  },
  {
    id: "scorer",
    exam: "NEET",
    name: "Scorer Test Series 2026",
    classLabel: "NEET 2026 · Scorer batch",
    blurb: "Subject-wise DTS and full-syllabus Micro tests for the Scorer batch.",
    marks: "NEET pattern",
    tests: [
      { id: "sc-dts01", label: "DTS 01", date: "2026-09-11", topics: [["Subjects", "Physics & Zoology"]], paper: p("scorer", "dts-01-paper", 12, 1.0), key: p("scorer", "dts-01-answer-key", 1, 0.1) },
      { id: "sc-dts18", label: "DTS 18", date: "2026-11-21", topics: [["Subjects", "Chemistry & Botany"]], paper: p("scorer", "dts-18-paper", 24, 5.8), key: p("scorer", "dts-18-answer-key", 1, 0.1) },
      { id: "sc-micro09", label: "Micro Test 09", date: "2026-11-22", topics: [["Subjects", "Physics, Chemistry & Biology"]], paper: p("scorer", "micro-09-paper", 46, 9.3), key: p("scorer", "micro-09-solutions", 14, 2.9), keyLabel: "Solutions" },
    ],
  },
  {
    id: "r20-neet",
    exam: "NEET",
    name: "Ranker-20 (R-20)",
    classLabel: "Class 11 · NEET (2024)",
    blurb: "Archive paper from the 2024 Ranker-20 batch.",
    marks: "200 min · 720 marks",
    tests: [
      { id: "r20-t1", label: "Test 01", date: "2024-05-27", topics: [["Physics", "Units & Measurement, Basic Maths"], ["Chemistry", "Electronic Configuration, Quantum Numbers, Redox Reactions"], ["Botany", "Biological Classification"], ["Zoology", "Cell: The Unit of Life"]], paper: p("r20-neet", "test-01-paper", 18, 3.3), key: p("r20-neet", "test-01-answer-key", 2, 0.1) },
    ],
  },
];

export const TOTAL_TESTS = PAPER_BATCHES.reduce((n, b) => n + b.tests.length, 0);
