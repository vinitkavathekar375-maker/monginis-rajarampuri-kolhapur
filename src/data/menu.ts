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
  /** Verified prices from Page 4 of the supplied reference PDF. Never invent prices. */
  priceLabel?: string;
  image?: string;
  imageAlt?: string;
  actionLabel?: string;
  note?: string;
}

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'soups', label: 'Soups' },
  { id: 'salads', label: 'Salads' },
  { id: 'pastas', label: 'Pastas' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'sandwiches', label: 'Sandwiches & Snacks' },
  { id: 'cakes', label: 'Cakes & Pastries' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Soups (PDF page 4 verified pricing)
  {
    id: 'soup-manchow',
    name: 'Manchow Soup',
    category: 'soups',
    diet: 'both',
    priceLabel: '₹40 / ₹50',
    note: 'Veg / Chicken',
  },
  {
    id: 'soup-lemon-corriander',
    name: 'Lemon Coriander Soup',
    category: 'soups',
    diet: 'both',
    priceLabel: '₹40 / ₹50',
    note: 'Veg / Chicken',
  },
  {
    id: 'soup-tomato-basil',
    name: 'Tomato Basil Soup',
    category: 'soups',
    diet: 'veg',
    priceLabel: '₹40',
    note: 'Veg',
  },
  {
    id: 'soup-cream-mushroom',
    name: 'Cream of Mushroom',
    category: 'soups',
    diet: 'both',
    priceLabel: '₹40 / ₹50',
    note: 'Veg / Chicken',
  },

  // Salads (PDF page 4 verified pricing)
  {
    id: 'salad-caesar',
    name: "Caesar's Salad",
    category: 'salads',
    priceLabel: '₹130',
    note: 'Confirm veg/non-veg in-store',
  },
  {
    id: 'salad-honey-mustard',
    name: 'Honey Mustard Salad',
    category: 'salads',
    priceLabel: '₹130',
    note: 'Confirm veg/non-veg in-store',
  },
  {
    id: 'salad-green',
    name: 'Green Salad',
    category: 'salads',
    diet: 'veg',
    priceLabel: '₹60',
    note: 'Veg',
  },

  // Pastas (PDF page 4 verified pricing)
  {
    id: 'pasta-alfredo',
    name: 'Pasta Alfredo',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹120 / ₹150',
    note: 'Veg / Chicken',
  },
  {
    id: 'pasta-arrabbiata',
    name: 'Arrabbiata Pasta',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹120 / ₹150',
    note: 'Veg / Chicken',
  },
  {
    id: 'pasta-creamy-pesto',
    name: 'Creamy Pesto Pasta',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹120 / ₹150',
    note: 'Veg / Chicken',
  },
  {
    id: 'pasta-curry',
    name: 'Curry Pasta',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹120 / ₹150',
    note: 'Veg / Chicken',
  },
  {
    id: 'pasta-lasagna',
    name: 'Lasagna',
    category: 'pastas',
    diet: 'both',
    priceLabel: '₹230 / ₹270',
    note: 'Veg / Chicken',
  },

  // Pizzas
  {
    id: 'pizza-indian-tikka',
    name: 'Indian Tikka Pizza',
    category: 'pizzas',
    diet: 'veg',
    image: '/assets/food/indian-tikka-pizza.jpg',
    imageAlt: 'Indian Tikka Pizza topped with spiced paneer and veggies',
    note: 'Confirm price in-store',
  },
  {
    id: 'pizza-margherita',
    name: 'Margherita Pizza',
    category: 'pizzas',
    diet: 'veg',
    image: '/assets/food/margherita-pizza.jpg',
    imageAlt: 'Freshly baked Margherita Pizza on wooden board',
    note: 'Confirm price in-store',
  },
  {
    id: 'pizza-pesto',
    name: 'Pesto Pizza',
    category: 'pizzas',
    diet: 'veg',
    image: '/assets/food/pesto-pizza.jpg',
    imageAlt: 'Herb pesto pizza with melted cheese and vegetables',
    note: 'Confirm price in-store',
  },
  {
    id: 'pizza-veg-cheese',
    name: 'Veg Cheese Pizza',
    category: 'pizzas',
    diet: 'veg',
    image: '/assets/food/veg-cheese-pizza.jpg',
    imageAlt: 'Golden baked Veg Cheese Pizza',
    note: 'Confirm price in-store',
  },

  // Sandwiches & Snacks
  {
    id: 'sandwich-bombay-chutney',
    name: 'Bombay Chutney Sandwich',
    category: 'sandwiches',
    diet: 'veg',
    image: '/assets/food/bombay-chutney-sandwich.jpg',
    imageAlt: 'Layered Bombay Chutney Sandwich with mint chutney',
    note: 'Confirm price in-store',
  },
  {
    id: 'sandwich-chicken',
    name: 'Chicken Sandwich',
    category: 'sandwiches',
    diet: 'non-veg',
    image: '/assets/food/chicken-sandwich.jpg',
    imageAlt: 'Toasted Chicken Sandwich stacked with greens',
    note: 'Confirm price in-store',
  },
  {
    id: 'snack-paneer-puff',
    name: 'Paneer Puff',
    category: 'sandwiches',
    diet: 'veg',
    image: '/assets/food/paneer-puff.jpg',
    imageAlt: 'Flaky golden Paneer Puff served on ceramic plate',
    note: 'Confirm price in-store',
  },
  {
    id: 'snack-roll-manchurian',
    name: 'Roll Manchurian',
    category: 'sandwiches',
    image: '/assets/food/roll-manchurian.jpg',
    imageAlt: 'Savoury Roll Manchurian bakery bites',
    note: 'Confirm price in-store',
  },

  // Cakes & Pastries
  {
    id: 'cake-special',
    name: 'Special Celebration Cake',
    category: 'cakes',
    image: '/assets/food/special-cake.jpg',
    imageAlt: 'Special tiered celebration cake with berries and chocolate curls',
    note: '500g / 1kg · Price on enquiry',
  },
  {
    id: 'cake-rasmalai',
    name: 'Rasmalai Cake Slice',
    category: 'cakes',
    image: '/assets/food/rasmalai-cake-slice.jpg',
    imageAlt: 'Rasmalai cake slice garnished with pistachio and rose petals',
    note: 'Chilled counter · Price on enquiry',
  },
  {
    id: 'cake-chocolate',
    name: 'Chocolate Cake',
    category: 'cakes',
    image: '/assets/food/chocolate-cake.jpg',
    imageAlt: 'Rich glossy chocolate truffle celebration cake',
    note: '500g / 1kg · Price on enquiry',
  },
  {
    id: 'cake-cheese',
    name: 'Baked Cheese Cake',
    category: 'cakes',
    image: '/assets/food/cheese-cake.jpg',
    imageAlt: 'Creamy baked cheesecake slice on ceramic plate',
    note: 'Slice · Price on enquiry',
  },
  {
    id: 'pastry-butterscotch',
    name: 'Butterscotch Pastry Cake',
    category: 'cakes',
    image: '/assets/food/butterscotch-pastry-cake.jpg',
    imageAlt: 'Butterscotch cream pastry cake',
    note: '500g / 1kg · Price on enquiry',
  },
  {
    id: 'pastry-chocolate',
    name: 'Chocolate Pastry',
    category: 'cakes',
    image: '/assets/food/chocolate-pastry.jpg',
    imageAlt: 'Layered chocolate pastry slice',
    note: 'Single slice · Price on enquiry',
  },
];
