import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

const ROUTES = [
  "",
  "/services",
  "/services/websites",
  "/services/apps",
  "/services/software",
  "/services/seo",
  "/services/marketing",
  "/services/google-profile",
  "/services/attendance",
  "/concepts",
  "/studio",
  "/plan",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // TODO: Replace siteConfig.siteUrl in src/data/site.ts with your live domain
  const base = (siteConfig.siteUrl || "https://yourdomain.com").replace(/\/+$/, "");
  const lastModified = new Date();

  return ROUTES.map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : path === "/services" || path === "/plan" ? 0.9 : 0.8,
  }));
}
