import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

export interface ForecastChartProps {
  forecastedSales: number[];
  lowerConfidence: number[];
  upperConfidence: number[];
}

export const ForecastChart = ({
  forecastedSales,
  lowerConfidence,
  upperConfidence,
}: ForecastChartProps) => {
  // Format data for Recharts
  const data = forecastedSales.map((sales, index) => {
    return {
      day: `Day ${index + 1}`,
      Sales: Math.round(sales),
      Lower: Math.round(lowerConfidence[index] || (sales * 0.9)),
      Upper: Math.round(upperConfidence[index] || (sales * 1.1)),
    };
  });

  return (
    <div className="w-full h-80 bg-dashboard-surface border border-dashboard-border rounded-2xl p-5 select-none text-xs">
      <h4 className="font-extrabold text-dashboard-textPrimary text-sm mb-4 text-left">
        Sales Forecast Forecasted Trend
      </h4>
      <ResponsiveContainer width="100%" height="90%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis dataKey="day" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" tickFormatter={(val) => `$${val}`} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#E2E8F0',
              color: '#0F172A',
            }}
            formatter={(value) => [`$${value}`, '']}
          />
          <Legend wrapperStyle={{ paddingTop: 10 }} />
          {/* Confidence interval shaded area */}
          <Area
            name="Confidence Bounds"
            type="monotone"
            dataKey="Upper"
            stroke="none"
            fill="#10B981"
            fillOpacity={0.08}
          />
          <Area
            name="Forecasted Sales"
            type="monotone"
            dataKey="Sales"
            stroke="#10B981"
            strokeWidth={2}
            fill="url(#colorSales)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
export default ForecastChart;
