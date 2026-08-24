# Angilo's Pizza — Cynthiana, KY

Online ordering website for the Angilo's Pizza location at 674 US-27 S, Cynthiana, KY 41031.
The site carries the brand, the hours and the full menu as real HTML; checkout is handed off to
**TableTeq**.

Built with [Astro](https://astro.build) + Tailwind CSS v4. Output is plain static HTML — it can be
hosted anywhere (Netlify, Vercel, Cloudflare Pages, S3, or any web server).

---

## Online ordering

Every **Order Now** button on the site — the header at every screen width, the hero, the menu page,
the location card and the ordering band — points at a single constant, `ORDER_URL` in
[`src/config/site.ts`](src/config/site.ts):

```ts
export const ORDER_URL = 'https://order.tableteq.com/store/66946abd-5dbe-4e17-8cf2-778ed80bbf58'
```

That's the live TableTeq store for Cynthiana. If it ever moves, change it there and nowhere else —
the buttons and the `OrderAction` structured data both read from it.

### Outstanding placeholders

Search for `data-todo` to find every outstanding item rendered on the page:

```bash
grep -rn "data-todo" src/
```

Currently outstanding, all in `src/config/site.ts`:

- `contactEmail` — needed by the Privacy Policy and Accessibility Statement.
- `legalEntity` — the registered business name, used in the Terms and Privacy pages.

Set them to a string and the loud amber `[TODO: …]` markers disappear from the live pages
automatically.

---

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-checks, then writes dist/
npm run preview    # serve dist/ locally
```

---

## How it's put together

| Path | What it holds |
| --- | --- |
| `src/config/site.ts` | Address, phone, hours, ordering URL. **Single source of truth** — nothing else hardcodes them. |
| `src/data/menu.ts` | The full menu, typed. Transcribed from the shop's printed menu (April 2026). |
| `src/lib/hours.ts` | Open/closed logic, computed in the shop's timezone (`America/New_York`). |
| `src/layouts/` | `Base.astro` (head, JSON-LD, header/footer) and `Legal.astro` (long-form pages). |
| `src/components/` | Header, Footer, OrderButton, OpenStatus, MenuSection, TodaysSpecial, LocationCard, Todo. |
| `src/pages/` | `index`, `menu`, `contact`, `terms`, `privacy`, `accessibility`, `404`. |
| `public/images/` | Logo and food photography. |

### Updating the menu

Edit `src/data/menu.ts` only. Every price on the site renders from it, and `src/pages/menu.astro`
picks up new sections automatically — including the sticky category navigation.

Keep `site.menuEffective` in step so the "prices current as of …" line stays honest.

### Updating hours

Edit **both** `HOURS` (used by the live open/closed badge) and `hoursLabel` (the human-readable list)
in `src/config/site.ts`. They're deliberately separate: one is machine logic, one is display copy.

---

## Things worth knowing

- **Open/Closed is timezone-correct.** It's rendered at build time so it's right without JavaScript,
  then re-checked in the browser against the visitor's clock and refreshed every minute. A visitor in
  another timezone still sees Cynthiana's hours.
- **Today's daily special** is highlighted the same way.
- **The map loads on request.** The Google Maps embed on `/contact` only loads when the visitor
  presses the button, so no data reaches Google otherwise. This is what the Privacy Policy says, so
  if you make the map load automatically, update that page too.
- **Fonts are self-hosted.** No Google Fonts, no CDN — the built site makes no third-party requests
  on load.
- **Accessibility.** The site targets WCAG 2.1 AA and publishes a statement saying so. If you add
  components, keep the bar: keyboard operable, visible focus, real alt text, AA contrast.

### Legal pages

`/terms`, `/privacy` and `/accessibility` are complete working drafts written for this business, not
boilerplate. They are **not legal advice** — have them reviewed by a qualified attorney before
launch, and revisit the Privacy Policy if you ever add analytics, advertising pixels or a mailing
list.

---

## Deploying

**Live at <https://angilospizzacynthiana.com>**

Deployment is automatic: push to `main` and
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) type-checks, builds and publishes to
GitHub Pages. A failing type-check fails the build, so a broken site can't reach the live URL.

### How the domain is wired

- [`public/CNAME`](public/CNAME) holds `angilospizzacynthiana.com`. This file is what tells GitHub
  Pages which domain to answer on — **don't delete it**, or the custom domain resets on the next
  deploy.
- The domain's DNS at GoDaddy points at GitHub's four Pages IP addresses (apex), plus a `www`
  CNAME to `software509.github.io`.
- [`astro.config.mjs`](astro.config.mjs) has the domain as its default `site`, and no base path, so
  canonical URLs, the sitemap and `robots.txt` all resolve to the real domain.

HTTPS is GitHub's automatic Let's Encrypt certificate, renewed for you. If **Settings → Pages →
Enforce HTTPS** is ever greyed out, the certificate is still being issued — wait and re-check.

### Moving somewhere else

```bash
npm run build
```

`dist/` is a plain static folder — upload it anywhere. `SITE_URL` and `BASE_PATH` override the
host and base path at build time, so the same source can serve from a subdirectory (a GitHub Pages
project URL, say) without touching the code. `withBase()` in [`src/lib/url.ts`](src/lib/url.ts) is
what makes that work — keep using it for internal links and anything in `public/`.
