export const SITE_URL = "https://jeeto804app.com";
export const LAST_MODIFIED = "2026-12-06";

export const SITEMAP_XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600, s-maxage=86400",
} as const;

export type SitemapImage = {
  path: string;
  title: string;
  caption: string;
};

export type SitemapPage = {
  path: string;
  lastModified: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  images?: SitemapImage[];
};

export const SITEMAP_PAGES: SitemapPage[] = [
  {
    path: "/",
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 1,
    images: [
      {
        path: "/assets/jeeto804-hero-logo.webp",
        title: "JEETO804 hero logo",
        caption: "JEETO804 official 512x512 WebP logo for jeeto804app.com",
      },
      {
        path: "/assets/jeeto804-header-logo.webp",
        title: "JEETO804 header logo",
        caption: "JEETO804 transparent header logo used in site navigation",
      },
      {
        path: "/assets/jeeto804-game-main-menu.webp",
        title: "JEETO804 game lobby",
        caption: "JEETO804 main menu with game category sidebar",
      },
      {
        path: "/assets/jeeto804-game-login.webp",
        title: "JEETO804 login page",
        caption: "JEETO804 Android login screen",
      },
      {
        path: "/assets/jeeto804-game-registration.webp",
        title: "JEETO804 registration page",
        caption: "JEETO804 Android registration screen",
      },
      {
        path: "/assets/jeeto804-game-deposit-online.webp",
        title: "JEETO804 online deposit",
        caption: "JEETO804 online deposit funding options screen",
      },
      {
        path: "/assets/jeeto804-game-request-withdrawal.webp",
        title: "JEETO804 withdrawal request",
        caption: "JEETO804 request withdrawal screen",
      },
      {
        path: "/feature/og-image.webp",
        title: "JEETO804 Open Graph image",
        caption: "JEETO804 social share banner for jeeto804app.com",
      },
    ],
  },
  {
    path: "/privacy",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/disclaimer",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.4,
  },
];

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildPageSitemapXml() {
  const urls = SITEMAP_PAGES.map(
    (page) => `  <url>
    <loc>${escapeXml(absoluteUrl(page.path))}</loc>
    <lastmod>${page.lastModified}</lastmod>
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority.toFixed(1)}</priority>
  </url>`,
  ).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

export function buildImageSitemapXml() {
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

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`;
}
