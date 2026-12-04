#!/usr/bin/env node
/**
 * Emit public/sitemap.xml + public/rss.xml from projects + published posts.
 * Run via: node scripts/generate-sitemap.mjs (also hooked as prebuild / npm run sitemap).
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://rohanpatel.dev";
const siteName = "Rohan Patel";

function xmlEscape(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function stripQuotes(value) {
  const v = value.trim();
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    return v.slice(1, -1);
  }
  return v;
}

const dataTs = readFileSync(join(root, "src/lib/data.ts"), "utf8");
const projectSlugs = [...dataTs.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);

const postsDir = join(root, "src/content/posts");
const posts = [];
for (const file of readdirSync(postsDir).filter((f) => f.endsWith(".md"))) {
  const raw = readFileSync(join(postsDir, file), "utf8");
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) continue;
  const block = fm[1];
  if (/^\s*draft:\s*true\s*$/m.test(block)) continue;

  const field = (key) => {
    const m = block.match(new RegExp(`^\\s*${key}:\\s*(.+?)\\s*$`, "m"));
    return m ? stripQuotes(m[1]) : undefined;
  };

  const date = field("date");
  const slug = field("slug") ?? file.replace(/\.md$/, "");
  const title = field("title");
  const description = field("description");
  if (!title || !description || !date) continue;

  posts.push({ slug, date, title, description });
}
posts.sort((a, b) => b.date.localeCompare(a.date));

function sitemapUrl(loc, { lastmod, changefreq = "monthly", priority = "0.7" } = {}) {
  const lm = lastmod ? `<lastmod>${lastmod}</lastmod>` : "";
  return `  <url><loc>${siteUrl}${loc}</loc>${lm}<changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
}

const sitemap = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  sitemapUrl("/", { changefreq: "weekly", priority: "1.0" }),
  sitemapUrl("/about", { changefreq: "monthly", priority: "0.8" }),
  sitemapUrl("/projects", { changefreq: "weekly", priority: "0.9" }),
  ...projectSlugs.map((slug) =>
    sitemapUrl(`/projects/${slug}`, { changefreq: "monthly", priority: "0.8" }),
  ),
  sitemapUrl("/resume", { changefreq: "monthly", priority: "0.8" }),
  sitemapUrl("/blog", { changefreq: "weekly", priority: "0.9" }),
  ...posts.map((p) =>
    sitemapUrl(`/blog/${p.slug}`, {
      lastmod: p.date,
      changefreq: "monthly",
      priority: "0.7",
    }),
  ),
  `</urlset>`,
  ``,
];

const sitemapOut = join(root, "public/sitemap.xml");
writeFileSync(sitemapOut, sitemap.join("\n"));

function rfc822(isoDate) {
  // noon UTC keeps the calendar day stable across timezones
  return new Date(`${isoDate}T12:00:00.000Z`).toUTCString();
}

const latest = posts[0]?.date ?? new Date().toISOString().slice(0, 10);
const rssItems = posts.map((p) => {
  const link = `${siteUrl}/blog/${p.slug}`;
  return [
    `    <item>`,
    `      <title>${xmlEscape(p.title)}</title>`,
    `      <link>${link}</link>`,
    `      <guid isPermaLink="true">${link}</guid>`,
    `      <pubDate>${rfc822(p.date)}</pubDate>`,
    `      <description>${xmlEscape(p.description)}</description>`,
    `    </item>`,
  ].join("\n");
});

const rss = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
  `  <channel>`,
  `    <title>Writing — ${xmlEscape(siteName)}</title>`,
  `    <link>${siteUrl}/blog</link>`,
  `    <description>Field notes on systems, AI, backends, and shipping from ${xmlEscape(siteName)}.</description>`,
  `    <language>en-us</language>`,
  `    <lastBuildDate>${rfc822(latest)}</lastBuildDate>`,
  `    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />`,
  ...rssItems,
  `  </channel>`,
  `</rss>`,
  ``,
];

const rssOut = join(root, "public/rss.xml");
writeFileSync(rssOut, rss.join("\n"));

console.log(
  `feeds: ${projectSlugs.length} projects, ${posts.length} posts → ${sitemapOut}, ${rssOut}`,
);
