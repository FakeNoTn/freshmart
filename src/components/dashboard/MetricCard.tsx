import { LucideIcon } from 'lucide-react';
import { Card } from '../ui/Card';
import { cn } from '../../lib/cn';

export interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'stable';
  trendText?: string;
  icon?: LucideIcon;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export const MetricCard = ({
  title,
  value,
  subtitle,
  trend,
  trendText,
  icon: Icon,
  variant = 'default',
}: MetricCardProps) => {
  return (
    <Card isDashboard hoverEffect className="relative overflow-hidden p-6 flex flex-col justify-between select-none min-h-[140px]">
      
      {/* Upper Section */}
      <div className="flex items-start justify-between">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-dashboard-textSecondary">
            {title}
          </span>
          <h3 className="text-3xl font-extrabold text-dashboard-textPrimary mt-2 tracking-tight">
            {value}
          </h3>
        </div>
        
        {Icon && (
          <div className={cn(
            "p-3 rounded-xl border",
            {
              default: "bg-slate-50 border-slate-100 text-dashboard-accent",
              success: "bg-emerald-50 border-emerald-100/80 text-emerald-600",
              warning: "bg-amber-50 border-amber-100/80 text-amber-600",
              danger: "bg-red-50 border-red-100/80 text-red-600",
            }[variant]
          )}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      {/* Footer Info / Trend */}
      {(trend || subtitle || trendText) && (
        <div className="mt-4 flex items-center justify-between text-xs">
          {trend && (
            <span className={cn(
              "font-bold flex items-center space-x-0.5",
              trend === 'up' && "text-dashboard-success",
              trend === 'down' && "text-dashboard-danger",
              trend === 'stable' && "text-dashboard-textSecondary"
            )}>
              <span>{trend === 'up' && '↑'}</span>
              <span>{trend === 'down' && '↓'}</span>
              <span>{trend === 'stable' && '→'}</span>
              <span className="font-semibold">{trendText || trend.toUpperCase()}</span>
            </span>
          )}
          {subtitle && (
            <span className="text-dashboard-textMuted font-medium truncate ml-auto">
              {subtitle}
            </span>
          )}
        </div>
      )}

      {/* Decorative accent glow */}
      <div className={cn(
        "absolute -bottom-1 left-0 w-full h-1",
        {
          default: "bg-dashboard-accent/30",
          success: "bg-dashboard-success/50",
          warning: "bg-dashboard-warning/50",
          danger: "bg-dashboard-danger/50",
        }[variant]
      )} />
      
    </Card>
  );
};
export default MetricCard;
