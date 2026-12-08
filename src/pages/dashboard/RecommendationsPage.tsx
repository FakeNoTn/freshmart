import React, { useState } from 'react';
import { useRecommendations } from '../../hooks/useRecommendations';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { RecommendationCard } from '../../components/dashboard/RecommendationCard';
import { Lightbulb, Sparkles, ClipboardCheck } from 'lucide-react';
import toast from 'react-hot-toast';

export const RecommendationsPage = () => {
  const { data, loading, error, fetchRecommendations } = useRecommendations();

  const [inventoryLevel, setInventoryLevel] = useState(65); // Percentage
  const [staffCount, setStaffCount] = useState(4);
  const [demandLevel, setDemandLevel] = useState('Medium');
  const [forecastedSales, setForecastedSales] = useState(94500);
  const [promotionsCount, setPromotionsCount] = useState(2);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetchRecommendations({
        current_inventory: inventoryLevel,
        current_staff: staffCount,
        demand_level: demandLevel,
        forecasted_sales: forecastedSales,
        active_promotions: promotionsCount,
      });
      toast.success('Recommendations calculated successfully');
    } catch (err) {
      toast.error('API Error: Could not compile recommendations.');
    }
  };

  return (
    <div className="space-y-12 select-none animate-fade-in text-left max-w-[1600px] mx-auto w-full">
      {/* Title */}
      <div>
        <h2 className="text-xl md:text-2xl font-black text-dashboard-textPrimary font-sans">
          Store Operational Advice
        </h2>
        <p className="text-sm text-dashboard-textSecondary mt-1">
          Calculate store staff, inventory restocking, and promotions advice based on store metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Parameters Form */}
        <div className="lg:col-span-1">
          <Card isDashboard>
            <CardHeader className="border-dashboard-border flex items-center space-x-2">
              <ClipboardCheck className="h-5 w-5 text-dashboard-accent" />
              <span className="font-bold text-dashboard-textPrimary">Store Conditions</span>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Inventory level slider */}
                <div>
                  <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-dashboard-textSecondary mb-2">
                    <span>Current Inventory</span>
                    <span className="text-dashboard-accent font-mono">{inventoryLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={inventoryLevel}
                    onChange={(e) => setInventoryLevel(Number(e.target.value))}
                    className="w-full h-1 bg-dashboard-border rounded-lg appearance-none cursor-pointer accent-dashboard-accent"
                  />
                </div>

                 {/* Staff count */}
                <Input
                  isDashboard
                  label="Active Store Staff"
                  type="number"
                  min={1}
                  max={25}
                  value={staffCount}
                  onChange={(e) => setStaffCount(Number(e.target.value))}
                  required
                />

                {/* Demand level */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-dashboard-textSecondary">
                    Expected Traffic Level
                  </label>
                  <select
                    value={demandLevel}
                    onChange={(e) => setDemandLevel(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border bg-dashboard-background border-dashboard-border text-dashboard-textPrimary text-sm focus:outline-none focus:border-dashboard-accent focus:ring-2 focus:ring-dashboard-accent/20"
                  >
                    <option value="Low">Low Demand</option>
                    <option value="Medium">Medium Traffic</option>
                    <option value="High">High Demand Period</option>
                  </select>
                </div>

                {/* Forecasted sales */}
                <Input
                  isDashboard
                  label="Predicted Sales ($ USD)"
                  type="number"
                  min={0}
                  value={forecastedSales}
                  onChange={(e) => setForecastedSales(Number(e.target.value))}
                  required
                />

                {/* Active promotions */}
                <Input
                  isDashboard
                  label="Active Promotions Count"
                  type="number"
                  min={0}
                  max={10}
                  value={promotionsCount}
                  onChange={(e) => setPromotionsCount(Number(e.target.value))}
                  required
                />

                 <Button
                  type="submit"
                  loading={loading}
                  className="w-full bg-dashboard-accent hover:bg-emerald-600 text-white font-bold focus:ring-dashboard-accent"
                >
                  Get Operational Advice
                </Button>

              </form>
            </CardContent>
          </Card>
        </div>

        {/* Results display cards */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="font-extrabold text-dashboard-textPrimary text-base tracking-tight font-sans">
            Smart Assistant Advice
          </h3>

          {data ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RecommendationCard
                type="inventory"
                action={data.inventory.action}
                priority={data.inventory.priority}
                details={data.inventory.details}
              />
              <RecommendationCard
                type="staffing"
                action={data.staffing.action}
                priority="Medium"
                details={`Recommended staff on duty: ${data.staffing.recommended_staff} members. Shift suggestion: ${data.staffing.shift_suggestion}`}
              />
              <RecommendationCard
                type="promotions"
                action={data.promotions.action}
                priority="Low"
                details={`Suggested type: ${data.promotions.suggested_type} · Recommended timing: ${data.promotions.timing}`}
              />
            </div>
          ) : (
            <div className="bg-dashboard-surface border border-dashboard-border rounded-2xl p-16 text-center flex flex-col items-center justify-center space-y-3 h-80">
              <Lightbulb className="h-10 w-10 text-dashboard-accent/30 animate-bounce" />
              <h4 className="font-bold text-dashboard-textPrimary">No advice loaded yet</h4>
              <p className="text-xs text-dashboard-textSecondary max-w-xs leading-relaxed">
                Enter your store conditions on the left to see action tips.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default RecommendationsPage;
