import { NextResponse } from "next/server";
import {
  SITEMAP_PAGES,
  SITEMAP_XML_HEADERS,
  absoluteUrl,
  escapeXml,
} from "@/lib/sitemapData";

export function GET() {
  const urls = SITEMAP_PAGES.map(
    (page) => `  <url>
    <loc>${escapeXml(absoluteUrl(page.path))}</loc>
    <lastmod>${page.lastModified}</lastmod>
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority.toFixed(1)}</priority>
  </url>`,
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new NextResponse(xml, { headers: SITEMAP_XML_HEADERS });
}
