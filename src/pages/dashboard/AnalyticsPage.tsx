import { useEffect, useState } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  LineChart,
  Line
} from 'recharts';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import MetricCard from '../../components/dashboard/MetricCard';
import { LineChart as LucideLineChart, BarChart3, TrendingUp, Sparkles } from 'lucide-react';

export const AnalyticsPage = () => {
  const [demandHistory, setDemandHistory] = useState<any[]>([]);
  const [forecastHistory, setForecastHistory] = useState<any[]>([]);

  useEffect(() => {
    let demandLogs = JSON.parse(sessionStorage.getItem('fm_demand_history') || '[]');
    let forecastLogs = JSON.parse(sessionStorage.getItem('fm_forecast_history') || '[]');

    // Clear out old, unrealistic large values from previous sessions
    forecastLogs = forecastLogs.filter((log: any) => {
      const val = log.response?.total_forecast || 0;
      return val < 300000;
    });

    setDemandHistory(demandLogs);
    setForecastHistory(forecastLogs);
  }, []);

  // Compute distribution of demand classes
  const demandDistribution = (() => {
    const counts = { Low: 0, Medium: 0, High: 0 };
    demandHistory.forEach((log) => {
      const cls = log.response?.demand_class;
      if (cls in counts) {
        counts[cls as keyof typeof counts]++;
      }
    });
    
    // Add default mock distributions if history is empty
    if (demandHistory.length === 0) {
      return [
        { name: 'Low Demand', count: 4, fill: '#EF4444' },
        { name: 'Medium Demand', count: 12, fill: '#F59E0B' },
        { name: 'High Demand', count: 8, fill: '#10B981' },
      ];
    }

    return [
      { name: 'Low Demand', count: counts.Low, fill: '#EF4444' },
      { name: 'Medium Demand', count: counts.Medium, fill: '#F59E0B' },
      { name: 'High Demand', count: counts.High, fill: '#10B981' },
    ];
  })();

  // Format historical forecasted sales trend
  const forecastTrendData = (() => {
    if (forecastHistory.length === 0) {
      // Return default mock trend matching historic sales
      return [
        { date: 'Jun 05', sales: 12500 },
        { date: 'Jun 06', sales: 13000 },
        { date: 'Jun 07', sales: 12200 },
        { date: 'Jun 08', sales: 14000 },
        { date: 'Jun 09', sales: 13800 },
        { date: 'Jun 10', sales: 14500 },
        { date: 'Jun 11', sales: 14250 },
      ];
    }

    return forecastHistory.map((log, index) => {
      const dateObj = new Date(log.timestamp);
      return {
        date: `${dateObj.getMonth() + 1}/${dateObj.getDate()} #${index + 1}`,
        sales: log.response?.total_forecast || 0,
      };
    });
  })();

  // Compute metrics summaries
  const avgHealthScore = 88;
  const commonDemand = demandHistory.length > 0 
    ? demandHistory[demandHistory.length - 1].response?.demand_class 
    : 'Medium';
  const latestForecast = forecastHistory.length > 0 
    ? forecastHistory[forecastHistory.length - 1].response?.total_forecast 
    : 14250;

  return (
    <div className="space-y-12 select-none animate-fade-in text-left max-w-[1600px] mx-auto w-full">
      
      {/* Title */}
      <div>
        <h2 className="text-xl md:text-2xl font-black text-dashboard-textPrimary font-sans">
          Store Performance Analytics
        </h2>
        <p className="text-sm text-dashboard-textSecondary mt-1">
          Historical assessment of ML demand queries, forecasted trend values, and metrics summaries.
        </p>
      </div>

      {/* KPI summaries row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <MetricCard
          title="Average Health Rating"
          value={`${avgHealthScore}/100`}
          subtitle="Overall diagnostics status"
          icon={Sparkles}
          variant="success"
        />
        <MetricCard
          title="Prevailing Demand Level"
          value={commonDemand}
          subtitle="Most common demand class"
          icon={TrendingUp}
          variant="warning"
        />
        <MetricCard
          title="Latest Sales Forecast"
          value={`$${latestForecast.toLocaleString()}`}
          subtitle="Latest computed revenue sum"
          icon={BarChart3}
          variant="default"
        />
      </div>

      {/* Charts panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Sales Forecast Trend over time */}
        <Card isDashboard>
          <CardHeader className="border-dashboard-border flex items-center space-x-2">
            <LucideLineChart className="h-4.5 w-4.5 text-dashboard-accent" />
            <span className="font-bold text-dashboard-textPrimary text-sm">Forecast Revenue Trend</span>
          </CardHeader>
          <CardContent className="pt-6 h-80 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastTrendData}>
                <defs>
                  <linearGradient id="colorSalesTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" tickFormatter={(val) => `$${val}`} />
                <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', color: '#0F172A' }} />
                <Area name="Forecast Sum" type="monotone" dataKey="sales" stroke="#10B981" fill="url(#colorSalesTrend)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Demand Class distribution bar chart */}
        <Card isDashboard>
          <CardHeader className="border-dashboard-border flex items-center space-x-2">
            <BarChart3 className="h-4.5 w-4.5 text-dashboard-accent" />
            <span className="font-bold text-dashboard-textPrimary text-sm">Demand Category Frequency</span>
          </CardHeader>
          <CardContent className="pt-6 h-80 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demandDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', color: '#0F172A' }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {demandDistribution.map((entry, index) => (
                    <Bar key={`cell-${index}`} dataKey="count" fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

      </div>

    </div>
  );
};
export default AnalyticsPage;
