import type { MetadataRoute } from "next";
import { CASE_STUDY_INDEX, LAST_MODIFIED, SITE_URL } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticDate = new Date(LAST_MODIFIED);

  return [
    {
      url: SITE_URL,
      lastModified: staticDate,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: staticDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: staticDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...CASE_STUDY_INDEX.map((project) => ({
      url: `${SITE_URL}${project.path}`,
      lastModified: new Date(project.dateModified),
      changeFrequency: "monthly" as const,
      priority: project.slug === "anzobite" ? 0.9 : 0.8,
    })),
  ];
}
