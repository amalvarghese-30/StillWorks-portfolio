const API_BASE_URL =
  process.env.VITE_API_BASE_URL || "https://stillworks-backend.onrender.com";
const SITE_URL = "https://stillworks.in";

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default async function handler(req, res) {
  const today = new Date().toISOString().split("T")[0];
  let projects = [];

  try {
    const response = await fetch(`${API_BASE_URL}/api/projects`, {
      signal: AbortSignal.timeout(4000),
    });
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data)) {
        projects = data;
      }
    }
  } catch {
    // Fallback to static homepage URL if backend is unreachable
  }

  const projectUrls = projects
    .filter((p) => p && (p.slug || p.id))
    .map((p) => {
      const slugOrId = encodeURIComponent(p.slug || p.id);
      const lastmodSource = p.updated_at || p.created_at;
      const lastmod = lastmodSource
        ? new Date(lastmodSource).toISOString().split("T")[0]
        : today;

      return `  <url>
    <loc>${SITE_URL}/project/${escapeXml(slugOrId)}</loc>
    <lastmod>${escapeXml(lastmod)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
${projectUrls}
</urlset>
`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400"
  );
  res.status(200).send(xml);
}
