import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Signed-in pages carry no public content, so crawlers skip them.
const PRIVATE_PATHS = [
  "/learning",
  "/evaluation",
  "/progress",
  "/tutorials",
  "/games",
  "/sign-match",
  "/runway",
  "/cognitive-analysis",
  "/color-theory",
  "/profile",
  "/privacy$",
  "/verify-email",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
