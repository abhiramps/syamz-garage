import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceTag(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Expected template pattern not found: ${regex}`);
  }
  return html.replace(regex, replacement);
}

function buildJsonLdScripts(blocks) {
  if (!blocks || blocks.length === 0) return '';
  return blocks
    .map(
      (block) =>
        `    <script type="application/ld+json">\n${JSON.stringify(block, null, 2)}\n    </script>`,
    )
    .join('\n');
}

function getDubaiIsoDate() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Dubai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const m = parts.find((p) => p.type === 'month')?.value ?? '12';
  const d = parts.find((p) => p.type === 'day')?.value ?? '12';
  return `${y}-${m}-${d}`;
}

function buildHreflangLinks(alternates) {
  if (!alternates) return '';
  return [
    `    <link rel="alternate" hreflang="en-AE" href="${escapeHtmlAttr(alternates.enUrl)}" />`,
    `    <link rel="alternate" hreflang="ar-AE" href="${escapeHtmlAttr(alternates.arUrl)}" />`,
    `    <link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(alternates.xDefaultUrl)}" />`,
  ].join('\n');
}

function buildSitemapXml(origin, paths, lastmod, stripLocalePrefix, localizePath) {
  const urls = paths
    .map((routePath) => {
      const basePath = stripLocalePrefix(routePath);
      const loc = routePath === '/' ? `${origin}/` : `${origin}${routePath}`;
      const enHref = `${origin}${localizePath(basePath, 'en')}`;
      const arHref = `${origin}${localizePath(basePath, 'ar')}`;
      const priority =
        basePath === '/'
          ? '1.0'
          : basePath.startsWith('/services/')
            ? '0.9'
            : '0.4';
      const changefreq = basePath === '/privacy-policy' ? 'yearly' : 'weekly';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="en-AE" href="${enHref}" />`,
        `    <xhtml:link rel="alternate" hreflang="ar-AE" href="${arHref}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}" />`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryFile = path.join(SSR_DIR, 'entry-server.js');
  const {
    render,
    ALL_INDEXABLE_PATHS,
    SITE_ORIGIN,
    stripLocalePrefix,
    localizePath,
  } = await import(pathToFileURL(ssrEntryFile).href);

  const routesToRender = [...ALL_INDEXABLE_PATHS, '/404'];

  for (const routePath of routesToRender) {
    const { appHtml, seoMeta } = render(routePath);

    let html = template;
    html = replaceTag(
      html,
      /<html\s+lang="[^"]*"\s+dir="[^"]*">/,
      `<html lang="${escapeHtmlAttr(seoMeta.lang)}" dir="${escapeHtmlAttr(seoMeta.dir)}">`,
    );
    html = replaceTag(
      html,
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeHtmlText(seoMeta.title)}</title>`,
    );
    html = replaceTag(
      html,
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtmlAttr(seoMeta.description)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+name="robots"[\s\S]*?\/>/,
      `<meta name="robots" content="${escapeHtmlAttr(seoMeta.robots)}" />`,
    );
    html = replaceTag(
      html,
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${escapeHtmlAttr(seoMeta.canonicalUrl)}" />`,
    );
    html = replaceTag(
      html,
      /<!-- SEO_HREFLANG_START -->[\s\S]*?<!-- SEO_HREFLANG_END -->/,
      seoMeta.alternates
        ? `<!-- SEO_HREFLANG_START -->\n${buildHreflangLinks(seoMeta.alternates)}\n    <!-- SEO_HREFLANG_END -->`
        : '<!-- SEO_HREFLANG_START --><!-- SEO_HREFLANG_END -->',
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:locale" content="${escapeHtmlAttr(seoMeta.ogLocale)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:locale:alternate"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:locale:alternate" content="${escapeHtmlAttr(seoMeta.ogLocaleAlternate)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${escapeHtmlAttr(seoMeta.canonicalUrl)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeHtmlAttr(seoMeta.title)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeHtmlAttr(seoMeta.description)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escapeHtmlAttr(seoMeta.ogImage)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
      `<meta property="og:image:alt" content="${escapeHtmlAttr(seoMeta.ogImageAlt)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${escapeHtmlAttr(seoMeta.title)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${escapeHtmlAttr(seoMeta.description)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${escapeHtmlAttr(seoMeta.ogImage)}" />`,
    );
    html = replaceTag(
      html,
      /<meta\s+name="twitter:image:alt"[\s\S]*?\/>/,
      `<meta name="twitter:image:alt" content="${escapeHtmlAttr(seoMeta.ogImageAlt)}" />`,
    );
    html = replaceTag(
      html,
      /<!-- SEO_JSONLD_START -->[\s\S]*?<!-- SEO_JSONLD_END -->/,
      `<!-- SEO_JSONLD_START -->\n${buildJsonLdScripts(seoMeta.jsonLdBlocks)}\n    <!-- SEO_JSONLD_END -->`,
    );
    html = replaceTag(
      html,
      /<div id="root"><\/div>/,
      `<div id="root">${appHtml}</div>`,
    );

    let outFile;
    if (routePath === '/') {
      outFile = path.join(DIST_DIR, 'index.html');
    } else if (routePath === '/404') {
      outFile = path.join(DIST_DIR, '404.html');
    } else {
      const cleanPath = routePath.replace(/^\/+|\/+$/g, '');
      outFile = path.join(DIST_DIR, `${cleanPath}.html`);
    }

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, 'utf-8');
    console.log(`[prerender] Wrote ${path.relative(ROOT_DIR, outFile)}`);
  }

  const lastmod = getDubaiIsoDate();
  const sitemapXml = buildSitemapXml(
    SITE_ORIGIN,
    ALL_INDEXABLE_PATHS,
    lastmod,
    stripLocalePrefix,
    localizePath,
  );
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(
    `[prerender] Updated sitemap.xml (${ALL_INDEXABLE_PATHS.length} URLs, lastmod=${lastmod})`,
  );

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
