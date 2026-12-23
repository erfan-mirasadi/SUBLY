import { SITE_URL } from "@/src/lib/site";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/checkout"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
