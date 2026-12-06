import { NextResponse } from "next/server";
import {
  SITEMAP_XML_HEADERS,
  buildPageSitemapXml,
} from "@/lib/sitemapData";

export function GET() {
  return new NextResponse(buildPageSitemapXml(), {
    headers: SITEMAP_XML_HEADERS,
  });
}
