const API_BASE_URL =
  process.env.VITE_API_BASE_URL || "https://stillworks-backend.onrender.com";
const SITE_URL = "https://stillworks.in";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveImage(img) {
  if (!img) return DEFAULT_IMAGE;
  if (img.startsWith("http")) return img;
  return `${API_BASE_URL}/uploads/${img}`;
}

export default async function handler(req, res) {
  const { id } = req.query;
  const projectId = Array.isArray(id) ? id[0] : id;

  let project = null;
  if (projectId) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/projects/${encodeURIComponent(projectId)}`,
        { signal: AbortSignal.timeout(4000) }
      );
      if (response.ok) {
        project = await response.json();
      }
    } catch {
      // Fallback to default metadata
    }
  }

  const title = project?.title
    ? `${project.title} | Stillworks`
    : "Stillworks — Automation Websites & Digital Systems Agency";
  const description =
    project?.description ||
    "Stillworks builds automation-powered websites that increase conversions and reduce manual work.";
  const image = resolveImage(project?.cover_image || project?.image);
  const canonicalUrl = projectId
    ? `${SITE_URL}/project/${encodeURIComponent(project?.slug || projectId)}`
    : `${SITE_URL}/`;

  const jsonLd = project
    ? JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description,
        url: canonicalUrl,
        image,
        creator: {
          "@type": "Organization",
          name: "Stillworks",
          url: `${SITE_URL}/`,
        },
      })
    : null;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:type" content="${project ? "article" : "website"}" />
  <meta property="og:image" content="${escapeHtml(image)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:site_name" content="Stillworks" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(image)}" />
  ${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ""}
</head>
<body>
  <main>
    <h1>${escapeHtml(project?.title || "Stillworks")}</h1>
    <p>${escapeHtml(description)}</p>
    <p><a href="${SITE_URL}/">Visit Stillworks Portfolio</a></p>
  </main>
</body>
</html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=1800, stale-while-revalidate=86400"
  );
  res.status(200).send(html);
}
