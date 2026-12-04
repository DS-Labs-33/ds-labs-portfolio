import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work", "/services", "/about", "/faq", "/contact"];
  const now = new Date();

  return routes.map((route, index) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: now,
    changeFrequency: index <= 1 ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/work" ? 0.9 : 0.8,
  }));
}
