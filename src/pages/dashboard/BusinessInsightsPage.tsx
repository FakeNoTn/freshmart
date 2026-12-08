import React, { useState } from 'react';
import { useBusinessInsights } from '../../hooks/useBusinessInsights';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { InsightCard } from '../../components/dashboard/InsightCard';
import MetricCard from '../../components/dashboard/MetricCard';
import { CSVUpload } from '../../components/dashboard/CSVUpload';
import { Brain, Sparkles, Clipboard, ShieldCheck, Heart, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export const BusinessInsightsPage = () => {
  const { data, loading, error, fetchInsights } = useBusinessInsights();

  const [salesData, setSalesData] = useState(
    '11500, 12200, 11900, 13100, 14200, 13500, 14800'
  );
  const [inventoryLevel, setInventoryLevel] = useState(70);
  const [staffCount, setStaffCount] = useState(5);
  const [promotionsActive, setPromotionsActive] = useState(true);
  const [dayOfWeek, setDayOfWeek] = useState(4); // Friday
  const [month, setMonth] = useState(6); // June

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const parsedSales = salesData
        .split(',')
        .map((s) => parseFloat(s.trim()))
        .filter((val) => !isNaN(val));

      if (parsedSales.length < 3) {
        toast.error('Please enter at least 3 historical sales figures.');
        return;
      }

      await fetchInsights({
        sales_data: parsedSales,
        inventory_level: inventoryLevel,
        staff_count: staffCount,
        promotions_active: promotionsActive,
        day_of_week: dayOfWeek,
        month,
      });
      toast.success('Business intelligence compiled successfully');
    } catch (err) {
      toast.error('Insights compile failed. Is the backend running?');
    }
  };

  return (
    <div className="space-y-12 select-none animate-fade-in text-left max-w-[1600px] mx-auto w-full">
      {/* Title */}
      <div>
        <h2 className="text-xl md:text-2xl font-black text-dashboard-textPrimary font-sans">
          Store Performance Diagnostics
        </h2>
        <p className="text-sm text-dashboard-textSecondary mt-1">
          Input details to review your store's sales health, risk levels, and get quick operational tips.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Input parameters card */}
        <div className="lg:col-span-1">
          <Card isDashboard>
            <CardHeader className="border-dashboard-border flex items-center space-x-2">
              <Brain className="h-5 w-5 text-dashboard-accent" />
              <span className="font-bold text-dashboard-textPrimary">Diagnostics Details</span>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Sales list */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-dashboard-textSecondary">
                    Recent Daily Sales List ($ USD) — <span className="text-dashboard-accent lowercase font-bold">Today's Data goes at the end!</span>
                  </label>
                  
                  {/* Presets */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSalesData('11500, 12200, 11900, 13100, 14200, 13500, 14800');
                        setInventoryLevel(70);
                        setStaffCount(5);
                        setDayOfWeek(4);
                        setMonth(6);
                        setPromotionsActive(true);
                      }}
                      className="text-[10px] bg-dashboard-surfaceHover hover:bg-dashboard-border text-dashboard-textSecondary px-2 py-1 rounded border border-dashboard-border font-semibold transition-all cursor-pointer active:scale-95"
                    >
                      Normal Scenario
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSalesData('16000, 18500, 17200, 19000, 20500, 19500, 21000');
                        setInventoryLevel(20);
                        setStaffCount(3);
                        setDayOfWeek(6);
                        setMonth(8);
                        setPromotionsActive(true);
                      }}
                      className="text-[10px] bg-dashboard-surfaceHover hover:bg-dashboard-border text-dashboard-textSecondary px-2 py-1 rounded border border-dashboard-border font-semibold transition-all cursor-pointer active:scale-95"
                    >
                      Low Stock Alert
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSalesData('5000, 4800, 5200, 4900, 5100, 4800, 5000');
                        setInventoryLevel(90);
                        setStaffCount(7);
                        setDayOfWeek(1);
                        setMonth(1);
                        setPromotionsActive(false);
                      }}
                      className="text-[10px] bg-dashboard-surfaceHover hover:bg-dashboard-border text-dashboard-textSecondary px-2 py-1 rounded border border-dashboard-border font-semibold transition-all cursor-pointer active:scale-95"
                    >
                      Slow Period
                    </button>
                  </div>

                  {/* CSV Upload Dropzone */}
                  <div className="mb-3">
                    <CSVUpload 
                      onDataParsed={(numbers) => setSalesData(numbers.join(', '))} 
                      label="Upload Sales CSV File"
                    />
                  </div>

                  <textarea
                    rows={3}
                    value={salesData}
                    onChange={(e) => setSalesData(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border bg-dashboard-background border-dashboard-border text-dashboard-textPrimary text-xs focus:outline-none focus:border-dashboard-accent focus:ring-2 focus:ring-dashboard-accent/20 font-mono"
                    placeholder="Enter sales e.g. 10000, 12000, 11000"
                    required
                  />
                  <span className="text-[10px] text-dashboard-textMuted mt-1 block">
                    Enter daily sales separated by commas. Put today's sales figure at the very end of the list. Or click presets above to prefill!
                  </span>
                </div>

                {/* Inventory Slider */}
                <div>
                  <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-dashboard-textSecondary mb-2">
                    <span>Inventory level</span>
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
                <div>
                  <Input
                    isDashboard
                    label="Active Store Staff"
                    type="number"
                    min={1}
                    value={staffCount}
                    onChange={(e) => setStaffCount(Number(e.target.value))}
                    required
                  />
                  <span className="text-[10px] text-dashboard-textMuted mt-1 block">
                    How many active store workers are on duty today?
                  </span>
                </div>

                {/* Day of week */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-dashboard-textSecondary">
                    Target Day
                  </label>
                  <select
                    value={dayOfWeek}
                    onChange={(e) => setDayOfWeek(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-lg border bg-dashboard-background border-dashboard-border text-dashboard-textPrimary text-sm focus:outline-none focus:border-dashboard-accent focus:ring-2 focus:ring-dashboard-accent/20"
                  >
                    <option value={0}>Monday</option>
                    <option value={1}>Tuesday</option>
                    <option value={2}>Wednesday</option>
                    <option value={3}>Thursday</option>
                    <option value={4}>Friday</option>
                    <option value={5}>Saturday</option>
                    <option value={6}>Sunday</option>
                  </select>
                </div>

                {/* Month */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-dashboard-textSecondary">
                    Target Month
                  </label>
                  <select
                    value={month}
                    onChange={(e) => setMonth(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-lg border bg-dashboard-background border-dashboard-border text-dashboard-textPrimary text-sm focus:outline-none focus:border-dashboard-accent focus:ring-2 focus:ring-dashboard-accent/20"
                  >
                    <option value={1}>January</option>
                    <option value={2}>February</option>
                    <option value={3}>March</option>
                    <option value={4}>April</option>
                    <option value={5}>May</option>
                    <option value={6}>June</option>
                    <option value={7}>July</option>
                    <option value={8}>August</option>
                    <option value={9}>September</option>
                    <option value={10}>October</option>
                    <option value={11}>November</option>
                    <option value={12}>December</option>
                  </select>
                </div>

                {/* Promotions toggle */}
                <div>
                  <label className="flex items-center space-x-3 cursor-pointer py-1">
                    <input
                      type="checkbox"
                      checked={promotionsActive}
                      onChange={(e) => setPromotionsActive(e.target.checked)}
                      className="rounded border-dashboard-border bg-dashboard-background text-dashboard-accent focus:ring-0"
                    />
                    <span className="text-xs font-bold uppercase tracking-wider text-dashboard-textSecondary">
                      Active Store Promotions
                    </span>
                  </label>
                  <span className="text-[10px] text-dashboard-textMuted block">
                    Check this if you are running discount deals or combo offers in-store today.
                  </span>
                </div>

                <Button
                  type="submit"
                  loading={loading}
                  className="w-full bg-dashboard-accent hover:bg-emerald-600 text-white font-bold focus:ring-dashboard-accent"
                >
                  Run Performance Diagnostics
                </Button>

              </form>
            </CardContent>
          </Card>
        </div>

        {/* Results intelligence column */}
        <div className="lg:col-span-2 space-y-6">
          {data ? (
            <div className="space-y-6">
              
              {/* Diagnostic KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-dashboard-surface border border-dashboard-border p-4 rounded-xl">
                  <span className="text-[10px] text-dashboard-textMuted uppercase font-bold tracking-wider block">Expected Traffic</span>
                  <span className="text-lg font-black text-dashboard-accent block mt-1">{data.demand_level}</span>
                </div>
                <div className="bg-dashboard-surface border border-dashboard-border p-4 rounded-xl">
                  <span className="text-[10px] text-dashboard-textMuted uppercase font-bold tracking-wider block">Predicted sales</span>
                  <span className="text-lg font-black text-dashboard-textPrimary block mt-1">${Math.round(data.forecasted_sales).toLocaleString()}</span>
                </div>
                <div className="bg-dashboard-surface border border-dashboard-border p-4 rounded-xl">
                  <span className="text-[10px] text-dashboard-textMuted uppercase font-bold tracking-wider block">Stock Alerts</span>
                  <span className="text-lg font-black text-dashboard-danger block mt-1">{data.risk_level}</span>
                </div>
                <div className="bg-dashboard-surface border border-dashboard-border p-4 rounded-xl">
                  <span className="text-[10px] text-dashboard-textMuted uppercase font-bold tracking-wider block">Efficiency Rating</span>
                  <span className="text-lg font-black text-dashboard-success block mt-1">{data.business_health_score}/100</span>
                </div>
              </div>

              {/* Core Business Action Card */}
              <Card isDashboard className="border-dashboard-accent/30 bg-dashboard-surface shadow-glow">
                <CardHeader className="border-dashboard-border flex items-center space-x-2 pb-3">
                  <Sparkles className="h-4.5 w-4.5 text-dashboard-accent" />
                  <span className="font-bold text-dashboard-textPrimary text-sm">Store Operational Advice</span>
                </CardHeader>
                <CardContent className="pt-4 text-left">
                  <p className="text-base font-bold text-dashboard-textPrimary leading-snug">
                    {data.business_action}
                  </p>
                  {data.insights_summary && (
                    <p className="text-xs text-dashboard-textSecondary mt-3 border-t border-dashboard-border pt-3 leading-relaxed">
                      {data.insights_summary}
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Three Detail cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InsightCard
                  title="Inventory stock"
                  recommendation={data.inventory_recommendation}
                  icon={Clipboard}
                  variant="emerald"
                />
                <InsightCard
                  title="Store Staffing"
                  recommendation={data.staffing_recommendation}
                  icon={ShieldCheck}
                  variant="indigo"
                />
                <InsightCard
                  title="Store Promotions"
                  recommendation={data.promotion_recommendation}
                  icon={Heart}
                  variant="amber"
                />
              </div>

            </div>
          ) : (
            <div className="bg-dashboard-surface border border-dashboard-border rounded-2xl p-16 text-center flex flex-col items-center justify-center space-y-3 h-80">
              <Brain className="h-10 w-10 text-dashboard-accent/20 animate-pulse" />
              <h4 className="font-bold text-dashboard-textPrimary">No diagnostics calculated yet</h4>
              <p className="text-xs text-dashboard-textSecondary max-w-xs leading-relaxed">
                Fill out the details and click compile to view store warnings and tips.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
export default BusinessInsightsPage;
