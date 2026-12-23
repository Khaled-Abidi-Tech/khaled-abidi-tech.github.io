import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khaled-abidi-tech.github.io";

  return [
    {
      url: `${siteUrl.replace(/\/$/, "")}/`,
      lastModified: "2026-12-22",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl.replace(/\/$/, "")}/cv/`,
      lastModified: "2026-12-22",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${siteUrl.replace(/\/$/, "")}/jobtrack/`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.6 },
  ];
}
