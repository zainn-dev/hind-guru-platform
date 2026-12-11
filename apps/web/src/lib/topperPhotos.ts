/**
 * Cut-out photos of toppers (transparent PNGs in `public/images/toppers/`).
 * Keyed by the student's name as written in the results data, without "Mohd." / "Md.".
 */
const PHOTOS: Record<string, string> = {
  haseen: "haseen",
  samiya: "samiya",
  simra: "simra",
  harsh: "harsh",
  abubakar: "abu-bakar",
  "abu bakar": "abu-bakar",
  sajid: "sajid",
  nisha: "nisha",
  fahad: "fahad",
  "faiz alam": "faiz-alam",
  tahir: "tahir",
  mehwish: "mehwish",
  atiqua: "atiqua",
  alshifa: "alshifa",
  "samiya fazal": "samiya-fazal",
};

export function topperPhoto(name: string): string | undefined {
  const key = name.replace(/^(Mohd\.?|Md\.)\s*/i, "").trim().toLowerCase();
  const file = PHOTOS[key];
  return file ? `/images/toppers/${file}.png` : undefined;
}
