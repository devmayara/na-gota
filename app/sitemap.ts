import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://na-gota.vercel.app/",
      priority: 1,
    },
    {
      url: "https://na-gota.vercel.app/calcular",
      priority: 0.8,
    },
  ];
}
