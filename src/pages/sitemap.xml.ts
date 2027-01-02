import type { APIRoute } from "astro";
import { commercialSystems } from "../data/ledger-content";
import { site as info } from "../data/site-content";

export const GET: APIRoute = ({ site }) => {
  const home = new URL("/", site ?? "https://delegateops.business").href;
  const pages = ["", ...commercialSystems.map(({ id }) => `projects/${id}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(path => `  <url>\n    <loc>${home}${path}</loc>\n    <lastmod>${info.updated}</lastmod>\n  </url>`).join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
