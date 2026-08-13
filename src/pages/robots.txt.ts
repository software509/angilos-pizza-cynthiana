import type { APIRoute } from 'astro'
import { withBase } from '../lib/url'

/**
 * Generated rather than a static file in `public/`, so the sitemap URL always
 * matches wherever the site is actually deployed — including the base path
 * when it's served from a subdirectory.
 */
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(withBase('/sitemap-index.xml'), site).href

  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  )
}
