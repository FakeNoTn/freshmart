import { promotions } from '../../data/promotions';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Gift, Zap, Calendar, Sparkles } from 'lucide-react';

export const PromotionsPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 select-none animate-fade-in text-left">
      
      {/* Page Title */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-sans">Active Promotions</h1>
        <p className="text-sm text-slate-500 mt-1">Get the best value for your family grocery shopping</p>
      </div>

      {/* Featured promotions grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {promotions.map((promo) => (
          <Card key={promo.id} className="overflow-hidden hover:shadow-lg hover:border-slate-350 flex flex-col justify-between">
            <div>
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img 
                  src={promo.image} 
                  alt={promo.title} 
                  className="w-full h-full object-cover"
                />
                <Badge variant="warning" className="absolute top-3 left-3 bg-amber-500 text-white font-bold border-none text-[10px] uppercase tracking-wider py-1">
                  {promo.discount}
                </Badge>
                <Badge variant="default" className="absolute top-3 right-3 bg-slate-900 text-white font-bold border-none text-[10px]">
                  {promo.badge}
                </Badge>
              </div>
              
              <div className="p-6">
                <div className="flex items-center space-x-2 text-customer-primary text-xs font-bold uppercase tracking-wider mb-2">
                  {promo.category === 'Seasonal' && <Calendar className="h-4 w-4" />}
                  {promo.category === 'Weekly' && <Zap className="h-4 w-4" />}
                  {promo.category === 'Combo' && <Gift className="h-4 w-4" />}
                  <span>{promo.category} Offer</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-lg mb-2">{promo.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{promo.description}</p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2">
              <div className="text-xs text-slate-400 font-bold uppercase bg-slate-50 border p-3.5 rounded-xl border-dashed border-slate-300 text-center">
                Ask in-store to claim deal
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Seasonal & Holiday combos info block */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-100 p-8 flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3 w-3" />
            <span>Upcoming Specials</span>
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 font-sans">
            Thanksgiving & Holiday Harvest Hampers
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We are preparing special custom holiday hampers including organic apple cider, artisanal cheeses, cranberry relish, organic baking flour, and sweet treats. Pre-orders start next week!
          </p>
        </div>
        <div className="mt-6 md:mt-0 shrink-0 text-center">
          <span className="block text-2xl font-black text-customer-primary">Austin, Texas</span>
          <span className="text-xs text-slate-500 font-medium">Serving the community daily</span>
        </div>
      </Card>

    </div>
  );
};
export default PromotionsPage;
