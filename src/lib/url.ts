/**
 * Prefix an internal path with the site's base path.
 *
 * Locally and on a custom domain the base is `/`, so this is a no-op. On
 * GitHub Pages the site is served from `/<repo>/`, and every internal link
 * and asset URL has to carry that prefix or it 404s.
 *
 * Use it for every internal href and every file in `public/`.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

/** True when `path` is the page currently being rendered. */
export function isCurrentPath(pathname: string, path: string): boolean {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const current = pathname.replace(/\/$/, '') || '/'
  const target = `${base}${path === '/' ? '' : path}` || '/'
  return path === '/' ? current === (base || '/') : current.startsWith(target)
}
