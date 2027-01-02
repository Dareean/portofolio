import type { MetadataRoute } from "next";

const BASE = "https://www.dmardin.id";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/case-study`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/work`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/blog`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contact`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE}/cv`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
