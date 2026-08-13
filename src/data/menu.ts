/**
 * Angilo's Pizza — Cynthiana menu.
 *
 * Transcribed from the store's own printed menu (cynthiana0426.pdf, effective
 * April 2026). The printed sheet states prices may change; keep this file in
 * sync whenever the shop reprints.
 */

export interface Price {
  /** e.g. "Whole", "Half", "Small". Omit for a single unlabelled price. */
  label?: string
  amount: number
}

export interface MenuItem {
  name: string
  description?: string
  prices: Price[]
  /** Free-text price note for items that don't fit a number, e.g. "Free". */
  priceNote?: string
}

export interface MenuSection {
  id: string
  title: string
  /** Short intro shown under the heading. */
  note?: string
  items: MenuItem[]
  /** Small print shown after the items. */
  footnotes?: string[]
}

export const usd = (amount: number) =>
  amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

/** Renders an item's prices as e.g. "$9.43 whole / $6.83 half". */
export const priceLine = (item: MenuItem) =>
  item.priceNote ??
  item.prices
    .map((p) => (p.label ? `${usd(p.amount)} ${p.label.toLowerCase()}` : usd(p.amount)))
    .join(' / ')

/* ------------------------------------------------------------------ */
/* Daily specials                                                      */
/* ------------------------------------------------------------------ */

export interface DailySpecial {
  /** JS `Date#getDay()` — 0 = Sunday. */
  day: number
  dayName: string
  items: string[]
}

export const dailySpecialsNote =
  'Any whole sandwich $8.43 / half $5.83. The half option excludes Philly, Fish and Shrimp.'

export const dailySpecials: DailySpecial[] = [
  { day: 1, dayName: 'Monday', items: ['Stromboli (excludes Western)', 'Philly'] },
  { day: 2, dayName: 'Tuesday', items: ['Like A Burger'] },
  { day: 3, dayName: 'Wednesday', items: ['Turkey Club', 'Hot Ham & Cheese'] },
  { day: 4, dayName: 'Thursday', items: ['Stromboli (excludes Western)'] },
  {
    day: 5,
    dayName: 'Friday',
    items: [
      'Fish Basket — cod tail fillet and fries, bun optional',
      'Shrimp Basket — 4 oz shrimp and fries',
    ],
  },
  { day: 6, dayName: 'Saturday', items: ['Salad Bar — $1.00 off, includes drink'] },
]

/* ------------------------------------------------------------------ */
/* Pizza toppings                                                      */
/* ------------------------------------------------------------------ */

export const pizzaToppings = [
  'Pepperoni',
  'Mushrooms',
  'Sausage',
  'Bacon',
  'Pineapple',
  'Jalapeños',
  'Banana Peppers',
  'Ham',
  'Beef',
  'Black Olives',
  'Green Olives',
  'Onions',
]

export const saladDressings = [
  'Ranch',
  'Italian',
  'Thousand Island',
  'Honey Mustard',
  'Blue Cheese',
  'French',
]

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

