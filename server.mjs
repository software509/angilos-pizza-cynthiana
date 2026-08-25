/**
 * Production server for the static build.
 *
 * Astro emits plain HTML into `dist/`; this serves it on the port Railway
 * assigns. Kept deliberately small — the only real logic is cache headers and
 * falling back to our own styled 404 page.
 */
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sirv from 'sirv'

const root = fileURLToPath(new URL('./dist', import.meta.url))
const port = Number(process.env.PORT) || 8080

const notFoundPage = readFileSync(new URL('./dist/404.html', import.meta.url))

const serve = sirv(root, {
  etag: true,
  gzip: true,
  brotli: true,
  dev: false,
  setHeaders(res, pathname) {
    if (pathname.startsWith('/_astro/')) {
      // Filenames are content-hashed, so these can never go stale.
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    } else if (/\.(webp|png|jpe?g|svg|ico|woff2?)$/i.test(pathname)) {
      res.setHeader('Cache-Control', 'public, max-age=86400')
    } else {
      // HTML: always revalidate, so a deploy is visible immediately.
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate')
    }
  },
})

const server = createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('X-Frame-Options', 'SAMEORIGIN')

  serve(req, res, () => {
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    })
    res.end(notFoundPage)
  })
})

server.listen(port, '0.0.0.0', () => {
  console.log(`angilospizzacynthiana.com listening on :${port}`)
})
