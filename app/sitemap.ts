import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://rivo.coffee",
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
