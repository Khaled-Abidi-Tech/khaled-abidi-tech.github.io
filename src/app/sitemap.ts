import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://khaledabidi42-lgtm.github.io";

  return [
    {
      url: siteUrl,
      lastModified: "2026-12-21",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/cv/`,
      lastModified: "2026-12-21",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
