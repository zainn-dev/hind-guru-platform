import {
  DEFAULT_SITE_INFO,
  mergeManaged,
  visibleItems,
  type ManagedEntry,
  type ManagedKind,
  type ManagedOverride,
  type SiteContent,
  type SiteInfo,
} from "../siteContent";
import { safeRead, store, type Doc } from "./store";

/** Server-side reads of admin-editable website content. All of them survive a missing database. */

export async function managedEntries<K extends ManagedKind>(kind: K): Promise<ManagedEntry<K>[]> {
  const docs = await store.list(kind);
  return mergeManaged(kind, docs as unknown as ManagedOverride[]);
}

const visible = async <K extends ManagedKind>(kind: K) =>
  visibleItems(await safeRead(() => managedEntries(kind), mergeManaged(kind, [])));

export async function getSiteInfo(): Promise<SiteInfo> {
  const doc = await safeRead(() => store.get<Doc & Partial<SiteInfo>>("settings", "info"), null);
  if (!doc) return DEFAULT_SITE_INFO;
  const { id: _i, createdAt: _c, updatedAt: _u, ...rest } = doc;
  return { ...DEFAULT_SITE_INFO, ...rest };
}

export async function getSiteContent(): Promise<SiteContent> {
  const [courses, faculty, faqs, info] = await Promise.all([visible("courses"), visible("faculty"), visible("faqs"), getSiteInfo()]);
  return { courses, faculty, faqs, info };
}

export const getGallery = () => visible("gallery");
export const getFaculty = () => visible("faculty");
export const getCourses = () => visible("courses");

/** Stored document id for an override. */
export const overrideId = (kind: ManagedKind, key: string) => `${kind}_${key.replace(/[^a-zA-Z0-9_-]/g, "_")}`.slice(0, 120);
