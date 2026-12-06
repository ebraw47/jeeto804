import { NextResponse } from "next/server";
import {
  LAST_MODIFIED,
  SITE_URL,
  SITEMAP_XML_HEADERS,
  escapeXml,
} from "@/lib/sitemapData";

export function GET() {
  const children = ["index.xml", "image-sitemap.xml"];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${children
  .map(
    (path) => `  <sitemap>
    <loc>${escapeXml(`${SITE_URL}/${path}`)}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
  </sitemap>`,
  )
  .join("\n")}
</sitemapindex>`;

  return new NextResponse(xml, { headers: SITEMAP_XML_HEADERS });
}
