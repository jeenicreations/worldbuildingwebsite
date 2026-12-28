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
  if (!siteConfig.siteUrl) return [];
  const base = siteConfig.siteUrl.replace(/\/+$/, "");
  return ROUTES.map((path) => ({
    url: `${base}${path}`,
  }));
}
