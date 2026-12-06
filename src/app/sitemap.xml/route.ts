import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/sitemapData";

/** Keep /sitemap.xml working; pages live at /index.xml under the index. */
export function GET() {
  return NextResponse.redirect(`${SITE_URL}/index.xml`, 308);
}
