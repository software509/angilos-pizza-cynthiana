// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'

/**
 * Host is configured by environment so the same source deploys anywhere.
 *
 *   - Local dev and a custom domain: nothing to set, the site lives at `/`.
 *   - GitHub Pages project site: served from `/<repo>/`, so CI sets both vars.
 *
 * The custom domain is live, so the workflow no longer sets either var and
 * the site serves from the root of angilospizzacynthiana.com.
 */
const site = process.env.SITE_URL ?? 'https://angilospizzacynthiana.com'
const base = process.env.BASE_PATH ?? '/'

// https://astro.build/config
export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
})
