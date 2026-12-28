import type { MetadataRoute } from "next";
import { CLINIC } from "@/data/clinic";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${CLINIC.siteUrl}/id`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${CLINIC.siteUrl}/en`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];
}
