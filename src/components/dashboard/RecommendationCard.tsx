import { Package, Users, Megaphone } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';

export interface RecommendationCardProps {
  type: 'inventory' | 'staffing' | 'promotions';
  action: string;
  priority?: 'High' | 'Medium' | 'Low';
  details?: string;
}

export const RecommendationCard = ({
  type,
  action,
  priority = 'Medium',
  details,
}: RecommendationCardProps) => {
  const icons = {
    inventory: Package,
    staffing: Users,
    promotions: Megaphone,
  };
  const Icon = icons[type] || Package;

  return (
    <Card isDashboard hoverEffect className="flex flex-col justify-between">
      <CardHeader className="border-dashboard-border flex items-center justify-between pb-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-dashboard-border text-dashboard-accent">
            <Icon className="h-4 w-4" />
          </div>
          <span className="font-bold text-dashboard-textPrimary text-sm capitalize">
            {type} Intelligence
          </span>
        </div>
        <Badge variant={priority === 'High' ? 'danger' : (priority === 'Medium' ? 'warning' : 'success')} isDashboard>
          {priority} Priority
        </Badge>
      </CardHeader>
      
      <CardContent className="space-y-3 pt-4 text-left">
        <div>
          <span className="text-[10px] text-dashboard-textMuted uppercase tracking-wider font-semibold block mb-1">
            Recommended Action
          </span>
          <p className="text-sm font-bold text-dashboard-textPrimary leading-snug">
            {action}
          </p>
        </div>

        {details && (
          <div>
            <span className="text-[10px] text-dashboard-textMuted uppercase tracking-wider font-semibold block mb-1">
              Operational Guideline
            </span>
            <p className="text-xs text-dashboard-textSecondary leading-relaxed bg-dashboard-background border border-dashboard-border p-2.5 rounded-lg font-mono">
              {details}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
export default RecommendationCard;
