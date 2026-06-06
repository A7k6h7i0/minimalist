export interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
  hoverImage?: string
  badge?: string
}

const img = (id: string, w = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const categories = [
  'All',
  'Furniture',
  'Lighting',
  'Accessories',
  'Bags',
  'Kitchen',
  'Home Decor',
]

export const products: Product[] = [
  {
    id: 1,
    name: 'Modern Shell Chair',
    price: 249,
    category: 'Furniture',
    image: img('photo-1555041469-a586c61ea9bc'),
    hoverImage: img('photo-1567016432779-094069958ea5'),
    badge: 'New',
  },
  {
    id: 2,
    name: 'Pendant Lamp',
    price: 89,
    category: 'Lighting',
    image: img('photo-1513506003901-1e6a229e2d15'),
    hoverImage: img('photo-1618221195710-dd6b41faaea6'),
  },
  {
    id: 3,
    name: 'Lighthouse Lantern',
    price: 69,
    category: 'Lighting',
    image: img('photo-1618221195710-dd6b41faaea6'),
    hoverImage: img('photo-1631049307264-da0ec9d70304'),
  },
  {
    id: 4,
    name: 'Wall Clock',
    price: 79,
    category: 'Home Decor',
    image: img('photo-1615529328331-f8917597711f'),
    hoverImage: img('photo-1631049307264-da0ec9d70304'),
  },
  {
    id: 5,
    name: 'Hans Backpack',
    price: 79,
    category: 'Bags',
    image: img('photo-1553062407-98eeb64c6a62'),
    hoverImage: img('photo-1548036328-c9fa89d128fa'),
  },
  {
    id: 6,
    name: 'Specs Sunglasses',
    price: 109,
    category: 'Accessories',
    image: img('photo-1511499767150-a48a237f0083'),
    hoverImage: img('photo-1556228720-195a672e8a03'),
  },
  {
    id: 7,
    name: 'Press Coffee Maker',
    price: 39,
    category: 'Kitchen',
    image: img('photo-1495474472287-4d71bcdd2085'),
    hoverImage: img('photo-1524758631624-e2822e304c36'),
  },
  {
    id: 8,
    name: 'Door Bumper',
    price: 29,
    category: 'Home Decor',
    image: img('photo-1586023492125-27b2c045efd7'),
    hoverImage: img('photo-1616486338812-3dadae4b4ace'),
  },
  {
    id: 9,
    name: 'Laptop Bag',
    price: 19,
    category: 'Bags',
    image: img('photo-1548036328-c9fa89d128fa'),
    hoverImage: img('photo-1553062407-98eeb64c6a62'),
  },
  {
    id: 10,
    name: 'Plain Glass Bottle',
    price: 12,
    category: 'Kitchen',
    image: img('photo-1602143407151-7111542de6e8'),
    hoverImage: img('photo-1524758631624-e2822e304c36'),
  },
  {
    id: 11,
    name: 'Ceramic Tealight Holder',
    price: 28,
    category: 'Home Decor',
    image: img('photo-1618221195710-dd6b41faaea6'),
    hoverImage: img('photo-1616486338812-3dadae4b4ace'),
  },
  {
    id: 12,
    name: 'Canvas Basket',
    price: 39,
    category: 'Home Decor',
    image: img('photo-1599643478518-a784e5dc4c8f'),
    hoverImage: img('photo-1586023492125-27b2c045efd7'),
  },
  {
    id: 13,
    name: 'Amber Body Lotion',
    price: 26,
    category: 'Accessories',
    image: img('photo-1556228720-195a672e8a03'),
    hoverImage: img('photo-1602143407151-7111542de6e8'),
  },
  {
    id: 14,
    name: 'Havana Sunglasses',
    price: 89,
    category: 'Accessories',
    image: img('photo-1511499767150-a48a237f0083'),
    hoverImage: img('photo-1602143407151-7111542de6e8'),
  },
  {
    id: 15,
    name: 'Henry Backpack',
    price: 79,
    category: 'Bags',
    image: img('photo-1553062407-98eeb64c6a62'),
    hoverImage: img('photo-1548036328-c9fa89d128fa'),
  },
  {
    id: 16,
    name: 'Striped Canvas Bag',
    price: 29,
    category: 'Bags',
    image: img('photo-1548036328-c9fa89d128fa'),
    hoverImage: img('photo-1553062407-98eeb64c6a62'),
  },
]

export const heroSlides = [
  {
    id: 1,
    title: 'Contemporary Pendant Lighting',
    subtitle: 'Ambient LED lightbulbs',
    image: img('photo-1513506003901-1e6a229e2d15', 1920),
    cta: 'Shop Lighting',
  },
  {
    id: 2,
    title: 'Minimalist Rotating Disc Wall Clock',
    subtitle: 'The new timeless clock collection',
    image: img('photo-1615529328331-f8917597711f', 1920),
    cta: 'Shop Decor',
  },
  {
    id: 3,
    title: 'Bright & Handwoven Handle Basket',
    subtitle: 'Discover our trendy everyday items',
    image: img('photo-1599643478518-a784e5dc4c8f', 1920),
    cta: 'Shop Now',
  },
]

export const announcements = [
  'We deliver worldwide, accept all cards, Apple Pay & more',
  'Free Shipping & Returns for all orders above $150',
  'Get 10% off your first purchase when signing up',
]
