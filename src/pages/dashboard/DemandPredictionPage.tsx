import React, { useState, useEffect } from 'react';
import { useDemandPrediction } from '../../hooks/useDemandPrediction';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { DemandIndicator } from '../../components/dashboard/DemandIndicator';
import { Sparkles, Calendar, Thermometer, Users, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

export const DemandPredictionPage = () => {
  const { data, loading, error, predict } = useDemandPrediction();
  
  // State variables mapping directly to the POST payload
  const [dayOfWeek, setDayOfWeek] = useState(0); // 0 = Monday, 6 = Sunday
  const [month, setMonth] = useState(1);
  const [isHoliday, setIsHoliday] = useState(false);
  const [temperature, setTemperature] = useState(28);
  const [competitionNearby, setCompetitionNearby] = useState(false);
  const [promotionsActive, setPromotionsActive] = useState(false);
  const [footTraffic, setFootTraffic] = useState(500);
  const [avgTransactionValue, setAvgTransactionValue] = useState(450);

  // Automatically calculate isWeekend based on Day of Week
  const isWeekend = dayOfWeek === 5 || dayOfWeek === 6; // Saturday=5, Sunday=6

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await predict({
        day_of_week: dayOfWeek,
        month,
        is_holiday: isHoliday,
        is_weekend: isWeekend,
        temperature,
        competition_nearby: competitionNearby,
        promotions_active: promotionsActive,
        foot_traffic: footTraffic,
        avg_transaction_value: avgTransactionValue
      });
      toast.success('Demand prediction compiled successfully');
    } catch (err) {
      toast.error('API Error: Could not compute prediction.');
    }
  };

  return (
    <div className="space-y-12 select-none animate-fade-in text-left max-w-[1600px] mx-auto w-full">
      
      {/* Page header summary */}
      <div>
        <h2 className="text-xl md:text-2xl font-black text-dashboard-textPrimary font-sans">
          Customer Traffic Predictor
        </h2>
        <p className="text-sm text-dashboard-textSecondary mt-1">
          Enter details about the day to predict how busy the physical store will be.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Input Form Column */}
        <div className="lg:col-span-2">
          <Card isDashboard>
            <CardHeader className="border-dashboard-border flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-dashboard-accent" />
              <span className="font-bold text-dashboard-textPrimary">Day Details & Parameters</span>
            </CardHeader>
            
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Indicators grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Day of Week */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-dashboard-textSecondary">
                      Day of the Week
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
                    <span className="text-[10px] text-dashboard-textMuted mt-1 block">
                      Choose the target day of the week to analyze.
                    </span>
                  </div>

                  {/* Month */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-dashboard-textSecondary">
                      Month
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
                    <span className="text-[10px] text-dashboard-textMuted mt-1 block">
                      Helps identify seasonal shopping cycles.
                    </span>
                  </div>

                  {/* Temperature */}
                  <div>
                    <Input
                      isDashboard
                      label="Estimated Temperature (°C)"
                      type="number"
                      min={0}
                      max={55}
                      value={temperature}
                      onChange={(e) => setTemperature(Number(e.target.value))}
                      required
                    />
                    <span className="text-[10px] text-dashboard-textMuted mt-1 block">
                      Weather patterns affect whether customers visit physical stores.
                    </span>
                  </div>

                  {/* Foot traffic */}
                  <div>
                    <Input
                      isDashboard
                      label="Estimated Daily Customers / Foot Traffic"
                      type="number"
                      min={20}
                      max={3000}
                      value={footTraffic}
                      onChange={(e) => setFootTraffic(Number(e.target.value))}
                      required
                    />
                    <span className="text-[10px] text-dashboard-textMuted mt-1 block">
                      Estimated total customers passing through or visiting today.
                    </span>
                  </div>

                  {/* Transaction Value */}
                  <div>
                    <Input
                      isDashboard
                      label="Avg Transaction Value ($ USD)"
                      type="number"
                      min={5}
                      max={1000}
                      value={avgTransactionValue}
                      onChange={(e) => setAvgTransactionValue(Number(e.target.value))}
                      required
                    />
                    <span className="text-[10px] text-dashboard-textMuted mt-1 block">
                      Average customer bill spend (e.g. $45 USD).
                    </span>
                  </div>

                  {/* Auto Calculated Weekend status */}
                  <div className="flex flex-col justify-end">
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-dashboard-textSecondary">
                      Weekend Status (Computed)
                    </label>
                    <div className="w-full bg-dashboard-background border border-dashboard-border px-4 py-2.5 rounded-lg text-sm font-semibold text-dashboard-textSecondary select-none">
                      {isWeekend ? 'Weekend active' : 'Weekday workhours'}
                    </div>
                  </div>

                </div>

                {/* Toggles */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-dashboard-border">
                  {/* Is Holiday */}
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isHoliday}
                      onChange={(e) => setIsHoliday(e.target.checked)}
                      className="rounded border-dashboard-border bg-dashboard-background text-dashboard-accent focus:ring-0"
                    />
                    <span className="text-xs font-bold uppercase tracking-wider text-dashboard-textSecondary">Public Holiday</span>
                  </label>

                  {/* Competition nearby */}
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={competitionNearby}
                      onChange={(e) => setCompetitionNearby(e.target.checked)}
                      className="rounded border-dashboard-border bg-dashboard-background text-dashboard-accent focus:ring-0"
                    />
                    <span className="text-xs font-bold uppercase tracking-wider text-dashboard-textSecondary">Competitor Nearby</span>
                  </label>

                  {/* Promotions active */}
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promotionsActive}
                      onChange={(e) => setPromotionsActive(e.target.checked)}
                      className="rounded border-dashboard-border bg-dashboard-background text-dashboard-accent focus:ring-0"
                    />
                    <span className="text-xs font-bold uppercase tracking-wider text-dashboard-textSecondary">Promotions Active</span>
                  </label>
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    type="submit"
                    loading={loading}
                    className="bg-dashboard-accent hover:bg-emerald-600 text-white font-bold focus:ring-dashboard-accent"
                  >
                    Predict Store Demand
                  </Button>
                </div>

              </form>
            </CardContent>
          </Card>
        </div>

        {/* Results Visualizer Column */}
        <div className="space-y-6">
          <h3 className="font-extrabold text-dashboard-textPrimary text-base tracking-tight font-sans">
            Traffic Prediction Result
          </h3>
          
          {error && (
            <div className="bg-dashboard-surface border border-dashboard-danger p-5 rounded-2xl flex items-start space-x-3">
              <ShieldAlert className="h-5 w-5 text-dashboard-danger shrink-0 mt-0.5" />
              <div className="text-left text-xs text-dashboard-danger">
                <span className="block font-bold">Prediction Request Failed</span>
                <span className="leading-relaxed block mt-1">{error}</span>
              </div>
            </div>
          )}

          {data ? (
            <DemandIndicator
              level={data.demand_class}
              score={data.demand_score}
              confidence={data.confidence}
              message={data.message}
            />
          ) : (
            <div className="bg-dashboard-surface border border-dashboard-border rounded-2xl p-8 text-center flex flex-col items-center justify-center text-xs space-y-3">
              <Sparkles className="h-10 w-10 text-dashboard-accent/30 animate-pulse" />
              <h4 className="font-bold text-dashboard-textPrimary">No active prediction</h4>
              <p className="text-dashboard-textSecondary leading-relaxed max-w-xs">
                Fill out the details and click predict to run the smart assistant.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
export default DemandPredictionPage;
