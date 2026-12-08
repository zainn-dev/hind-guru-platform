import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/courses",
    "/test-series",
    "/faculty",
    "/live-classes",
    "/study-materials",
    "/gallery",
    "/scholarship",
    "/guru-ai",
    "/guru-connect",
    "/guru-quick-meet",
    "/results",
    "/about",
    "/philosophy",
    "/contact",
    "/faq",
    "/login",
    "/register",
  ];
  return routes.map((route) => ({
    url: `https://thehindguru.com${route}`,
    lastModified: new Date(),
  }));
}