export const menu: MenuSection[] = [
  {
    id: 'pizza',
    title: 'Pizza',
    note: 'Hand-built to order. Prices shown small / medium / large.',
    items: [
      {
        name: 'One Topping',
        prices: [
          { label: 'Small', amount: 7.5 },
          { label: 'Medium', amount: 11.25 },
          { label: 'Large', amount: 13.97 },
        ],
      },
      {
        name: 'Supreme',
        description: 'Three or more toppings',
        prices: [
          { label: 'Small', amount: 8.99 },
          { label: 'Medium', amount: 14.21 },
          { label: 'Large', amount: 17.09 },
        ],
      },
      {
        name: 'Add a Second Pizza',
        description: 'Of equal or lesser value',
        prices: [
          { label: 'Small', amount: 5.89 },
          { label: 'Medium', amount: 8.74 },
          { label: 'Large', amount: 10.82 },
        ],
      },
      {
        name: 'Add a Second Supreme',
        prices: [
          { label: 'Small', amount: 6.67 },
          { label: 'Medium', amount: 10.82 },
          { label: 'Large', amount: 13.97 },
        ],
      },
      {
        name: 'Add a Second Topping',
        prices: [
          { label: 'Small', amount: 3.03 },
          { label: 'Medium', amount: 3.56 },
          { label: 'Large', amount: 3.93 },
        ],
      },
    ],
  },

  {
    id: 'sandwiches',
    title: 'Sandwiches',
    note: 'Available whole or half unless noted.',
    items: [
      {
        name: 'Stromboli',
        description: 'Choose pizza sauce or mushroom sauce, onion, pickle, cheese',
        prices: [
          { label: 'Whole', amount: 9.43 },
          { label: 'Half', amount: 6.83 },
        ],
      },
      {
        name: 'Western Stromboli',
        description: 'Barbecue sauce, pickle, cheese, topped with onion rings',
        prices: [
          { label: 'Whole', amount: 9.93 },
          { label: 'Half', amount: 7.33 },
        ],
      },
      {
        name: 'Hot Ham & Cheese',
        description: 'Sliced ham, cheese, lettuce, tomato, side of mayo',
        prices: [
          { label: 'Whole', amount: 9.43 },
          { label: 'Half', amount: 6.83 },
        ],
      },
      {
        name: 'Meatball Sub',
        description: 'Delicious sauce meatballs, cheese',
        prices: [
          { label: 'Whole', amount: 9.43 },
          { label: 'Half', amount: 6.83 },
        ],
      },
      {
        name: 'Pizza Sub',
        description: 'Pizza sauce, cheese and your choice of 3 pizza toppings',
        prices: [
          { label: 'Whole', amount: 9.43 },
          { label: 'Half', amount: 6.83 },
        ],
      },
      {
        name: 'Turkey Club',
        description: 'Cheese, bacon, sliced turkey, lettuce, tomatoes, side of mayo',
        prices: [
          { label: 'Whole', amount: 9.43 },
          { label: 'Half', amount: 6.83 },
        ],
      },
      {
        name: 'Chicken Bacon Ranch Hoagie',
        description: 'Bacon, cheese, lettuce, tomato, chicken strips, ranch dressing',
        prices: [
          { label: 'Whole', amount: 9.43 },
          { label: 'Half', amount: 6.83 },
        ],
      },
      {
        name: 'Italian Sub',
        description: 'Ham, cheese, pepperoni, banana peppers, Italian dressing',
        prices: [
          { label: 'Whole', amount: 9.43 },
          { label: 'Half', amount: 6.83 },
        ],
      },
      {
        name: 'Like A Burger',
        description: 'Hoagie patty on a hoagie bun with cheese, lettuce, tomato, pickle and onion',
        prices: [
          { label: 'Whole', amount: 9.43 },
          { label: 'Half', amount: 6.83 },
        ],
      },
      {
        name: 'Philly',
        description: 'Philly steak, cheese, onion, green peppers',
        prices: [{ amount: 9.43 }],
      },
      {
        name: 'Fish',
        description: 'Cod tail fillet, side of tartar sauce',
        prices: [{ amount: 7.85 }],
      },
    ],
    footnotes: ['Extra toppings $0.66 · Extra meat $2.00'],
  },

  {
    id: 'wings',
    title: 'Wing It',
    items: [
      { name: 'Chicken Strips (3)', prices: [{ amount: 5.75 }] },
      { name: 'Hot Wings (6)', description: 'Dry, breaded', prices: [{ amount: 7.98 }] },
      {
        name: 'Boneless Buffalo Bites (6 oz)',
        description: 'Dry, breaded',
        prices: [{ amount: 7.68 }],
      },
      {
        name: 'Jumbo Naked Wings (4) or Boneless Naked Wings (6)',
        prices: [{ amount: 7.68 }],
      },
      {
        name: 'Toss Them In Sauce',
        description: 'BBQ, Buffalo or Garlic Parmesan',
        prices: [{ amount: 8.5 }],
      },
    ],
  },

  {
    id: 'fish-shrimp',
    title: 'Fish & Shrimp',
    items: [
      {
        name: 'Shrimp Basket',
        description: 'Crispy small shrimp (about 4 oz.) and fries',
        prices: [{ amount: 9.73 }],
      },
      {
        name: 'Fish Basket',
        description: 'Cod tail fillet and fries, bun optional',
        prices: [{ amount: 9.73 }],
      },
    ],
    footnotes: ['Extra shrimp $2.74'],
  },

  {
    id: 'pasta',
    title: 'Pasta',
    items: [
      { name: 'Spaghetti Dinner', description: 'With garlic bread', prices: [{ amount: 7.99 }] },
      {
        name: 'Baked Spaghetti',
        description: 'Baked to perfection with mozzarella cheese and garlic bread',
        prices: [{ amount: 9.0 }],
      },
    ],
    footnotes: ['Extra toppings $0.66 · Add 3 meatballs $1.75'],
  },

  {
    id: 'salads',
    title: 'Salads',
    items: [
      {
        name: 'Chef',
        description: 'Egg, tomato, onion, ham, shredded cheese',
        prices: [{ amount: 7.99 }],
      },
      {
        name: 'Like A Chef',
        description: 'Half the size, same great toppings',
        prices: [{ amount: 5.99 }],
      },
      { name: 'Toss', description: 'Tomato, onion, shredded cheese', prices: [{ amount: 4.99 }] },
      {
        name: 'Fried Chicken Salad',
        description: 'Tomato, onion, bacon, chicken strip, cheese',
        prices: [{ amount: 9.99 }],
      },
      {
        name: 'Salad Bar',
        description: 'Unlimited salad, includes drink',
        prices: [{ amount: 9.99 }],
      },
    ],
    footnotes: [
      `Dressings: ${saladDressings.join(', ')}`,
      'Extra dressing — small $0.60 · medium $0.90',
    ],
  },

  {
    id: 'appetizers',
    title: 'Appetizers',
    items: [
      { name: 'Jalapeño Poppers (6)', prices: [{ amount: 6.35 }] },
      { name: 'Fried Mushrooms (6 oz)', prices: [{ amount: 5.89 }] },
      { name: 'Fried Pickles (4 spears)', prices: [{ amount: 6.15 }] },
      { name: 'Mozzarella Sticks (6)', prices: [{ amount: 6.41 }] },
      { name: 'Spicy Cheese Curds (6 oz)', prices: [{ amount: 6.41 }] },
      { name: 'Fried Cauliflower (6 oz)', prices: [{ amount: 5.89 }] },
      {
        name: 'Breadsticks with Cheese',
        description: 'Choose marinara or garlic butter',
        prices: [
          { label: '12 ct', amount: 10.0 },
          { label: '6 ct', amount: 6.0 },
        ],
      },
    ],
  },

  {
    id: 'sides',
    title: 'Sides',
    items: [
      {
        name: 'French Fries',
        prices: [
          { label: 'Regular', amount: 2.77 },
          { label: 'Large', amount: 3.62 },
        ],
      },
      {
        name: 'Onion Rings',
        prices: [
          { label: 'Regular', amount: 3.09 },
          { label: 'Large', amount: 3.94 },
        ],
      },
      { name: 'Potato Chips', description: 'Plain or BBQ', prices: [{ amount: 1.8 }] },
      { name: 'Cheese Fries', prices: [{ amount: 4.5 }] },
      { name: 'Garlic Cheese Fries', prices: [{ amount: 4.75 }] },
      {
        name: 'Supreme Garlic Cheese Fries',
        description: 'Choose 3 pizza toppings',
        prices: [{ amount: 5.99 }],
      },
    ],
  },

  {
    id: 'kids',
    title: 'Kids Menu',
    note: '$7.00 each meal — every meal includes a small drink and a free popsicle.',
    items: [
      {
        name: '6 Chicken Nuggets or 2 Strips',
        description: 'Choose a dipping sauce: ranch, honey mustard or BBQ. Choose 1 side.',
        prices: [{ amount: 7.0 }],
      },
      {
        name: 'Pizza',
        description: '2 slices, 1 topping ($1.03 for extra toppings). Choose 1 side.',
        prices: [{ amount: 7.0 }],
      },
      {
        name: 'Spaghetti',
        description: 'Add meatballs for $1.75. Choose garlic bread or 1 side.',
        prices: [{ amount: 7.0 }],
      },
      {
        name: 'Like A Burger',
        description: 'Half bun, cheese and pickle. Choose 1 side.',
        prices: [{ amount: 7.0 }],
      },
    ],
    footnotes: [
      'Sides: fries or applesauce',
      'Drinks: any soft drink, sweet or unsweet tea, juice and water',
    ],
  },

  {
    id: 'sweet',
    title: 'Something Sweet',
    items: [{ name: 'Funnel Cake Fries', description: 'By the dozen', prices: [{ amount: 3.0 }] }],
  },

  {
    id: 'drinks',
    title: 'Drinks',
    items: [
      {
        name: 'Fountain & Bottled',
        description:
          'Pepsi, Cherry Pepsi, Pepsi Zero, Mountain Dew, Diet Mountain Dew, Dr. Pepper, Mug Rootbeer, Lemonade, Sweet or Unsweet Tea',
        prices: [{ amount: 2.59 }],
      },
      { name: 'Coffee', prices: [{ amount: 1.5 }] },
      { name: 'Water', prices: [], priceNote: 'Free' },
      {
        name: 'Make It To Go',
        prices: [
          { label: 'Small', amount: 2.1 },
          { label: 'Regular', amount: 2.69 },
          { label: 'Large', amount: 2.98 },
        ],
      },
    ],
  },
]

export const foodSafetyNotice =
  'Consuming raw or undercooked meats or poultry may increase your risk of foodborne illness.'

/** A handful of items surfaced on the home page. */
export const featured = [
  {
    name: 'Large One-Topping Pizza',
    description: 'The one that built the reputation. Hand-built, baked to order.',
    price: usd(13.97),
  },
  {
    name: 'Stromboli',
    description: 'Pizza or mushroom sauce, onion, pickle and cheese. Whole or half.',
    price: usd(9.43),
  },
  {
    name: 'Salad Bar',
    description: 'Unlimited trips, drink included. $1.00 off every Saturday.',
    price: usd(9.99),
  },
  {
    name: 'Kids Meals',
    description: 'Small drink and a free popsicle with every one.',
    price: usd(7.0),
  },
]
