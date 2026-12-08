import React, { useState } from 'react';
import { useSalesForecast } from '../../hooks/useSalesForecast';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ForecastChart } from '../../components/dashboard/charts/ForecastChart';
import { CSVUpload } from '../../components/dashboard/CSVUpload';
import { TrendingUp, TrendingDown, Minus, RefreshCw, BarChart3, HelpCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const SalesForecastingPage = () => {
  const { data, loading, error, forecast } = useSalesForecast();

  const [historicalSales, setHistoricalSales] = useState(
    '12000, 15000, 11800, 13000, 14500, 13800, 15000, 14200, 15500, 16000'
  );
  const [forecastDays, setForecastDays] = useState(7);
  const [includeWeekends, setIncludeWeekends] = useState(true);
  const [seasonalityFactor, setSeasonalityFactor] = useState(1.0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Parse the CSV values to array of numbers
      const parsedSales = historicalSales
        .split(',')
        .map((s) => parseFloat(s.trim()))
        .filter((val) => !isNaN(val) && val > 0);

      if (parsedSales.length < 3) {
        toast.error('Please enter at least 3 valid positive sales figures.');
        return;
      }

      await forecast({
        historical_sales: parsedSales,
        forecast_days: forecastDays,
        include_weekends: includeWeekends,
        seasonality_factor: seasonalityFactor,
      });
      toast.success('Sales forecast computed successfully');
    } catch (err) {
      toast.error('Forecasting error. Is the backend running?');
    }
  };

  return (
    <div className="space-y-12 select-none animate-fade-in text-left max-w-[1600px] mx-auto w-full">
      {/* Title */}
      <div>
        <h2 className="text-xl md:text-2xl font-black text-dashboard-textPrimary font-sans">
          Sales Revenue Predictor
        </h2>
        <p className="text-sm text-dashboard-textSecondary mt-1">
          Predict your store's future sales revenue over the coming week.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Forms Column */}
        <div className="lg:col-span-1">
          <Card isDashboard>
            <CardHeader className="border-dashboard-border flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-dashboard-accent" />
              <span className="font-bold text-dashboard-textPrimary">Prediction Parameters</span>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Historical Sales input */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-dashboard-textSecondary">
                      Recent Daily Sales ($ USD) — <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded text-[9px] font-black tracking-wider uppercase">Today's Data at the end!</span>
                    </label>
                    <div className="group relative cursor-pointer" title="Enter comma-separated values of daily sales">
                      <HelpCircle className="h-3.5 w-3.5 text-dashboard-textMuted" />
                    </div>
                  </div>
                  
                  {/* Presets */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <button
                      type="button"
                      onClick={() => setHistoricalSales('12000, 13500, 11800, 14200, 15000, 13800, 12500')}
                      className="text-[10px] bg-dashboard-surfaceHover hover:bg-dashboard-border text-dashboard-textSecondary px-2 py-1 rounded border border-dashboard-border font-semibold transition-all cursor-pointer active:scale-95"
                    >
                      Normal Week
                    </button>
                    <button
                      type="button"
                      onClick={() => setHistoricalSales('25000, 28000, 24000, 31000, 35000, 32000, 29000')}
                      className="text-[10px] bg-dashboard-surfaceHover hover:bg-dashboard-border text-dashboard-textSecondary px-2 py-1 rounded border border-dashboard-border font-semibold transition-all cursor-pointer active:scale-95"
                    >
                      Busy Week
                    </button>
                    <button
                      type="button"
                      onClick={() => setHistoricalSales('8000, 9500, 7800, 9000, 10500, 9800, 8500')}
                      className="text-[10px] bg-dashboard-surfaceHover hover:bg-dashboard-border text-dashboard-textSecondary px-2 py-1 rounded border border-dashboard-border font-semibold transition-all cursor-pointer active:scale-95"
                    >
                      Slow Week
                    </button>
                  </div>

                  {/* CSV Upload Dropzone */}
                  <div className="mb-3">
                    <CSVUpload 
                      onDataParsed={(numbers) => setHistoricalSales(numbers.join(', '))} 
                      label="Upload Sales CSV File"
                    />
                  </div>

                  <textarea
                    rows={4}
                    value={historicalSales}
                    onChange={(e) => setHistoricalSales(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border bg-dashboard-background border-dashboard-border text-dashboard-textPrimary text-xs focus:outline-none focus:border-dashboard-accent focus:ring-2 focus:ring-dashboard-accent/20 font-mono"
                    placeholder="Enter sales e.g. 10000, 12000, 11000"
                    required
                  />
                  <span className="text-[10px] text-dashboard-textMuted mt-1 block leading-relaxed">
                    Type daily sales separated by commas. Make sure to put <strong className="text-dashboard-textPrimary underline">today's sales figure at the very end</strong> of the list. Or click the <strong className="text-dashboard-accent">presets</strong> above to prefill!
                  </span>
                </div>

                {/* Forecast Days */}
                <div>
                  <Input
                    isDashboard
                    label="Forecast Period (Days)"
                    type="number"
                    min={1}
                    max={30}
                    value={forecastDays}
                    onChange={(e) => setForecastDays(Number(e.target.value))}
                    required
                  />
                  <span className="text-[10px] text-dashboard-textMuted mt-1 block">
                    Choose how many days into the future you want to predict (e.g. <strong className="text-dashboard-textSecondary">7 days</strong>).
                  </span>
                </div>

                {/* Seasonality Factor Slider */}
                <div>
                  <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-dashboard-textSecondary mb-2">
                    <span>Seasonality Factor</span>
                    <span className="text-dashboard-accent font-mono">{seasonalityFactor.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    value={seasonalityFactor}
                    onChange={(e) => setSeasonalityFactor(parseFloat(e.target.value))}
                    className="w-full h-1 bg-dashboard-border rounded-lg appearance-none cursor-pointer accent-dashboard-accent"
                  />
                  <div className="flex justify-between text-[10px] text-dashboard-textMuted mt-1">
                    <span>Low Demand (0.5)</span>
                    <span>High Seasonal (2.0)</span>
                  </div>
                </div>

                {/* Include weekends */}
                <label className="flex items-center space-x-3 cursor-pointer py-2">
                  <input
                    type="checkbox"
                    checked={includeWeekends}
                    onChange={(e) => setIncludeWeekends(e.target.checked)}
                    className="rounded border-dashboard-border bg-dashboard-background text-dashboard-accent focus:ring-0"
                  />
                  <span className="text-xs font-bold uppercase tracking-wider text-dashboard-textSecondary">
                    Include Weekends
                  </span>
                </label>

                {/* Submit button */}
                <Button
                  type="submit"
                  loading={loading}
                  className="w-full bg-dashboard-accent hover:bg-emerald-600 text-slate-950 font-bold focus:ring-dashboard-accent"
                >
                  Generate Forecast
                </Button>

              </form>
            </CardContent>
          </Card>
        </div>

        {/* Results / Charts Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Diagnostic status metrics if loaded */}
          {data && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Total Forecasted revenue */}
              <div className="bg-dashboard-surface border border-dashboard-border p-4 rounded-xl text-left">
                <span className="text-[10px] text-dashboard-textMuted uppercase font-bold tracking-wider">Total Predicted Sales</span>
                <span className="block text-xl font-black text-dashboard-textPrimary mt-1">
                  ${Math.round(data.total_forecast).toLocaleString()}
                </span>
              </div>

              {/* Avg Daily sales */}
              <div className="bg-dashboard-surface border border-dashboard-border p-4 rounded-xl text-left">
                <span className="text-[10px] text-dashboard-textMuted uppercase font-bold tracking-wider">Average Predicted Daily Sales</span>
                <span className="block text-xl font-black text-dashboard-textPrimary mt-1">
                  ${Math.round(data.average_daily).toLocaleString()}
                </span>
              </div>

              {/* Forecasted trend direction */}
              <div className="bg-dashboard-surface border border-dashboard-border p-4 rounded-xl text-left flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-dashboard-textMuted uppercase font-bold tracking-wider block">Sales Trend Direction</span>
                  <span className="text-sm font-bold text-dashboard-textPrimary mt-1 inline-block">
                    {data.trend}
                  </span>
                </div>
                <div>
                  {data.trend === 'Increasing' && <TrendingUp className="h-6 w-6 text-dashboard-success" />}
                  {data.trend === 'Decreasing' && <TrendingDown className="h-6 w-6 text-dashboard-danger" />}
                  {data.trend === 'Stable' && <Minus className="h-6 w-6 text-dashboard-warning" />}
                </div>
              </div>

            </div>
          )}

          {/* Forecast Chart */}
          {data ? (
            <ForecastChart
              forecastedSales={data.forecasted_sales}
              lowerConfidence={data.confidence_interval?.lower || []}
              upperConfidence={data.confidence_interval?.upper || []}
            />
          ) : (
            <div className="bg-dashboard-surface border border-dashboard-border rounded-2xl p-16 text-center flex flex-col items-center justify-center space-y-3 h-80">
              <RefreshCw className="h-10 w-10 text-dashboard-accent/30 animate-spin" />
              <h4 className="font-bold text-dashboard-textPrimary">No active forecasting loaded</h4>
              <p className="text-xs text-dashboard-textSecondary max-w-xs leading-relaxed">
                Provide parameters and submit to run forecasting algorithms.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
export default SalesForecastingPage;
