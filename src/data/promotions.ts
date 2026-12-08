export interface Promotion {
  id: number;
  title: string;
  description: string;
  discount: string;
  category: 'Seasonal' | 'Weekly' | 'Combo' | 'Daily';
  badge: string;
  image?: string;
}

export const promotions: Promotion[] = [
  {
    id: 1,
    title: 'Autumn Harvest Special',
    description: 'Save $4.00 on Organic Apples + Fresh Cider bundle pack.',
    discount: '15% OFF',
    category: 'Seasonal',
    badge: 'Limited Time',
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 2,
    title: 'Daily Dairy Deal',
    description: 'Buy 2 gallons of fresh organic whole milk, get 1 free.',
    discount: 'Buy 2 Get 1',
    category: 'Weekly',
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 3,
    title: 'Bakery & Pantry Bundle',
    description: 'Artisan Sourdough Loaf + Organic Jasmine Rice combo pack.',
    discount: '$3.50 OFF',
    category: 'Combo',
    badge: 'Best Value',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop&q=60'
  },
];
