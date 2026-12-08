import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  DollarSign, 
  ShieldAlert, 
  Activity, 
  Sparkles, 
  ArrowRight,
  Database,
  Lightbulb
} from 'lucide-react';
import MetricCard from '../../components/dashboard/MetricCard';
import RecommendationCard from '../../components/dashboard/RecommendationCard';
import { useBackendHealth } from '../../hooks/useBackendHealth';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

export const OverviewPage = () => {
  const { isOnline } = useBackendHealth();
  const [demandData, setDemandData] = useState<any>(null);
  const [forecastData, setForecastData] = useState<any>(null);
  const [insightsData, setInsightsData] = useState<any>(null);

  useEffect(() => {
    // Get latest prediction logs from sessionStorage if available
    let demandLogs = JSON.parse(sessionStorage.getItem('fm_demand_history') || '[]');
    let forecastLogs = JSON.parse(sessionStorage.getItem('fm_forecast_history') || '[]');
    let insightsLogs = JSON.parse(sessionStorage.getItem('fm_insights_history') || '[]');

    // Clear out old, unrealistic large values from previous sessions (e.g. 12lakh or 184k daily sales)
    const originalForecastLength = forecastLogs.length;
    const originalInsightsLength = insightsLogs.length;

    forecastLogs = forecastLogs.filter((log: any) => {
      const val = log.response?.total_forecast || 0;
      return val < 300000;
    });

    insightsLogs = insightsLogs.filter((log: any) => {
      const val = log.response?.forecasted_sales || 0;
      return val < 300000;
    });

    if (forecastLogs.length !== originalForecastLength) {
      sessionStorage.setItem('fm_forecast_history', JSON.stringify(forecastLogs));
    }
    if (insightsLogs.length !== originalInsightsLength) {
      sessionStorage.setItem('fm_insights_history', JSON.stringify(insightsLogs));
    }

    if (demandLogs.length > 0) {
      setDemandData(demandLogs[demandLogs.length - 1].response);
    }
    if (forecastLogs.length > 0) {
      setForecastData(forecastLogs[forecastLogs.length - 1].response);
    }
    if (insightsLogs.length > 0) {
      setInsightsData(insightsLogs[insightsLogs.length - 1].response);
    }
  }, []);

  // Set default fallbacks if user has not loaded ML queries yet
  const demandClass = demandData?.demand_class || insightsData?.demand_level || 'Medium';
  const forecastedSales = forecastData?.total_forecast || insightsData?.forecasted_sales || 94500;
  const riskLevel = insightsData?.risk_level || 'Low';
  const healthScore = insightsData?.business_health_score || 85;

  // Mini Chart data for Sales / Demand frequency
  const miniChartData = [
    { name: 'Fruits', demand: 75, sales: 12000 },
    { name: 'Vegetables', demand: 90, sales: 15000 },
    { name: 'Dairy', demand: 85, sales: 25000 },
    { name: 'Dry Goods', demand: 60, sales: 20000 },
    { name: 'Beverages', demand: 45, sales: 8000 },
  ];

  return (
    <div className="space-y-12 select-none animate-fade-in text-left max-w-[1600px] mx-auto w-full">
      
      {/* Welcome & Live Banner */}
      <div className="bg-gradient-to-br from-white via-slate-50 to-emerald-50/10 border border-dashboard-border/60 shadow-[0_8px_30px_rgb(0,0,0,0.015)] backdrop-blur-md rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center space-x-1.5 text-dashboard-accent text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Smart Assistant Active</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-dashboard-textPrimary font-sans">
            Welcome back, Store Owner!
          </h2>
          <p className="text-sm text-dashboard-textSecondary leading-relaxed">
            Check customer interest, predict weekly sales, and get smart inventory recommendations for FreshMart Austin.
          </p>
        </div>

        <div className="shrink-0 flex items-center space-x-3 bg-dashboard-surface/80 backdrop-blur-md border border-dashboard-border/60 p-4 rounded-xl shadow-sm">
          <Database className="h-5 w-5 text-dashboard-accent shrink-0" />
          <div className="text-left text-xs">
            <span className="block font-semibold text-dashboard-textPrimary">Smart Brain Status</span>
            <span className="text-dashboard-textMuted font-mono">
              {isOnline ? 'Active (Connected)' : 'Standby (Backup Mode)'}
            </span>
          </div>
        </div>
      </div>

      {/* Owner Quick Guide */}
      <div className="bg-gradient-to-br from-emerald-50/70 to-teal-50/30 border border-emerald-100/40 backdrop-blur-md rounded-2xl p-5 text-left space-y-3 shadow-sm">
        <h3 className="font-extrabold text-slate-800 text-sm flex items-center space-x-2">
          <Sparkles className="h-4 w-4 text-customer-primary animate-pulse" />
          <span>Quick Guide: How to use your Smart Assistant</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-650 leading-relaxed">
          <div className="space-y-1">
            <span className="font-bold text-slate-850 block">1. Plan Daily Staffing</span>
            <p>Go to <strong>Customer Traffic Predictor</strong>. Enter the day, weather, and traffic to see if your physical store will be busy today.</p>
          </div>
          <div className="space-y-1">
            <span className="font-bold text-slate-850 block">2. Predict Weekly Sales</span>
            <p>Go to <strong>Sales Revenue Predictor</strong>. Load presets or type your sales to see expected revenue and trend directions for the coming week.</p>
          </div>
          <div className="space-y-1">
            <span className="font-bold text-slate-850 block">3. Run Health Diagnostics</span>
            <p>Go to <strong>Store Performance Diagnostics</strong>. Input recent daily sales list to get operational advice and stock alerts.</p>
          </div>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <MetricCard
          title="Expected Customer Traffic"
          value={demandClass}
          subtitle="Prediction for today"
          icon={TrendingUp}
          variant={demandClass === 'High' ? 'success' : (demandClass === 'Low' ? 'danger' : 'warning')}
          trend="stable"
        />
        <MetricCard
          title="Predicted Sales"
          value={`$${forecastedSales.toLocaleString()}`}
          subtitle="Total expected revenue"
          icon={DollarSign}
          variant="success"
          trend="up"
          trendText="+12% Avg"
        />
        <MetricCard
          title="Stock Alerts"
          value={riskLevel}
          subtitle="Overstock or out-of-stock risk"
          icon={ShieldAlert}
          variant={riskLevel === 'High' ? 'danger' : 'default'}
          trend="stable"
        />
        <MetricCard
          title="Store Health Rating"
          value={`${healthScore}/100`}
          subtitle="General store efficiency"
          icon={Activity}
          variant={healthScore >= 80 ? 'success' : 'warning'}
          trend="up"
          trendText="Healthy"
        />
      </div>

      {/* Middle Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Recent Recommendations Panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-dashboard-textPrimary text-base tracking-tight font-sans">
              Store Action Advice
            </h3>
            <Link to="/dashboard/recommendations" className="text-xs font-bold text-dashboard-accent hover:underline flex items-center space-x-1">
              <span>View details</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RecommendationCard
              type="inventory"
              action={insightsData?.inventory_recommendation || 'Maintain steady stock based on delivery trends'}
              priority="High"
              details="Keep Basmati rice and flour stocked above 20% minimum safety limits."
            />
            <RecommendationCard
              type="staffing"
              action={insightsData?.staffing_recommendation || 'Maintain standard shift counts'}
              priority="Medium"
              details="Make sure you have enough staff for peak customer hours."
            />
          </div>
        </div>

        {/* Dashboard Status / Mini chart */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-dashboard-textPrimary text-base tracking-tight font-sans">
            Category Sales Share
          </h3>
          <div className="bg-dashboard-surface border border-dashboard-border rounded-2xl p-5 h-[230px] flex items-center justify-center text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={miniChartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', color: '#0F172A' }} />
                <Bar dataKey="sales" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
export default OverviewPage;
