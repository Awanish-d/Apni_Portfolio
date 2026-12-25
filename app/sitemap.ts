import type { MetadataRoute } from "next";

const SITE_URL = "https://awanish-d.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
