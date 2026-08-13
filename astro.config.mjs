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
 * When this moves to angiloscynthiana.com, drop the env vars from the
 * workflow and the base path disappears on its own.
 */
const site = process.env.SITE_URL ?? 'https://angiloscynthiana.com'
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
