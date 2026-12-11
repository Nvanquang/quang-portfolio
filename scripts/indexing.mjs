import { writeFileSync } from "node:fs";

// The owner supplies the public origin at build time.
if (process.env.SITE_URL) {
  const { origin, protocol } = new URL(process.env.SITE_URL);
  if (!["https:", "http:"].includes(protocol)) throw Error("SITE_URL must be an HTTP(S) origin.");
  writeFileSync("out/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  writeFileSync("out/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`);
}
