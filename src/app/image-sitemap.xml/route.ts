import { NextResponse } from "next/server";
import {
  SITEMAP_XML_HEADERS,
  buildImageSitemapXml,
} from "@/lib/sitemapData";

export function GET() {
  return new NextResponse(buildImageSitemapXml(), {
    headers: SITEMAP_XML_HEADERS,
  });
}
