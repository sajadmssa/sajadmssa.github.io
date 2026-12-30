import { SITE, projects } from '../data/site';

// Indexable pages only: "/" is a language redirect and 404 is noindex, so neither is listed.
export function GET() {
  const pages: [string, string][] = [
    ['/ar/', '/en/'],
    ['/ar/cv/', '/en/cv/'],
    ...projects.map((p) => [`/ar/projects/${p.id}/`, `/en/projects/${p.id}/`] as [string, string]),
  ];
  const alt = (ar: string, en: string) =>
    `<xhtml:link rel="alternate" hreflang="ar" href="${SITE}${ar}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${ar}"/>`;
  const urls: string[] = [];
  for (const [ar, en] of pages) {
    urls.push(`<url><loc>${SITE}${ar}</loc>${alt(ar, en)}</url>`);
    urls.push(`<url><loc>${SITE}${en}</loc>${alt(ar, en)}</url>`);
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
