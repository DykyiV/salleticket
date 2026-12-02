import type { MetadataRoute } from "next";

/** A search for a date is one of endless pages (every day has a «next day»): robots stay out of them. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/results?*date=" } };
}
