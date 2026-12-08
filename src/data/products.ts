export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  featured?: boolean;
  arrival?: boolean;
}

export const products: Product[] = [
  // FRUITS
  { id: 1, name: 'Organic Bananas', category: 'Fruits', price: 1.49, unit: '1 bunch', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=250&q=75&fm=webp', featured: true },
  { id: 2, name: 'Honeycrisp Apples', category: 'Fruits', price: 3.99, unit: '1 lb', image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 3, name: 'Fresh Organic Mangoes', category: 'Fruits', price: 2.49, unit: 'each', image: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=250&q=75&fm=webp', featured: true },
  { id: 34, name: 'Gala Apples', category: 'Fruits', price: 2.99, unit: '1 lb', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=250&q=75&fm=webp', arrival: true },
  { id: 35, name: 'Organic Sweet Peaches', category: 'Fruits', price: 3.49, unit: '1 lb', image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=250&q=75&fm=webp' },

  // VEGETABLES
  { id: 4, name: 'Vine-Ripened Tomatoes', category: 'Vegetables', price: 2.49, unit: '1 lb', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=250&q=75&fm=webp', featured: true },
  { id: 5, name: 'Yellow Onions', category: 'Vegetables', price: 1.29, unit: '1 lb', image: 'https://images.unsplash.com/photo-1618512496248-a07fe8376604?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 6, name: 'Russet Potatoes', category: 'Vegetables', price: 3.99, unit: '5 lb bag', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 7, name: 'Organic Baby Spinach', category: 'Vegetables', price: 2.99, unit: '16 oz tub', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=250&q=75&fm=webp', arrival: true },
  { id: 8, name: 'Fresh Organic Cilantro', category: 'Vegetables', price: 0.99, unit: '1 bunch', image: 'https://images.unsplash.com/photo-1608797178974-15b35a61d121?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 36, name: 'Fresh Ginger Root', category: 'Vegetables', price: 2.29, unit: '8 oz', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 37, name: 'California Garlic', category: 'Vegetables', price: 1.99, unit: '3 count', image: 'https://images.unsplash.com/photo-1568584711271-6c929fb49b60?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 38, name: 'Fresh Jalapeño Peppers', category: 'Vegetables', price: 1.49, unit: '8 oz', image: 'https://images.unsplash.com/photo-1565924411316-1e9674dc8653?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 39, name: 'Meyer Lemons', category: 'Vegetables', price: 2.99, unit: '1 lb bag', image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=250&q=75&fm=webp' },

  // DAIRY
  { id: 9, name: 'Organic Whole Milk', category: 'Dairy', price: 4.49, unit: '1 gallon', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=250&q=75&fm=webp', featured: true },
  { id: 10, name: 'Grass-Fed Organic Ghee', category: 'Dairy', price: 11.99, unit: '16 oz jar', image: 'https://images.unsplash.com/photo-1622484211148-716598e04041?auto=format&fit=crop&w=250&q=75&fm=webp', featured: true },
  { id: 11, name: 'Pasture-Raised Brown Eggs', category: 'Dairy', price: 5.49, unit: '1 dozen', image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=250&q=75&fm=webp', featured: true },
  { id: 12, name: 'Organic Greek Yogurt', category: 'Dairy', price: 4.29, unit: '32 oz tub', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=250&q=75&fm=webp', arrival: true },
  { id: 13, name: 'Sweet Cream Salted Butter', category: 'Dairy', price: 4.79, unit: '16 oz (4 sticks)', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=250&q=75&fm=webp' },

  // BAKERY
  { id: 14, name: 'Artisan Sourdough Bread', category: 'Bakery', price: 4.99, unit: '1 loaf', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 15, name: 'Almond Biscotti', category: 'Bakery', price: 5.49, unit: '8 oz pack', image: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=250&q=75&fm=webp', arrival: true },

  // DRY GOODS
  { id: 16, name: 'Organic Jasmine Rice', category: 'Dry Goods', price: 6.49, unit: '2 lb bag', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=250&q=75&fm=webp', featured: true },
  { id: 17, name: 'King Arthur Whole Wheat Flour', category: 'Dry Goods', price: 5.29, unit: '5 lb bag', image: 'https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?auto=format&fit=crop&w=250&q=75&fm=webp', featured: true },
  { id: 18, name: 'Organic Chickpeas', category: 'Dry Goods', price: 2.49, unit: '1 lb bag', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 19, name: 'Organic Red Lentils', category: 'Dry Goods', price: 2.79, unit: '1 lb bag', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 20, name: 'Extra Virgin Olive Oil', category: 'Dry Goods', price: 12.99, unit: '750 ml', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 40, name: 'Organic Almond Flour', category: 'Dry Goods', price: 7.99, unit: '1 lb bag', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 41, name: 'Organic Pure Cane Sugar', category: 'Dry Goods', price: 4.49, unit: '4 lb bag', image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 42, name: 'Coarse Sea Salt', category: 'Dry Goods', price: 2.49, unit: '26 oz canister', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=250&q=75&fm=webp' },

  // BEVERAGES
  { id: 21, name: 'Classic Coca-Cola', category: 'Beverages', price: 2.19, unit: '20 fl oz bottle', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 22, name: 'Organic Earl Grey Tea', category: 'Beverages', price: 4.99, unit: '20 count box', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 23, name: 'Natural Spring Water', category: 'Beverages', price: 1.89, unit: '1 gallon', image: 'https://images.unsplash.com/photo-1608889175123-8ec330b86f84?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 24, name: 'Cold-Pressed Orange Juice', category: 'Beverages', price: 4.49, unit: '52 fl oz', image: 'https://images.unsplash.com/photo-1622502129461-e65776d8c640?auto=format&fit=crop&w=250&q=75&fm=webp', arrival: true },
  { id: 43, name: 'Pomegranate Berry Nectar', category: 'Beverages', price: 4.99, unit: '32 fl oz bottle', image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 44, name: 'Hibiscus Herbal Elixir', category: 'Beverages', price: 4.79, unit: '32 fl oz bottle', image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=250&q=75&fm=webp' },

  // SNACKS
  { id: 25, name: 'Kettle Cooked Sea Salt Chips', category: 'Snacks', price: 3.99, unit: '8.5 oz bag', image: 'https://images.unsplash.com/photo-1613919113640-25732ec5e61f?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 26, name: 'White Cheddar Popcorn', category: 'Snacks', price: 3.49, unit: '6 oz bag', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 27, name: 'Butter Shortbread Cookies', category: 'Snacks', price: 4.29, unit: '7 oz box', image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 45, name: 'Gourmet Roasted Trail Mix', category: 'Snacks', price: 5.99, unit: '12 oz bag', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 46, name: 'Organic Fruit Gummy Bites', category: 'Snacks', price: 2.99, unit: '5 oz pouch', image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&w=250&q=75&fm=webp' },

  // HOUSEHOLD
  { id: 28, name: 'Seventh Generation Detergent', category: 'Household Items', price: 12.99, unit: '66 fl oz', image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 29, name: 'Scotch-Brite Heavy Duty Sponges', category: 'Household Items', price: 3.99, unit: '3 pack', image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 30, name: 'Plant-Based Disinfectant Cleaner', category: 'Household Items', price: 4.49, unit: '32 fl oz', image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=250&q=75&fm=webp' },

  // PERSONAL CARE
  { id: 31, name: 'Head & Shoulders Daily Shampoo', category: 'Personal Care', price: 7.49, unit: '13.5 fl oz', image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 32, name: 'Dove Moisturizing Beauty Bar', category: 'Personal Care', price: 5.99, unit: '4 bars', image: 'https://images.unsplash.com/photo-1607006342465-72886f4a3311?auto=format&fit=crop&w=250&q=75&fm=webp' },
  { id: 33, name: 'Colgate Total Whitening Toothpaste', category: 'Personal Care', price: 3.99, unit: '4.8 oz tube', image: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=250&q=75&fm=webp' },
];
