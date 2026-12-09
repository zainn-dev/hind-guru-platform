import type { MetadataRoute } from "next";
import { listPublishedPosts } from "../lib/server/data";

const BASE = "https://thehindguru.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "",
    "/courses",
    "/test-series",
    "/faculty",
    "/live-classes",
    "/study-materials",
    "/gallery",
    "/scholarship",
    "/scholarship/admit-card",
    "/guru-ai",
    "/guru-connect",
    "/guru-quick-meet",
    "/results",
    "/blog",
    "/about",
    "/philosophy",
    "/contact",
    "/faq",
    "/login",
  ];
  const posts = await listPublishedPosts();
  return [
    ...routes.map((route) => ({ url: `${BASE}${route}`, lastModified: new Date() })),
    ...posts.map((p) => ({ url: `${BASE}/blog/${p.slug}`, lastModified: new Date(p.updatedAt) })),
  ];
}
