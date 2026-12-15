import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Open to search engines and to AI assistants/answer engines, so Syntax World can be found and cited.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "Google-Extended", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot-Extended", "Bingbot", "CCBot", "meta-externalagent"], allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
