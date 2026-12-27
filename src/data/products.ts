export type ProductCategoryId = 'all' | 'cakes' | 'pizzas' | 'sandwiches' | 'snacks';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategoryId, 'all'>;
  diet?: 'veg' | 'non-veg';
  badge: string;
  badgeTone: 'tertiary' | 'secondary' | 'neutral';
  image: string;
  alt: string;
  description: string;
  needsThumbnailCrop?: boolean;
}

export const PRODUCT_CATEGORIES: { id: ProductCategoryId; label: string }[] = [
  { id: 'all', label: 'All (16)' },
  { id: 'cakes', label: 'Cakes & Pastries' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'sandwiches', label: 'Sandwiches' },
  { id: 'snacks', label: 'Bakery Snacks' },
];

export const PRODUCTS: ProductItem[] = [
  // Cakes, Pastries & Desserts
  {
    id: 'special-cake',
    name: 'Special Cake',
    category: 'cakes',
    badge: 'Cake',
    badgeTone: 'tertiary',
    image: '/assets/cakes/special-cake.jpg',
    alt: 'Special chocolate celebration cake with white cream roses',
    description: 'Dark chocolate celebration glaze finished with hand-piped white cream roses and cherries.',
    needsThumbnailCrop: true,
  },
  {
    id: 'rasmalai-cake-slice',
    name: 'Rasmalai Cake Slice',
    category: 'cakes',
    badge: 'Cake',
    badgeTone: 'tertiary',
    image: '/assets/cakes/rasmalai-cake-slice.jpg',
    alt: 'Rasmalai cake with saffron-cream frosting in bakery chiller',
    description: 'Saffron-tinted whipped cream celebration cake inspired by classic rasmalai.',
    needsThumbnailCrop: true,
  },
  {
    id: 'chocolate-cake',
    name: 'Chocolate Cake',
    category: 'cakes',
    badge: 'Cake',
    badgeTone: 'tertiary',
    image: '/assets/cakes/chocolate-cake.jpg',
    alt: 'Custom chocolate cake topped with pink icing roses and fruit',
    description: 'Rich chocolate celebration cake with glossy ganache and custom floral piping.',
    needsThumbnailCrop: true,
  },
  {
    id: 'butterscotch-pastry-cake',
    name: 'Butterscotch Pastry Cake',
    category: 'cakes',
    badge: 'Pastry',
    badgeTone: 'tertiary',
    image: '/assets/pastries/butterscotch-pastry-cake.jpg',
    alt: 'White cream butterscotch birthday cake with cherry border',
    description: 'Classic cream-frosted birthday cake with piped border swirls and glazed cherries.',
    needsThumbnailCrop: true,
  },
  {
    id: 'cheese-cake',
    name: 'Cheese Cake',
    category: 'cakes',
    badge: 'Dessert',
    badgeTone: 'tertiary',
    image: '/assets/cakes/cheese-cake.jpg',
    alt: 'Golden baked cheesecake slice on a white plate',
    description: 'Velvety baked cheesecake slice on a dark biscuit crumb base.',
    needsThumbnailCrop: true,
  },
  {
    id: 'chocolate-pastry',
    name: 'Chocolate Pastry',
    category: 'cakes',
    badge: 'Pastry',
    badgeTone: 'tertiary',
    image: '/assets/pastries/chocolate-pastry.jpg',
    alt: 'Chocolate pastries topped with wafer cookies',
    description: 'Layered cocoa pastries topped with creamy swirl and chocolate biscuit garnish.',
    needsThumbnailCrop: true,
  },

  // Pizzas
  {
    id: 'indian-tikka-pizza',
    name: 'Indian Tikka Pizza',
    category: 'pizzas',
    badge: 'Pizza',
    badgeTone: 'secondary',
    image: '/assets/pizzas/indian-tikka-pizza.jpg',
    alt: 'Sliced Indian Tikka Pizza topped with spiced veggies and cheese',
    description: 'Generously topped baked pizza with spiced tikka flavours and melted cheese.',
    needsThumbnailCrop: true,
  },
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    category: 'pizzas',
    diet: 'veg',
    badge: 'Pizza',
    badgeTone: 'secondary',
    image: '/assets/pizzas/margherita-pizza.jpg',
    alt: 'Classic Margherita Pizza served on a wooden board',
    description: 'Crisp-edged crust finished with tomato sauce, melted cheese, basil, and cherry tomatoes.',
    needsThumbnailCrop: true,
  },
  {
    id: 'pesto-pizza',
    name: 'Pesto Pizza',
    category: 'pizzas',
    diet: 'veg',
    badge: 'Pizza',
    badgeTone: 'secondary',
    image: '/assets/pizzas/pesto-pizza.jpg',
    alt: 'Herb pesto pizza served alongside creamy dip',
    description: 'Aromatic herb pesto base with melted cheese, olives, and capsicum.',
    needsThumbnailCrop: true,
  },
  {
    id: 'veg-cheese-pizza',
    name: 'Veg Cheese Pizza',
    category: 'pizzas',
    diet: 'veg',
    badge: 'Pizza',
    badgeTone: 'secondary',
    image: '/assets/pizzas/veg-cheese-pizza.jpg',
    alt: 'Pan-baked Veg Cheese Pizza with fresh tomato slices',
    description: 'Loaded vegetable and cheese pan pizza baked golden at the edges.',
    needsThumbnailCrop: true,
  },

  // Sandwiches
  {
    id: 'bombay-chutney-sandwich',
    name: 'Bombay Chutney Sandwich',
    category: 'sandwiches',
    diet: 'veg',
    badge: 'Sandwich',
    badgeTone: 'neutral',
    image: '/assets/sandwiches/bombay-chutney-sandwich.jpg',
    alt: 'Layered Bombay Chutney Sandwich on a plate',
    description: 'Toasted layered sandwich packed with fresh vegetables and tangy green chutney.',
    needsThumbnailCrop: true,
  },
  {
    id: 'chicken-sandwich',
    name: 'Chicken Sandwich',
    category: 'sandwiches',
    diet: 'non-veg',
    badge: 'Sandwich',
    badgeTone: 'neutral',
    image: '/assets/sandwiches/chicken-sandwich.jpg',
    alt: 'Stacked Chicken Sandwich held with wooden picks',
    description: 'Hearty toasted sandwich stacked with savoury chicken filling, lettuce, and cheese.',
    needsThumbnailCrop: true,
  },

  // Bakery Snacks
  {
    id: 'paneer-puff',
    name: 'Paneer Puff',
    category: 'snacks',
    diet: 'veg',
    badge: 'Snack',
    badgeTone: 'neutral',
    image: '/assets/products/paneer-puff.jpg',
    alt: 'Golden flaky Paneer Puff served on a white plate',
    description: 'Flaky, golden-baked puff pastry filled with spiced paneer.',
    needsThumbnailCrop: true,
  },
  {
    id: 'chicken-tamales',
    name: 'Chicken Tamales',
    category: 'snacks',
    diet: 'non-veg',
    badge: 'Snack',
    badgeTone: 'neutral',
    image: '/assets/products/chicken-tamales.jpg',
    alt: 'Crispy golden Chicken Tamales served with yellow dip',
    description: 'Crispy savoury snack bites plated with a side of dipping sauce.',
    needsThumbnailCrop: true,
  },
  {
    id: 'roll-manchurian',
    name: 'Roll Manchurian',
    category: 'snacks',
    badge: 'Snack',
    badgeTone: 'neutral',
    image: '/assets/products/roll-manchurian.jpg',
    alt: 'Freshly baked rolls and Manchurian display tray',
    description: 'Bakery counter tray featuring soft rolls and savoury Manchurian bites.',
    needsThumbnailCrop: true,
  },
  {
    id: 'savory-snack',
    name: 'Savory Snack Platter',
    category: 'snacks',
    badge: 'Snack',
    badgeTone: 'neutral',
    image: '/assets/products/savory-snack.jpg',
    alt: 'Loaded cheesy fries and savoury snack plate',
    description: 'Warm, shareable café platter topped with melted cheese and seasoning.',
    needsThumbnailCrop: true,
  },
];

