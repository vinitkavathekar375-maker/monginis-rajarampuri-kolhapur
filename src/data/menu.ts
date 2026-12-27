export type MenuCategoryId =
  | 'all'
  | 'soups'
  | 'salads'
  | 'pastas'
  | 'pizzas'
  | 'sandwiches'
  | 'cakes';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  diet?: 'veg' | 'non-veg' | 'both';
  /** Verified prices only from Page 4 of the supplied reference PDF. Never invent prices. */
  priceLabel?: string;
  image?: string;
  imageAlt?: string;
  needsThumbnailCrop?: boolean;
  actionLabel?: string;
  note?: string;
}

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'soups', label: 'Soups' },
  { id: 'salads', label: 'Salads' },
  { id: 'pastas', label: 'Pastas' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'sandwiches', label: 'Sandwiches' },
  { id: 'cakes', label: 'Cakes & Pastries' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Soups (from supplied reference PDF page 4)
  {
    id: 'soup-manchow',
    name: 'Manchow Soup',
    category: 'soups',
    diet: 'both',
    priceLabel: '₹40 / ₹50',
    note: 'Veg / Chicken',
    actionLabel: 'Enquire',
  },
  {
    id: 'soup-lemon-corriander',
    name: 'Lemon Corriander Soup',
    category: 'soups',
    diet: 'both',
    priceLabel: '₹40 / ₹50',
    note: 'Veg / Chicken',
    actionLabel: 'Enquire',
  },
  {
    id: 'soup-tomato-basil',
    name: 'Tomato Basil Soup',
    category: 'soups',
    diet: 'veg',
    priceLabel: '₹40',
    note: 'Veg',
    actionLabel: 'Enquire',
  },
  {
    id: 'soup-cream-mushroom',
    name: 'Cream of Mushroom Soup',
    category: 'soups',
    diet: 'both',
    priceLabel: '₹40 / ₹50',
    note: 'Veg / Chicken',
    actionLabel: 'Enquire',
  },

  // Salads (from supplied reference PDF page 4)
  {
    id: 'salad-caesar',
    name: "Caesar's Salad",
    category: 'salads',
    priceLabel: '₹130',
    actionLabel: 'Enquire',
  },
  {
    id: 'salad-honey-mustard',
    name: 'Honey Mustard Salad',
    category: 'salads',
    priceLabel: '₹130',
    actionLabel: 'Enquire',
  },
  {
    id: 'salad-green',
    name: 'Green Salad',
    category: 'salads',
    diet: 'veg',
    priceLabel: '₹60',
    actionLabel: 'Enquire',
  },

  // Pastas (from supplied reference PDF page 4)
  {
    id: 'pasta-alfredo',
    name: 'Pasta Alfredo',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹120 / ₹150',
    note: 'Veg / Chicken',
    actionLabel: 'Enquire',
  },
  {
    id: 'pasta-arrabbiata',
    name: 'Arrabbiata Pasta',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹120 / ₹150',
    note: 'Veg / Chicken',
    actionLabel: 'Enquire',
  },
  {
    id: 'pasta-creamy-pesto',
    name: 'Creamy Pesto Pasta',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹120 / ₹150',
    note: 'Veg / Chicken',
    actionLabel: 'Enquire',
  },
  {
    id: 'pasta-curry',
    name: 'Curry Pasta',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹120 / ₹150',
    note: 'Veg / Chicken',
    actionLabel: 'Enquire',
  },
  {
    id: 'pasta-lasagna',
    name: 'Lasagna',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹230 / ₹270',
    note: 'Veg / Chicken',
    actionLabel: 'Enquire',
  },

  // Pizzas (real PDF photographs — no unverified prices added)
  {
    id: 'pizza-indian-tikka',
    name: 'Indian Tikka Pizza',
    category: 'pizzas',
    image: '/assets/pizzas/indian-tikka-pizza.jpg',
    imageAlt: 'Indian Tikka Pizza slice photo from the supplied bakery PDF',
    needsThumbnailCrop: true,
    actionLabel: 'Enquire',
  },
  {
    id: 'pizza-margherita',
    name: 'Margherita Pizza',
    category: 'pizzas',
    diet: 'veg',
    image: '/assets/pizzas/margherita-pizza.jpg',
    imageAlt: 'Margherita Pizza on wooden board from the supplied bakery PDF',
    needsThumbnailCrop: true,
    actionLabel: 'Enquire',
  },
  {
    id: 'pizza-pesto',
    name: 'Pesto Pizza',
    category: 'pizzas',
    diet: 'veg',
    image: '/assets/pizzas/pesto-pizza.jpg',
    imageAlt: 'Pesto Pizza served with dip from the supplied bakery PDF',
    needsThumbnailCrop: true,
    actionLabel: 'Enquire',
  },
  {
    id: 'pizza-veg-cheese',
    name: 'Veg Cheese Pizza',
    category: 'pizzas',
    diet: 'veg',
    image: '/assets/pizzas/veg-cheese-pizza.jpg',
    imageAlt: 'Veg Cheese Pizza baked in pan from the supplied bakery PDF',
    needsThumbnailCrop: true,
    actionLabel: 'Enquire',
  },

  // Sandwiches & Bakery Snacks (real PDF photographs)
  {
    id: 'sandwich-bombay-chutney',
    name: 'Bombay Chutney Sandwich',
    category: 'sandwiches',
    diet: 'veg',
    image: '/assets/sandwiches/bombay-chutney-sandwich.jpg',
    imageAlt: 'Bombay Chutney Sandwich from the supplied bakery PDF',
    needsThumbnailCrop: true,
    actionLabel: 'Enquire',
  },
  {
    id: 'sandwich-chicken',
    name: 'Chicken Sandwich',
    category: 'sandwiches',
    diet: 'non-veg',
    image: '/assets/sandwiches/chicken-sandwich.jpg',
    imageAlt: 'Chicken Sandwich from the supplied bakery PDF',
    needsThumbnailCrop: true,
    actionLabel: 'Enquire',
  },
  {
    id: 'snack-paneer-puff',
    name: 'Paneer Puff',
    category: 'sandwiches',
    diet: 'veg',
    image: '/assets/products/paneer-puff.jpg',
    imageAlt: 'Flaky Paneer Puff served on plate from the supplied bakery PDF',
    needsThumbnailCrop: true,
    actionLabel: 'Enquire',
  },
  {
    id: 'snack-roll-manchurian',
    name: 'Roll Manchurian',
    category: 'sandwiches',
    image: '/assets/products/roll-manchurian.jpg',
    imageAlt: 'Roll Manchurian snack tray from the supplied bakery PDF',
    needsThumbnailCrop: true,
    actionLabel: 'Enquire',
  },

  // Cakes, Pastries & Desserts (real PDF photographs)
  {
    id: 'cake-special',
    name: 'Special Cake',
    category: 'cakes',
    image: '/assets/cakes/special-cake.jpg',
    imageAlt: 'Special chocolate celebration cake with white cream roses',
    needsThumbnailCrop: true,
    actionLabel: 'Order Cake',
  },
  {
    id: 'cake-rasmalai',
    name: 'Rasmalai Cake Slice',
    category: 'cakes',
    image: '/assets/cakes/rasmalai-cake-slice.jpg',
    imageAlt: 'Rasmalai cake garnished with yellow cream and pistachio',
    needsThumbnailCrop: true,
    actionLabel: 'Order Cake',
  },
  {
    id: 'cake-chocolate',
    name: 'Chocolate Cake',
    category: 'cakes',
    image: '/assets/cakes/chocolate-cake.jpg',
    imageAlt: 'Chocolate celebration cake with floral frosting and cherry',
    needsThumbnailCrop: true,
    actionLabel: 'Order Cake',
  },
  {
    id: 'cake-cheese',
    name: 'Cheese Cake',
    category: 'cakes',
    image: '/assets/cakes/cheese-cake.jpg',
    imageAlt: 'Baked Cheese Cake slice served with wooden spoons',
    needsThumbnailCrop: true,
    actionLabel: 'Order Slice',
  },
  {
    id: 'pastry-butterscotch',
    name: 'Butterscotch Pastry Cake',
    category: 'cakes',
    image: '/assets/pastries/butterscotch-pastry-cake.jpg',
    imageAlt: 'Butterscotch birthday pastry cake with cherry piping',
    needsThumbnailCrop: true,
    actionLabel: 'Order Cake',
  },
  {
    id: 'pastry-chocolate',
    name: 'Chocolate Pastry',
    category: 'cakes',
    image: '/assets/pastries/chocolate-pastry.jpg',
    imageAlt: 'Chocolate pastries topped with dark chocolate wafer',
    needsThumbnailCrop: true,
    actionLabel: 'Enquire',
  },
];
