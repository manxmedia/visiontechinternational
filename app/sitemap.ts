import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://visiontechinternational.co.za";
  return ["", "/about", "/services", "/projects", "/contact"].map((route) => ({
    url: `${base}${route}`, lastModified: new Date(), changeFrequency: "monthly", priority: route === "" ? 1 : 0.7,
  }));
}
