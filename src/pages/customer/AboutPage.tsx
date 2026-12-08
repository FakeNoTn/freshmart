import { ShieldCheck, Heart, Sparkles, UserCheck } from 'lucide-react';
import { Card } from '../../components/ui/Card';

export const AboutPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 select-none animate-fade-in text-left space-y-16">
      
      {/* 1. Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-sans">Our Story</h1>
        <p className="text-sm text-slate-500 mt-1">FreshMart: Serving Austin families with quality organic groceries</p>
      </div>

      {/* 2. Main Narrative & Image */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 font-sans">
            How FreshMart Started
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            FreshMart was founded to address a simple community need: providing reliable, farm-fresh, and high-quality daily groceries at honest prices right in the heart of our neighborhood. Operating as a physical retail storefront in Austin, Texas, we have grown to become the community's favorite neighborhood grocer.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            We focus on direct sourcing. Our fresh pasture-raised milk, yogurt, and butter come from sustainable local dairies, and our seasonal produce is restocked every single morning to ensure farm-to-table freshness.
          </p>
        </div>
        <div>
          <img 
            src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=75&fm=webp" 
            alt="Inside a neighborhood grocery store" 
            className="w-full h-64 md:h-80 object-cover rounded-3xl shadow-lg border border-slate-200"
          />
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-extrabold text-slate-900 font-sans">Our Core Values</h2>
          <p className="text-xs text-slate-500 mt-1">What defines the FreshMart shopping experience</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6 text-center space-y-3">
            <div className="mx-auto w-10 h-10 bg-green-50 text-customer-primary flex items-center justify-center rounded-xl">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Freshness Guarantee</h3>
            <p className="text-xs text-slate-500">Every single fruit, vegetable, and dairy product is hand-checked for ultimate quality daily.</p>
          </Card>

          <Card className="p-6 text-center space-y-3">
            <div className="mx-auto w-10 h-10 bg-green-50 text-customer-primary flex items-center justify-center rounded-xl">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Honesty in Pricing</h3>
            <p className="text-xs text-slate-500">We offer stable, transparent pricing based on fair market values. No deceptive discount tricks.</p>
          </Card>

          <Card className="p-6 text-center space-y-3">
            <div className="mx-auto w-10 h-10 bg-green-50 text-customer-primary flex items-center justify-center rounded-xl">
              <Heart className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Community First</h3>
            <p className="text-xs text-slate-500">We prioritize local growers, supporting Texas Hill Country regional farmers and family-owned brands.</p>
          </Card>

          <Card className="p-6 text-center space-y-3">
            <div className="mx-auto w-10 h-10 bg-green-50 text-customer-primary flex items-center justify-center rounded-xl">
              <UserCheck className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Trust & Reliability</h3>
            <p className="text-xs text-slate-500">Accurate weights, clean store environment, and a friendly welcome to every neighborhood family.</p>
          </Card>
        </div>
      </section>

    </div>
  );
};
export default AboutPage;
