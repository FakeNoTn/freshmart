export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const categories: Category[] = [
  { id: 'Fruits', name: 'Fruits', icon: '🍎', color: 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100' },
  { id: 'Vegetables', name: 'Vegetables', icon: '🥦', color: 'bg-green-50 text-green-600 border-green-100 hover:bg-green-100' },
  { id: 'Dairy', name: 'Dairy', icon: '🥛', color: 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100' },
  { id: 'Bakery', name: 'Bakery', icon: '🍞', color: 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100' },
  { id: 'Dry Goods', name: 'Dry Goods', icon: '🌾', color: 'bg-yellow-50 text-yellow-700 border-yellow-100 hover:bg-yellow-100' },
  { id: 'Beverages', name: 'Beverages', icon: '🥤', color: 'bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100' },
  { id: 'Snacks', name: 'Snacks', icon: '🍿', color: 'bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100' },
  { id: 'Household Items', name: 'Household Items', icon: '🏠', color: 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100' },
  { id: 'Personal Care', name: 'Personal Care', icon: '💙', color: 'bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100' },
];
