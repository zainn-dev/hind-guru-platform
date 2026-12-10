import type { MetadataRoute } from "next";

/** Web app manifest: lets phones install the site as an app (PWA) and is the base for the Play Store TWA. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "The Hind Guru Academy",
    short_name: "Hind Guru",
    description: "NEET, IIT-JEE & Foundation coaching in Okhla, New Delhi — courses, results and HGST scholarship.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FFFFFF",
    theme_color: "#1E7330",
    lang: "en-IN",
    categories: ["education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "HGST Scholarship", short_name: "HGST", url: "/scholarship?source=pwa" },
      { name: "Courses", url: "/courses?source=pwa" },
      { name: "Results", url: "/results?source=pwa" },
    ],
  };
}
