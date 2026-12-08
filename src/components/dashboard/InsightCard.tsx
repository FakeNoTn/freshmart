import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { cn } from '../../lib/cn';

export interface InsightCardProps {
  title: string;
  recommendation: string;
  icon: LucideIcon;
  variant?: 'emerald' | 'indigo' | 'amber';
}

export const InsightCard = ({
  title,
  recommendation,
  icon: Icon,
  variant = 'emerald',
}: InsightCardProps) => {
  return (
    <Card isDashboard hoverEffect className="relative overflow-hidden p-5 flex flex-col justify-between select-none">
      <div className="flex items-start space-x-4">
        {/* Icon container */}
        <div className={cn(
          "p-3 rounded-xl border shrink-0",
          variant === 'emerald' && "bg-emerald-950/20 border-emerald-900/40 text-dashboard-success",
          variant === 'indigo' && "bg-indigo-950/20 border-indigo-900/40 text-indigo-400",
          variant === 'amber' && "bg-amber-950/20 border-amber-900/40 text-dashboard-warning"
        )}>
          <Icon className="h-5 w-5" />
        </div>
        
        {/* Text */}
        <div className="space-y-1 text-left">
          <h4 className="font-extrabold text-sm text-dashboard-textPrimary tracking-tight">
            {title}
          </h4>
          <p className="text-xs text-dashboard-textSecondary leading-relaxed">
            {recommendation}
          </p>
        </div>
      </div>
      
      {/* Accent strip */}
      <div className={cn(
        "absolute top-0 left-0 h-full w-[3px]",
        variant === 'emerald' && "bg-dashboard-success",
        variant === 'indigo' && "bg-indigo-500",
        variant === 'amber' && "bg-dashboard-warning"
      )} />
    </Card>
  );
};
export default InsightCard;
