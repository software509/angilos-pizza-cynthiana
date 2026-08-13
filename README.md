# Angilo's Pizza — Cynthiana, KY

Online ordering website for the Angilo's Pizza location at 674 US-27 S, Cynthiana, KY 41031.
The site carries the brand, the hours and the full menu as real HTML; checkout is handed off to
**TableTeq**.

Built with [Astro](https://astro.build) + Tailwind CSS v4. Output is plain static HTML — it can be
hosted anywhere (Netlify, Vercel, Cloudflare Pages, S3, or any web server).

---

## Before launch — the one thing that must be filled in

Open [`src/config/site.ts`](src/config/site.ts) and replace the placeholder:

```ts
export const ORDER_URL = 'https://order.tableteq.com/store/REPLACE_WITH_STORE_ID'
```

with the real TableTeq store URL for Cynthiana.

Every **Order Now** button on the site points at that one constant — the header (at every screen
width), the hero, the menu page, the location card and the ordering band. One edit and online
ordering works everywhere. Until it's set the buttons render but lead nowhere, and `npm run dev`
prints a warning on every render.

### Other placeholders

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

```bash
npm run build
```

Then publish `dist/` as a static site. Set the production domain in `astro.config.mjs`
(`site:`) and in `public/robots.txt` so canonical URLs and the sitemap point at the right host.
