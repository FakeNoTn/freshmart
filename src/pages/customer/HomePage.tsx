import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Truck, ShieldCheck, Heart, Sparkles, MapPin, Phone, Clock } from 'lucide-react';
import { cn } from '../../lib/cn';
import { products } from '../../data/products';
import { categories } from '../../data/categories';
import { promotions } from '../../data/promotions';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export const HomePage = () => {
  // Get 6 featured products
  const featuredList = products.filter(p => p.featured).slice(0, 6);
  // Get 4 fresh arrivals
  const arrivalsList = products.filter(p => p.arrival).slice(0, 4);

  return (
    <div className="space-y-16 pb-16 animate-fade-in select-none">
      
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-amber-50/50 py-16 md:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-customer-primary/10 text-customer-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-3 w-3" />
              <span>Austin's Premier Neighborhood Grocery</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] font-sans">
              Fresh. Local.<br/>
              Right in <span className="text-customer-primary">Your Neighborhood.</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-lg">
              Your premium neighborhood grocery store — offering farm-fresh produce, organic dairy, artisan bread, and pantry staples directly to our local Austin community at honest prices.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/products">
                <Button className="px-7 py-3 rounded-xl font-bold bg-customer-primary hover:bg-customer-primaryDark text-white hover:shadow-lg transition-all scale-102">
                  <span>Shop Now</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/promotions">
                <Button variant="outline" className="px-7 py-3 rounded-xl font-bold border-slate-300 hover:bg-slate-50 transition-all">
                  <span>View Promotions</span>
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="relative flex justify-center">
            {/* Background design glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-customer-primary/20 blur-[100px] rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=75&fm=webp" 
              alt="Fresh supermarket produce" 
              className="relative w-full max-w-md md:max-w-lg h-72 md:h-96 object-cover rounded-3xl shadow-2xl border-4 border-white transform rotate-1 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* 2. Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-sans">Shop by Category</h2>
            <p className="text-sm text-slate-500 mt-1">Browse our handpicked local sections</p>
          </div>
          <Link to="/products" className="text-sm font-bold text-customer-primary hover:text-customer-primaryDark flex items-center space-x-1">
            <span>All Categories</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.slice(0, 5).map((cat) => (
            <Link to={`/products?category=${cat.id}`} key={cat.id}>
              <div className={cn(
                "border rounded-2xl p-5 text-center flex flex-col items-center justify-center transition-all cursor-pointer",
                cat.color
              )}>
                <span className="text-4xl mb-3">{cat.icon}</span>
                <span className="font-bold text-sm text-slate-800">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-sans">Best Sellers</h2>
            <p className="text-sm text-slate-500 mt-1">Our most popular daily groceries</p>
          </div>
          <Link to="/products" className="text-sm font-bold text-customer-primary hover:text-customer-primaryDark flex items-center space-x-1">
            <span>View Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredList.map((product) => (
            <Card key={product.id} hoverEffect className="overflow-hidden">
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-customer-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {product.category}
                </span>
              </div>
              <div className="p-5 text-left">
                <h3 className="font-bold text-slate-800 text-base mb-1">{product.name}</h3>
                <p className="text-xs text-slate-500 mb-4">{product.unit}</p>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-950 text-lg">${product.price.toFixed(2)}</span>
                  <span className="text-xs text-customer-primary font-bold">In Stock</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. Current Promotions Banner */}
      <section className="bg-amber-50 border-y border-amber-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left md:flex md:items-center md:justify-between">
          <div className="mb-6 md:mb-0 max-w-xl">
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Promotional Combo Deals
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-3 font-sans">
              Save Big on Your Weekly Grocery Shopping!
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Discover bundles and specials designed to keep your family budget balanced. Organic Dairy, Fresh Bakery, Pantry Staples, and Produce.
            </p>
          </div>
          <Link to="/promotions" className="shrink-0">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-6 py-3 rounded-xl hover:shadow-lg">
              Explore Promo Deals
            </Button>
          </Link>
        </div>
      </section>

      {/* 5. Fresh Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-left">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-sans">Fresh Arrivals</h2>
          <p className="text-sm text-slate-500 mt-1">Recently added items to our inventory</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {arrivalsList.map((product) => (
            <Card key={product.id} hoverEffect className="overflow-hidden">
              <div className="relative h-36 overflow-hidden bg-slate-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 bg-amber-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  NEW
                </span>
              </div>
              <div className="p-3 text-left">
                <h4 className="font-bold text-slate-800 text-xs truncate mb-0.5">{product.name}</h4>
                <p className="text-[10px] text-slate-400 mb-2">{product.unit}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">${product.price.toFixed(2)}</span>
                  <span className="text-[10px] text-green-600 font-semibold">{product.category}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. Why Shop With FreshMart */}
      <section className="bg-slate-50 border-y border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-sans">Why Shop with FreshMart?</h2>
            <p className="text-sm text-slate-500 mt-2">Quality neighborhood service is our guarantee</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center space-y-3 p-4 bg-white rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
              <div className="mx-auto w-12 h-12 bg-green-50 text-customer-primary flex items-center justify-center rounded-xl">
                <Truck className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Fresh Daily Stock</h3>
              <p className="text-xs text-slate-500">Every morning we restock fresh vegetables, fruits, and organic dairy from verified local growers.</p>
            </div>

            <div className="text-center space-y-3 p-4 bg-white rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
              <div className="mx-auto w-12 h-12 bg-green-50 text-customer-primary flex items-center justify-center rounded-xl">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Honest Prices</h3>
              <p className="text-xs text-slate-500">Clear pricing on everyday products. No premium markups or hidden service charges.</p>
            </div>

            <div className="text-center space-y-3 p-4 bg-white rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
              <div className="mx-auto w-12 h-12 bg-green-50 text-customer-primary flex items-center justify-center rounded-xl">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Local & Trusted</h3>
              <p className="text-xs text-slate-500">A reliable neighborhood store rooted in Austin, Texas, serving local families with quality and trust.</p>
            </div>

            <div className="text-center space-y-3 p-4 bg-white rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
              <div className="mx-auto w-12 h-12 bg-green-50 text-customer-primary flex items-center justify-center rounded-xl">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Convenient Shopping</h3>
              <p className="text-xs text-slate-500">Visit our clean and friendly storefront in Austin, or browse our catalog online to see what's fresh in stock today.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Store Info Blocks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start space-x-4 p-6 bg-white border border-slate-200 rounded-2xl text-left">
            <MapPin className="h-6 w-6 text-customer-primary shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-slate-800 text-base mb-1">Store Location</h4>
              <p className="text-xs text-slate-500 mb-1">742 Evergreen Terrace, Austin, TX 78704</p>
              <p className="text-xs text-slate-500">Stop by for the freshest local deals</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-6 bg-white border border-slate-200 rounded-2xl text-left">
            <Phone className="h-6 w-6 text-customer-primary shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-slate-800 text-base mb-1">Contact Support</h4>
              <p className="text-xs text-slate-500 mb-1">Call Helpline: +1 (512) 555-0198</p>
              <p className="text-xs text-slate-500">Customer Support: +1 (512) 555-0142</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-6 bg-white border border-slate-200 rounded-2xl text-left">
            <Clock className="h-6 w-6 text-customer-primary shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-slate-800 text-base mb-1">Store Hours</h4>
              <p className="text-xs text-slate-500 mb-1">Mon–Sat: 8:00 AM – 9:00 PM CST</p>
              <p className="text-xs text-slate-500">Sunday: 9:00 AM – 7:00 PM CST</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
export default HomePage;
