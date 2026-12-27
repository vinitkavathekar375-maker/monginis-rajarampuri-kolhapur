export type ProductCategoryId = 'all' | 'cakes' | 'pizzas' | 'snacks';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategoryId, 'all'>;
  diet?: 'veg' | 'non-veg';
  subtitle: string;
  priceNote: string;
  image: string;
  alt: string;
  description: string;
}

export const PRODUCT_CATEGORIES: { id: ProductCategoryId; label: string }[] = [
  { id: 'all', label: 'All (16)' },
  { id: 'cakes', label: 'Cakes & Pastries' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'snacks', label: 'Sandwiches & Snacks' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'special-cake',
    name: 'Special Cake',
    category: 'cakes',
    subtitle: 'Celebration Cake',
    priceNote: '500g / 1kg · Price on enquiry',
    image: '/assets/food/special-cake.jpg',
    alt: 'Two-tier celebration cake finished with fresh berries and dark chocolate curls',
    description: 'Layered cream celebration cake dressed with berries, chocolate curls, and soft buttercream.',
  },
  {
    id: 'rasmalai-cake-slice',
    name: 'Rasmalai Cake Slice',
    category: 'cakes',
    subtitle: 'Signature Slice',
    priceNote: 'Chilled counter · Price on enquiry',
    image: '/assets/food/rasmalai-cake-slice.jpg',
    alt: 'Saffron-infused Rasmalai cake slice topped with pistachios and rose petals',
    description: 'Saffron-tinted sponge layered with creamy rasmalai mousse, crushed pistachios, and dried rose petals.',
  },
  {
    id: 'chocolate-cake',
    name: 'Chocolate Cake',
    category: 'cakes',
    subtitle: 'Celebration Cake',
    priceNote: '500g / 1kg · Price on enquiry',
    image: '/assets/food/chocolate-cake.jpg',
    alt: 'Glossy dark chocolate truffle cake with chocolate shavings',
    description: 'Velvety cocoa sponge and silky mousse finished in dark mirror ganache and chocolate curls.',
  },
  {
    id: 'butterscotch-pastry-cake',
    name: 'Butterscotch Cake',
    category: 'cakes',
    subtitle: 'Pastry Cake',
    priceNote: '500g / 1kg · Price on enquiry',
    image: '/assets/food/butterscotch-pastry-cake.jpg',
    alt: 'Caramel butterscotch cream cake',
    description: 'Light sponge swirled with caramel cream and crunchy golden praline notes.',
  },
  {
    id: 'cheese-cake',
    name: 'Baked Cheese Cake',
    category: 'cakes',
    subtitle: 'Chilled Dessert',
    priceNote: 'Slice · Price on enquiry',
    image: '/assets/food/cheese-cake.jpg',
    alt: 'Baked cheesecake slice on a ceramic plate',
    description: 'Rich, smooth baked cheesecake slice resting on a buttery biscuit crumb base.',
  },
  {
    id: 'chocolate-pastry',
    name: 'Chocolate Pastry',
    category: 'cakes',
    subtitle: 'Pastry Slice',
    priceNote: 'Single slice · Price on enquiry',
    image: '/assets/food/chocolate-pastry.jpg',
    alt: 'Layered dark chocolate pastry slice',
    description: 'Individual celebration slice with alternating cocoa sponge and whipped truffle cream.',
  },

  // Pizzas
  {
    id: 'indian-tikka-pizza',
    name: 'Indian Tikka Pizza',
    category: 'pizzas',
    diet: 'veg',
    subtitle: 'Hot Café Pizza',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/indian-tikka-pizza.jpg',
    alt: 'Freshly baked Indian Tikka Pizza topped with charred paneer and peppers',
    description: 'Blistered crust topped with spiced tikka paneer, red onions, herbs, and melted cheese.',
  },
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    category: 'pizzas',
    diet: 'veg',
    subtitle: 'Hot Café Pizza',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/margherita-pizza.jpg',
    alt: 'Classic Margherita Pizza with fresh basil on a wooden board',
    description: 'Hand-stretched crust finished with tomato sauce, melted mozzarella, and fragrant basil leaves.',
  },
  {
    id: 'pesto-pizza',
    name: 'Pesto Pizza',
    category: 'pizzas',
    diet: 'veg',
    subtitle: 'Hot Café Pizza',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/pesto-pizza.jpg',
    alt: 'Aromatic herb pesto pizza served warm',
    description: 'Crisp-edged base layered with vibrant basil pesto, cheese, and garden vegetables.',
  },
  {
    id: 'veg-cheese-pizza',
    name: 'Veg Cheese Pizza',
    category: 'pizzas',
    diet: 'veg',
    subtitle: 'Hot Café Pizza',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/veg-cheese-pizza.jpg',
    alt: 'Loaded Veg Cheese Pizza baked golden',
    description: 'Hearty vegetable and melted cheese pizza baked until bubbling and golden.',
  },

  // Sandwiches & Snacks
  {
    id: 'bombay-chutney-sandwich',
    name: 'Bombay Chutney',
    category: 'snacks',
    diet: 'veg',
    subtitle: 'Sandwich',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/bombay-chutney-sandwich.jpg',
    alt: 'Bombay Chutney Sandwich with fresh vegetables and mint chutney',
    description: 'Toasted layered sandwich packed with fresh vegetables and tangy green mint chutney.',
  },
  {
    id: 'chicken-sandwich',
    name: 'Chicken Sandwich',
    category: 'snacks',
    diet: 'non-veg',
    subtitle: 'Sandwich',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/chicken-sandwich.jpg',
    alt: 'Toasted Chicken Sandwich stacked with greens',
    description: 'Hearty toasted sandwich stacked with savoury chicken filling, crisp lettuce, and creamy dressing.',
  },
  {
    id: 'paneer-puff',
    name: 'Paneer Puff',
    category: 'snacks',
    diet: 'veg',
    subtitle: 'Bakery Snack',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/paneer-puff.jpg',
    alt: 'Golden flaky Paneer Puff filled with spiced paneer and peas',
    description: 'Crisp, buttery layered puff pastry filled with warmly spiced paneer and peas.',
  },
  {
    id: 'chicken-tamales',
    name: 'Chicken Tamales',
    category: 'snacks',
    diet: 'non-veg',
    subtitle: 'Bakery Snack',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/chicken-tamales.jpg',
    alt: 'Crispy savoury Chicken Tamales bites served with dip',
    description: 'Crispy savoury bites plated warm with a side of tangy dipping sauce.',
  },
  {
    id: 'roll-manchurian',
    name: 'Roll Manchurian',
    category: 'snacks',
    subtitle: 'Bakery Snack',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/roll-manchurian.jpg',
    alt: 'Warm savoury Roll Manchurian bakery bites',
    description: 'Freshly baked soft rolls paired with bold, savoury Manchurian filling.',
  },
  {
    id: 'savory-snack',
    name: 'Savory Snack Platter',
    category: 'snacks',
    subtitle: 'Café Share Plate',
    priceNote: 'Confirm price in-store',
    image: '/assets/food/savory-snack.jpg',
    alt: 'Loaded cheesy café snack platter',
    description: 'Warm shareable plate topped with melted cheese and herbs—great alongside coffee.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'shop' | 'cakes' | 'snacks';
  isRealStorePhoto?: boolean;
}

