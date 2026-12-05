export const BRAND = 'Cha Chili'
export const BRAND_FULL = 'Cha Chili Café'

/** Sample details: the house number and phone are placeholders, not a real shop. */
export const ADDRESS = '27 Lalbagh Road, Puran Dhaka, Dhaka 1211'
export const HOURS = '6 am to 11 pm, every day'
export const PHONE = '+880 1555-000127'
export const NEAREST = 'Lalbagh Fort · 5 min walk'
export const TIME_ZONE = 'Asia/Dhaka'
export const TAKA = '৳'

export const MENU = [
  { id: 'dudh', name: 'Dudh Cha', bn: 'দুধ চা', sub: 'Milk tea · 90 ml', price: 20, tint: '#f1cf9b', art: 'menu-chai', tags: ['Ginger', 'Cardamom', 'Strong'], copy: 'Sylhet leaf, full-cream milk and a slice of ginger, boiled up three times and poured from as high as the arm reaches.' },
  { id: 'biscuit', name: 'Toast Biscuits', bn: 'টোস্ট বিস্কুট', sub: 'Baked upstairs · stack of 6', price: 30, tint: '#eddcae', art: 'menu-biscuits', tags: ['Malty', 'Crisp', 'Dunkable'], copy: 'Lightly sweet, twice baked and built for exactly three seconds in hot cha. We tested more than we should admit.' },
  { id: 'bonruti', name: 'Bon Ruti & Butter', bn: 'বনরুটি', sub: 'Soft bun · salted butter', price: 40, tint: '#f2d6c4', art: 'menu-bun', tags: ['Buttery', 'Warm', 'Classic'], copy: 'The tea-stall bun, split and buttered with a slab thick enough to see from the door. Ask for a banana on the side.' },
  { id: 'shingara', name: 'Shingara', bn: 'সিঙ্গারা', sub: 'Pair · dhonepata chutney', price: 30, tint: '#e6e2b8', art: 'menu-samosa', tags: ['Spiced', 'Flaky', 'Hot'], copy: 'Hand-folded every hour, potato, peanuts and a little liver inside, green coriander chutney on the side. Ask for the crispy corner.' },
  { id: 'malai', name: 'Malai Cha', bn: 'মালাই চা', sub: 'Cup · thick cream on top', price: 60, tint: '#f0d2c8', art: 'menu-cappuccino', tags: ['Rich', 'Creamy', 'Slow'], copy: 'Old Dhaka’s favourite treat. Strong dudh cha under a lid of hand-skimmed malai. Drink it slowly, it is worth it.' },
  { id: 'gur', name: 'Gurer Cha', bn: 'গুড়ের চা', sub: 'Glass · khejur gur', price: 40, tint: '#e3ddd3', art: 'menu-kaapi', tags: ['Date palm', 'Frothy', 'Winter'], copy: 'Sweetened with date-palm jaggery instead of sugar and poured between glass and bowl until the froth stands up on its own.' },
] as const

export const KITCHEN = [
  { name: 'Keema Bhuna', bn: 'কিমা ভুনা', note: 'With bon ruti · till 1 pm', price: 140, art: 'kitchen-keema', tint: '#efd3bd', tags: ['Beef mince', 'Slow cooked', 'Spicy'], copy: 'Minced beef bhuna, cooked down with onion, ginger and garam masala until it clings to the spoon. Mop it up with a buttered bon ruti.' },
  { name: 'Dim Toast', bn: 'ডিম টোস্ট', note: 'Egg-dipped toast · green chilli', price: 70, art: 'kitchen-akuri', tint: '#efe0b4', tags: ['Egg', 'Green chilli', 'Crisp'], copy: 'Thick bread dipped in egg beaten with onion and green chilli, fried in a little butter till the edges go lacy. Best with a dudh cha.' },
  { name: 'Plum Cake', bn: 'প্লাম কেক', note: 'Old Dhaka bakery style', price: 60, art: 'kitchen-cake', tint: '#ecd6c6', tags: ['Fruity', 'Dense', 'Sweet'], copy: 'The old Dhaka bakery slice: dense, buttery and studded with raisins and candied peel. Cut thick, never warmed, always with cha.' },
  { name: 'Cold Coffee', bn: 'কোল্ড কফি', note: 'Thick, with a cocoa swirl', price: 150, art: 'kitchen-coffee', tint: '#e2d6c8', tags: ['Iced', 'Thick', 'Cocoa'], copy: 'Blended with milk and ice cream until it barely moves up the straw, finished with a cocoa swirl. For the afternoons that are too hot for cha.' },
]

export const REVIEWS = [
  { q: 'It tastes like the cha outside my college gate, except I can sit down and no rickshaw is ringing its bell in my ear.', n: 'Nusrat J.', p: 'Lalbagh · regular' },
  { q: 'I lost four biscuits to the dunk test on their website and none at the actual counter. Three seconds. It works.', n: 'Tanvir H.', p: 'Armanitola · regular' },
  { q: 'Bon ruti with enough butter to grout a bathroom. I come twice a week and regret nothing.', n: 'Rafiq A.', p: 'Shankhari Bazar · regular' },
  { q: 'The pour alone is worth the walk. Then you taste the malai cha and realise the pour was just the trailer.', n: 'Sadia R.', p: 'Dhanmondi · regular' },
]

export const DAY = [
  { t: '6:00', h: 6, d: 'First boil. Ginger gets pounded and the shutters go up.' },
  { t: '8:30', h: 8.5, d: 'Bon ruti and dim toast come out. The office crowd stands two deep.' },
  { t: '13:00', h: 13, d: 'Keema bhuna until it runs out, usually by half past.' },
  { t: '16:30', h: 16.5, d: 'The rush. Four hundred cups of cha and a tray of shingara in an hour.' },
  { t: '23:00', h: 23, d: 'Last rong cha. The pan gets scrubbed for tomorrow.' },
]
