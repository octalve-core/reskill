import type { MetadataRoute } from "next";
import { programmes } from "@/lib/programmes";
import { siteOrigin } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!origin) return [];
  return [
    "",
    "/about",
    "/programmes",
    "/projects",
    "/partnerships",
    "/register",
    "/contact",
    "/privacy",
    ...programmes.map((p) => "/programmes/" + p.slug),
  ].map((path) => ({ url: origin + path, changeFrequency: "monthly" }));
}