/**
 * Balanced blend: REAL shop/ambience photos from the Kolhapur storefront & PDF,
 * paired with natural editorial food photography for cakes, pizzas, and snacks.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'storefront',
    src: '/assets/bakery/storefront.jpg',
    alt: 'Monginis Cake Shop Rajarampuri storefront signboard',
    caption: 'Rajarampuri Storefront (Real Photo)',
    category: 'shop',
    isRealStorePhoto: true,
  },
  {
    id: 'special-cake',
    src: '/assets/food/special-cake.jpg',
    alt: 'Special Celebration Cake with berries and chocolate curls',
    caption: 'Special Celebration Cake',
    category: 'cakes',
  },
  {
    id: 'ambience-seating',
    src: '/assets/bakery/ambience-seating.jpg',
    alt: 'Dine-in seating area',
    caption: 'Dine-In Seating (Real Photo)',
    category: 'shop',
    isRealStorePhoto: true,
  },
  {
    id: 'indian-tikka-pizza',
    src: '/assets/food/indian-tikka-pizza.jpg',
    alt: 'Indian Tikka Pizza',
    caption: 'Indian Tikka Pizza',
    category: 'snacks',
  },
  {
    id: 'rasmalai-cake-slice',
    src: '/assets/food/rasmalai-cake-slice.jpg',
    alt: 'Rasmalai Cake Slice',
    caption: 'Rasmalai Cake Slice',
    category: 'cakes',
  },
  {
    id: 'ambience-patio',
    src: '/assets/bakery/ambience-patio.jpg',
    alt: 'Evening patio seating',
    caption: 'Evening Patio Seating (Real Photo)',
    category: 'shop',
    isRealStorePhoto: true,
  },
  {
    id: 'cheese-cake',
    src: '/assets/food/cheese-cake.jpg',
    alt: 'Baked Cheese Cake slice',
    caption: 'Baked Cheese Cake',
    category: 'cakes',
  },
  {
    id: 'pastry-display',
    src: '/assets/pastries/pastry-display.jpg',
    alt: 'Pastry display counter',
    caption: 'Pastry Display Counter (Real Photo)',
    category: 'shop',
    isRealStorePhoto: true,
  },
  {
    id: 'bombay-chutney-sandwich',
    src: '/assets/food/bombay-chutney-sandwich.jpg',
    alt: 'Bombay Chutney Sandwich',
    caption: 'Bombay Chutney Sandwich',
    category: 'snacks',
  },
  {
    id: 'chocolate-cake',
    src: '/assets/food/chocolate-cake.jpg',
    alt: 'Chocolate Truffle Cake',
    caption: 'Chocolate Truffle Cake',
    category: 'cakes',
  },
  {
    id: 'margherita-pizza',
    src: '/assets/food/margherita-pizza.jpg',
    alt: 'Margherita Pizza on wooden board',
    caption: 'Margherita Pizza',
    category: 'snacks',
  },
  {
    id: 'ambience-entrance',
    src: '/assets/bakery/ambience-entrance.jpg',
    alt: 'Bakery evening entrance',
    caption: 'Evening Entrance (Real Photo)',
    category: 'shop',
    isRealStorePhoto: true,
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

export const REFERENCE_PDF_REVIEWS: ReviewEntry[] = [
  {
    id: 'siddhi-chavan',
    author: 'Siddhi Chavan',
    meta: 'Local Guide · 26 reviews',
    rating: 4,
    quote:
      'Amazing ambience and service. Food is fresh and tasty. I had coffee, croissant and paneer puff. Everything I ordered was very tasty, I highly recommend this place.',
    sourceNote: 'Customer review excerpt · View live Google listing for latest feedback',
  },
  {
    id: 'rahul-misal',
    author: 'Rahul Misal',
    meta: 'Local Guide · 7 reviews',
    rating: 5,
    quote:
      'Absolute hidden gem for bakery lovers! Freshly baked croissants, delicious pastries, and a lovely, cozy atmosphere. Will definitely be coming back!',
    sourceNote: 'Customer review excerpt · View live Google listing for latest feedback',
  },
];
