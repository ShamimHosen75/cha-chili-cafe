export const BRAND = 'Cha Chili'
export const BRAND_FULL = 'Cha Chili Café'

export const ADDRESS = '27 Lal Kuan Lane, Old Fort Quarter, Delhi 110006'
export const HOURS = '6 am to 11 pm, every day'
export const PHONE = '+91 11 5550 0127'

export const MENU = [
  { id: 'cutting', name: 'Cutting Chai', sub: 'Masala · 90 ml', price: 20, tint: '#f1cf9b', art: 'menu-chai', tags: ['Ginger', 'Cardamom', 'Strong'], copy: 'Half a glass, double the nerve. Ginger first, boiled up three times, poured from as high as the arm reaches.' },
  { id: 'biscuit', name: 'House Biscuits', sub: 'Baked upstairs · stack of 6', price: 30, tint: '#eddcae', art: 'menu-biscuits', tags: ['Malty', 'Crisp', 'Dunkable'], copy: 'Lightly sweet and built for exactly three seconds in hot chai. We tested more than we should admit.' },
  { id: 'bun', name: 'Bun Maska', sub: 'Soft pav · salted butter', price: 60, tint: '#f2d6c4', art: 'menu-bun', tags: ['Buttery', 'Warm', 'Classic'], copy: 'A soft, sweet bun, split and buttered with a slab thick enough to see from the door.' },
  { id: 'samosa', name: 'Punjabi Samosa', sub: 'Pair · mint chutney', price: 50, tint: '#e6e2b8', art: 'menu-samosa', tags: ['Spiced', 'Flaky', 'Hot'], copy: 'Hand-folded every hour, potato and peas inside, green chutney on the side. Ask for the crispy corner.' },
  { id: 'capp', name: 'Café Cappuccino', sub: 'Double shot · foamed milk', price: 120, tint: '#f0d2c8', art: 'menu-cappuccino', tags: ['Bold', 'Smooth', 'Foamy'], copy: 'For the friend who walks into a chai café and orders coffee. We love them anyway.' },
  { id: 'kaapi', name: 'Filter Kaapi', sub: 'Steel tumbler · dabarah', price: 70, tint: '#e3ddd3', art: 'menu-kaapi', tags: ['Chicory', 'Frothy', 'Strong'], copy: 'Decoction dripped overnight, poured between tumbler and bowl until the froth stands up on its own.' },
] as const

export const KITCHEN = [
  { name: 'Keema Pav', note: 'Till 1 pm, or till it runs out', price: 180, art: 'kitchen-keema' },
  { name: 'Akuri on Toast', note: 'Spiced scrambled eggs · toast', price: 140, art: 'kitchen-akuri' },
  { name: 'Mawa Cake', note: 'Cardamom · cashew · almond', price: 90, art: 'kitchen-cake' },
  { name: 'Cold Coffee', note: 'Thick, with a cocoa swirl', price: 130, art: 'kitchen-coffee' },
]

export const REVIEWS = [
  { q: 'It tastes like the chai outside my college gate, except I can sit down and nobody is honking at me.', n: 'Aditi M.', p: 'Daryaganj · regular' },
  { q: 'I lost four biscuits to the dunk test on their website and none at the actual counter. Three seconds. It works.', n: 'Farhan K.', p: 'Chandni Chowk · regular' },
  { q: 'Bun maska with enough butter to grout a bathroom. I come twice a week and regret nothing.', n: 'Rohit V.', p: 'Kashmere Gate · regular' },
  { q: 'The pour alone is worth the walk. Then you taste it and realise the pour was just the trailer.', n: 'Meher S.', p: 'Civil Lines · regular' },
]

export const DAY = [
  { t: '6:00', h: 6, d: 'First boil. Ginger gets pounded and the shutters go up.' },
  { t: '8:30', h: 8.5, d: 'Bun maska comes out. The office crowd stands two deep.' },
  { t: '13:00', h: 13, d: 'Keema pav until it runs out, usually by half past.' },
  { t: '16:30', h: 16.5, d: 'The rush. Four hundred cuttings in an hour.' },
  { t: '23:00', h: 23, d: 'Last pour. The pan gets scrubbed for tomorrow.' },
]
