import type { APIRoute } from 'astro'

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = site
    ? new URL('sitemap-index.xml', site)
    : new URL('sitemap-index.xml', 'http://localhost:4321')

  const robotsTxt = `User-agent: *
Allow: /
Sitemap: ${sitemapURL.href}
`

  return new Response(robotsTxt)
}
