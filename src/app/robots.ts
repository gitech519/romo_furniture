import type { MetadataRoute } from "next";

const BASE_URL = "https://www.romofurnishers.com";

const AI_SEARCH_CRAWLERS = [
  "OAI-SearchBot",
  "Claude-SearchBot",
  "PerplexityBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      ...AI_SEARCH_CRAWLERS.map((agent) => ({
        userAgent: agent,
        allow: "/",
      })),
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
