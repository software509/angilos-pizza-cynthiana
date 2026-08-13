/**
 * Single source of truth for everything location-specific.
 *
 * If the shop's details change, change them here — nothing else hardcodes
 * an address, a phone number or an ordering link.
 */

/**
 * TableTeq online-ordering link for the Cynthiana store.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  TODO: replace with the real store URL, in the form
 *        https://order.tableteq.com/store/<uuid>
 *
 *  Every "Order Now" button on the site points here — header, hero, menu,
 *  location card and the ordering band. One edit and online ordering works
 *  everywhere. Until then the buttons are live but lead nowhere, and the dev
 *  server logs a warning on every render.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const ORDER_URL = 'https://order.tableteq.com/store/REPLACE_WITH_STORE_ID'

/** True once ORDER_URL points at a real TableTeq store rather than the placeholder. */
export const isOrderingLive = !ORDER_URL.includes('REPLACE_WITH_STORE_ID')

export interface DayHours {
  /** Minutes past midnight, local to the shop. `null` on both = closed all day. */
  open: number | null
  close: number | null
}

/** Indexed by JS `Date#getDay()` — 0 = Sunday. */
export const HOURS: readonly DayHours[] = [
  { open: null, close: null }, // Sunday — closed
  { open: 11 * 60, close: 21 * 60 }, // Monday
  { open: 11 * 60, close: 21 * 60 }, // Tuesday
  { open: 11 * 60, close: 21 * 60 }, // Wednesday
  { open: 11 * 60, close: 21 * 60 }, // Thursday
  { open: 11 * 60, close: 21 * 60 }, // Friday
  { open: 11 * 60, close: 21 * 60 }, // Saturday
]

export const site = {
  name: "Angilo's Pizza",
  locationName: 'Cynthiana',
  fullName: "Angilo's Pizza — Cynthiana",
  tagline: 'A Cynthiana tradition since 1973',
  established: 1973,

  /**
   * NOTE: angilospizza.com's locations index lists (859) 234-2328 for
   * Cynthiana, but the store's own page and its printed menu both show
   * (859) 298-2112. Using the latter — worth confirming with the shop.
   */
  phone: '(859) 298-2112',
  phoneHref: 'tel:+18592982112',

  address: {
    street: '674 US-27 S',
    city: 'Cynthiana',
    state: 'KY',
    stateFull: 'Kentucky',
    zip: '41031',
    country: 'US',
  },

  /** Approximate storefront coordinates, used for structured data and the map. */
  geo: { lat: 38.3665, lng: -84.3068 },

  timezone: 'America/New_York',

  hoursLabel: [
    { days: 'Monday – Saturday', hours: '11:00 AM – 9:00 PM' },
    { days: 'Sunday', hours: 'Closed' },
  ],

  /** Filled in once the business supplies them. */
  contactEmail: null as string | null,
  legalEntity: null as string | null,

  /** The menu this site was built from. */
  menuEffective: 'April 2026',
} as const

export const addressOneLine = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `Angilo's Pizza ${addressOneLine}`,
)}`

export const mapsEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  addressOneLine,
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`

/** Placeholder used in legal copy until the business supplies real details. */
export const LEGAL_ENTITY = site.legalEntity ?? "Angilo's Pizza — Cynthiana"
export const CONTACT_EMAIL = site.contactEmail
