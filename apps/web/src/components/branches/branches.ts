import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import type { BranchPinId } from "./branchMapData";

/**
 * Hind Guru branches for the map, built from the prospectus/contact data in @hind-guru/config.
 * Each pin is a city; New Delhi groups every Okhla/Jamia centre under the head office.
 * Map positions live in branchMapData.ts (scripts/build-branch-map.mjs).
 */

export type BranchCentre = { name: string; address: string; phone?: string };
export type Branch = {
  id: BranchPinId;
  city: string;
  /** Where the label sits next to the pin on the map, so neighbours don't overlap. */
  side: "left" | "right" | "below";
  hq?: boolean;
  centres: BranchCentre[];
};

const { contact, prospectus2026: P } = HIND_GURU_SITE_DATA;
const byCity = (prefix: string) => P.branches.find((b) => b.city.toLowerCase().startsWith(prefix.toLowerCase()));
const shamliSchool = contact.branches.find((b) => b.title.includes("Shamli"));

function centre(prefix: string, name?: string): BranchCentre[] {
  const b = byCity(prefix);
  return b ? [{ name: name ?? b.city, address: b.address }] : [];
}

const ALL: Branch[] = [
  {
    id: "delhi",
    city: "New Delhi",
    side: "below",
    hq: true,
    centres: [
      { name: "Head Office & Girls Campus", address: contact.headOffice.address },
      ...(P.campuses[1] ? [{ name: P.campuses[1].label, address: P.campuses[1].address }] : []),
      ...centre("Delhi (Campus 3)", "Campus 3 — Joga Bai"),
      ...centre("Jamia Hamdard", "Jamia Hamdard Univ. Centre"),
    ],
  },
  {
    id: "shamli",
    city: "Shamli",
    side: "left",
    centres: shamliSchool
      ? [{ name: "The Hind Guru International School", address: shamliSchool.address, phone: "phone" in shamliSchool ? shamliSchool.phone : undefined }]
      : centre("Shamli"),
  },
  { id: "saharanpur", city: "Saharanpur", side: "left", centres: centre("Saharanpur") },
  { id: "meerut", city: "Meerut", side: "left", centres: centre("Meerut") },
  { id: "didauli", city: "Didauli (Amroha)", side: "right", centres: centre("Didauli") },
  { id: "budaun", city: "Budaun", side: "right", centres: centre("Budaun") },
  { id: "kanpur", city: "Kanpur", side: "left", centres: centre("Kanpur") },
];

/** Only cities that actually have a centre in the config. */
export const BRANCHES: Branch[] = ALL.filter((b) => b.centres.length > 0);

export const directionsHref = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