export interface FeaturedCategoryCard {
  id: ProductCategoryId;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  needsThumbnailCrop?: boolean;
}

export const FEATURED_CATEGORIES: FeaturedCategoryCard[] = [
  {
    id: 'cakes',
    title: 'Celebration Cakes',
    subtitle: 'Chocolate, Rasmalai & Special Cakes',
    image: '/assets/cakes/chocolate-cake.jpg',
    alt: 'Celebration Chocolate Cake',
    needsThumbnailCrop: true,
  },
  {
    id: 'cakes',
    title: 'Pastries',
    subtitle: 'Butterscotch Pastry & Chocolate Pastries',
    image: '/assets/pastries/butterscotch-pastry-cake.jpg',
    alt: 'Butterscotch Pastry Cake',
    needsThumbnailCrop: true,
  },
  {
    id: 'pizzas',
    title: 'Pizzas',
    subtitle: 'Indian Tikka, Margherita, Pesto & Veg Cheese',
    image: '/assets/pizzas/indian-tikka-pizza.jpg',
    alt: 'Indian Tikka Pizza',
    needsThumbnailCrop: true,
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches',
    subtitle: 'Bombay Chutney & Chicken Sandwiches',
    image: '/assets/sandwiches/bombay-chutney-sandwich.jpg',
    alt: 'Bombay Chutney Sandwich',
    needsThumbnailCrop: true,
  },
  {
    id: 'snacks',
    title: 'Bakery Snacks',
    subtitle: 'Paneer Puff, Roll Manchurian & Savoury Bites',
    image: '/assets/products/paneer-puff.jpg',
    alt: 'Paneer Puff snack',
    needsThumbnailCrop: true,
  },
  {
    id: 'cakes',
    title: 'Desserts',
    subtitle: 'Cheese Cake & Chilled Sweet Treats',
    image: '/assets/cakes/cheese-cake.jpg',
    alt: 'Baked Cheese Cake slice',
    needsThumbnailCrop: true,
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'bakery' | 'cakes' | 'savory';
  aspect: 'wide' | 'landscape' | 'square';
  needsThumbnailCrop?: boolean;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'storefront',
    src: '/assets/bakery/storefront.jpg',
    alt: 'Monginis Cake Shop Rajarampuri storefront',
    caption: 'Monginis Cake Shop Storefront — Rajarampuri, 1st Lane',
    category: 'bakery',
    aspect: 'wide',
    needsThumbnailCrop: false,
  },
  {
    id: 'special-cake',
    src: '/assets/cakes/special-cake.jpg',
    alt: 'Special Celebration Cake with white cream roses',
    caption: 'Special Celebration Cake',
    category: 'cakes',
    aspect: 'square',
    needsThumbnailCrop: true,
  },
  {
    id: 'ambience-seating',
    src: '/assets/bakery/ambience-seating.jpg',
    alt: 'Dine-in seating area',
    caption: 'Dine-In Seating & Ambience (from reference PDF)',
    category: 'bakery',
    aspect: 'landscape',
    needsThumbnailCrop: false,
  },
  {
    id: 'indian-tikka-pizza',
    src: '/assets/pizzas/indian-tikka-pizza.jpg',
    alt: 'Indian Tikka Pizza',
    caption: 'Indian Tikka Pizza',
    category: 'savory',
    aspect: 'square',
    needsThumbnailCrop: true,
  },
  {
    id: 'rasmalai-cake-slice',
    src: '/assets/cakes/rasmalai-cake-slice.jpg',
    alt: 'Rasmalai Cake Slice',
    caption: 'Rasmalai Cake',
    category: 'cakes',
    aspect: 'square',
    needsThumbnailCrop: true,
  },
  {
    id: 'ambience-patio',
    src: '/assets/bakery/ambience-patio.jpg',
    alt: 'Outdoor evening patio seating',
    caption: 'Evening Patio Seating (from reference PDF)',
    category: 'bakery',
    aspect: 'landscape',
    needsThumbnailCrop: false,
  },
  {
    id: 'cheese-cake',
    src: '/assets/cakes/cheese-cake.jpg',
    alt: 'Cheese Cake slice',
    caption: 'Cheese Cake Slice',
    category: 'cakes',
    aspect: 'square',
    needsThumbnailCrop: true,
  },
  {
    id: 'pastry-display',
    src: '/assets/pastries/pastry-display.jpg',
    alt: 'Pastry display counter',
    caption: 'Pastry Display Counter (from reference PDF)',
    category: 'cakes',
    aspect: 'landscape',
    needsThumbnailCrop: false,
  },
  {
    id: 'bombay-chutney-sandwich',
    src: '/assets/sandwiches/bombay-chutney-sandwich.jpg',
    alt: 'Bombay Chutney Sandwich',
    caption: 'Bombay Chutney Sandwich',
    category: 'savory',
    aspect: 'square',
    needsThumbnailCrop: true,
  },
  {
    id: 'chocolate-cake',
    src: '/assets/cakes/chocolate-cake.jpg',
    alt: 'Chocolate Celebration Cake',
    caption: 'Chocolate Celebration Cake',
    category: 'cakes',
    aspect: 'square',
    needsThumbnailCrop: true,
  },
  {
    id: 'margherita-pizza',
    src: '/assets/pizzas/margherita-pizza.jpg',
    alt: 'Margherita Pizza',
    caption: 'Margherita Pizza',
    category: 'savory',
    aspect: 'square',
    needsThumbnailCrop: true,
  },
  {
    id: 'ambience-entrance',
    src: '/assets/bakery/ambience-entrance.jpg',
    alt: 'Bakery evening entrance',
    caption: 'Evening Entrance (from reference PDF)',
    category: 'bakery',
    aspect: 'landscape',
    needsThumbnailCrop: false,
  },
];

