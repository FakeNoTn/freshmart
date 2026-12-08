import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { products, Product } from '../../data/products';
import { categories } from '../../data/categories';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<string>('default');

  const selectedCategory = searchParams.get('category') || 'All';

  // Synchronize category change or parameter changes
  const setCategory = (catId: string) => {
    if (catId === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  // Filtered and Sorted catalog
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 select-none animate-fade-in">
      
      {/* Title */}
      <div className="text-left mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-sans">Product Catalog</h1>
        <p className="text-sm text-slate-500 mt-1">Browse everyday items at honest neighbor prices</p>
      </div>

      {/* Filters & Search Header */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-6 mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Search */}
        <div className="relative">
          <Input
            placeholder="Search items (e.g. Apples, Milk, Sourdough...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
          <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
        </div>

        {/* Categories trigger spacer or simple text indicators */}
        <div className="flex items-center space-x-2 border border-slate-300 rounded-lg px-3 bg-white text-sm text-slate-600">
          <SlidersHorizontal className="h-4 w-4 text-slate-400 shrink-0" />
          <span className="font-semibold text-xs text-slate-400 uppercase tracking-wider">Category:</span>
          <span className="font-bold text-slate-800">{selectedCategory}</span>
        </div>

        {/* Sorting dropdown */}
        <div className="flex items-center space-x-2 border border-slate-300 rounded-lg px-3 bg-white text-sm text-slate-600">
          <ArrowUpDown className="h-4 w-4 text-slate-400 shrink-0" />
          <span className="font-semibold text-xs text-slate-400 uppercase tracking-wider">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-transparent border-none focus:ring-0 text-slate-800 font-medium py-1.5 focus:outline-none"
          >
            <option value="default">Default Catalog</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-4 text-left">
          <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider border-b pb-2">Categories</h3>
          <div className="flex flex-wrap lg:flex-col gap-2">
            <button
              onClick={() => setCategory('All')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold text-left transition-all ${
                selectedCategory === 'All'
                  ? 'bg-customer-primary text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold text-left transition-all flex items-center space-x-2 ${
                  selectedCategory === cat.id
                    ? 'bg-customer-primary text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 border border-dashed border-slate-350 rounded-2xl">
              <p className="text-slate-500 text-base font-semibold">No groceries match your search filters.</p>
              <button 
                onClick={() => { setSearchQuery(''); setCategory('All'); }}
                className="text-xs font-bold text-customer-primary mt-2 hover:underline"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg hover:border-slate-350 flex flex-col h-full">
                  <div className="relative h-44 overflow-hidden bg-slate-100 shrink-0">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-customer-primary text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-4 text-left flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm mb-0.5">{product.name}</h3>
                      <p className="text-[11px] text-slate-400 mb-4">{product.unit}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-extrabold text-slate-900 text-base">${product.price.toFixed(2)}</span>
                      <span className="text-[10px] font-bold text-customer-primary bg-green-50 px-2 py-0.5 rounded-full">
                        Available
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
export default ProductsPage;
