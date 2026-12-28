import type { MetadataRoute } from "next";
import { CLINIC } from "@/data/clinic";

export const dynamic = "force-static";

// Search engines and AI agents are welcome. Every group allows the whole
// site; nothing here disallows `*`, `Google-Extended`, or any AI crawler.
const AI_AGENTS = [
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "PerplexityBot",
  "CCBot",
  "Applebot-Extended",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...AI_AGENTS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${CLINIC.siteUrl}/sitemap.xml`,
    host: CLINIC.siteUrl,
  };
}