export interface ReviewEntry {
  id: string;
  author: string;
  meta: string;
  rating: number;
  quote: string;
  sourceNote: string;
}

/**
 * Sample review quotes extracted from Pages 2–3 of the supplied reference PDF.
 * Note: The PDF mixes screenshots from another Kolhapur bakery listing ("The Oven Milano's",
 * rated 4.2 ★ / 287 reviews) with Monginis Cake Shop (rated 4.4 ★ / 172 reviews).
 * We do NOT mix ratings — these quotes are explicitly labelled as reference PDF feedback
 * so the owner can verify or replace them with live Monginis reviews before publishing.
 */
export const REFERENCE_PDF_REVIEWS: ReviewEntry[] = [
  {
    id: 'siddhi-chavan',
    author: 'Siddhi Chavan',
    meta: 'Local Guide · 26 reviews · 22 photos',
    rating: 4,
    quote:
      'Amazing ambience and service. Food is fresh and tasty. I had coffee, Croissant and paneer puff. Everything I ordered was very tasty, I highly recommend this place.',
    sourceNote: 'Customer review excerpt · View live Google listing for latest feedback',
  },
  {
    id: 'rahul-misal',
    author: 'Rahul Misal',
    meta: 'Local Guide · 7 reviews · 47 photos',
    rating: 5,
    quote:
      'Absolute hidden gem for bakery lovers! Freshly baked croissants, delicious pastries, and a lovely, cozy atmosphere. Will definitely be coming back!',
    sourceNote: 'Customer review excerpt · View live Google listing for latest feedback',
  },
];
