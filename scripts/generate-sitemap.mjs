// Writes public/sitemap.xml and public/robots.txt for the production domain.
// Runs automatically before `next dev` and `next build` (see package.json).
import { readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://githubfolderdownloader.cv")
  .trim()
  .replace(/\/+$/, "");

// Keep in sync with src/i18n/index.ts and next.config.mjs
const locales = ["en", "es", "fr", "hi", "de"];
const defaultLocale = "en";

// Translated pages get one URL per locale plus hreflang alternates.
const translated = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/guide", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "yearly", priority: "0.4" },
  { path: "/blog", changefreq: "weekly", priority: "0.7" },
  // One entry per post folder in src/content/blog/
  ...readdirSync(path.join(root, "src", "content", "blog"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => ({ path: `/blog/${d.name}`, changefreq: "monthly", priority: "0.8" })),
];
// English-only pages (other locales canonicalise to these).
const englishOnly = [
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  { path: "/disclaimer", changefreq: "yearly", priority: "0.3" },
];

const lastmod = new Date().toISOString().slice(0, 10);
const url = (p, l) => {
  const prefix = l === defaultLocale ? "" : `/${l}`;
  const full = `${SITE}${prefix}${p === "/" ? "" : p}`;
  return full === SITE ? `${SITE}/` : full;
};

const entries = [];
for (const page of translated) {
  const alternates = [
    ...locales.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(page.path, l)}" />`
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url(page.path, defaultLocale)}" />`,
  ].join("\n");
  for (const l of locales) {
    entries.push(`  <url>
    <loc>${url(page.path, l)}</loc>
${alternates}
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`);
  }
}
for (const page of englishOnly) {
  entries.push(`  <url>
    <loc>${url(page.path, defaultLocale)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`);
}

writeFileSync(
  path.join(root, "public", "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`
);

writeFileSync(
  path.join(root, "public", "robots.txt"),
  `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE}/sitemap.xml
`
);

console.log(`sitemap.xml (${entries.length} URLs) and robots.txt written for ${SITE}`);
