import { NextResponse } from "next/server";
import {
  SITEMAP_PAGES,
  SITEMAP_XML_HEADERS,
  absoluteUrl,
  escapeXml,
} from "@/lib/sitemapData";

export function GET() {
  const urls = SITEMAP_PAGES.filter((page) => (page.images?.length ?? 0) > 0)
    .map((page) => {
      const images = (page.images ?? [])
        .map(
          (image) => `    <image:image>
      <image:loc>${escapeXml(absoluteUrl(image.path))}</image:loc>
      <image:title>${escapeXml(image.title)}</image:title>
      <image:caption>${escapeXml(image.caption)}</image:caption>
    </image:image>`,
        )
        .join("\n");

      return `  <url>
    <loc>${escapeXml(absoluteUrl(page.path))}</loc>
${images}
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`;

  return new NextResponse(xml, { headers: SITEMAP_XML_HEADERS });
}
