import { cn } from '../../lib/cn';

export interface DemandIndicatorProps {
  level: 'Low' | 'Medium' | 'High';
  score?: number;      // 0.0 to 1.0 or actual values
  confidence?: number; // 0.0 to 1.0
  message?: string;
  className?: string;
}

export const DemandIndicator = ({
  level,
  score = 0.5,
  confidence = 0.8,
  message,
  className,
}: DemandIndicatorProps) => {
  const confidencePercent = Math.min(100, Math.max(0, confidence * 100));

  return (
    <div className={cn("space-y-6 text-left select-none", className)}>
      
      {/* Visual Indicator Ring/Block */}
      <div className="flex items-center justify-between bg-dashboard-background border border-dashboard-border p-5 rounded-2xl">
        <div className="space-y-1">
          <span className="text-xs text-dashboard-textMuted uppercase tracking-wider font-semibold">
            Expected Traffic Level
          </span>
          <div className="flex items-baseline space-x-2">
            <span className={cn(
              "text-3xl font-black font-sans tracking-tight",
              level === 'High' && "text-dashboard-success",
              level === 'Medium' && "text-dashboard-warning",
              level === 'Low' && "text-dashboard-danger"
            )}>
              {level.toUpperCase()}
            </span>
            <span className="text-xs text-dashboard-textSecondary font-mono">
              Score: {score.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Progress Ring or Colored block */}
        <div className={cn(
          "h-14 w-14 rounded-full border-4 flex items-center justify-center font-extrabold text-sm shadow-md animate-soft-pulse",
          level === 'High' && "bg-emerald-50 border-emerald-300 text-dashboard-success",
          level === 'Medium' && "bg-amber-50 border-amber-300 text-dashboard-warning",
          level === 'Low' && "bg-red-50 border-red-300 text-dashboard-danger"
        )}>
          {level[0]}
        </div>
      </div>

      {/* Confidence Bar */}
      <div className="space-y-2 bg-dashboard-surface border border-dashboard-border p-5 rounded-2xl">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-dashboard-textSecondary">Accuracy Confidence</span>
          <span className="text-dashboard-accent font-mono">{confidencePercent.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-dashboard-background rounded-full h-2 overflow-hidden border border-dashboard-border">
          <div 
            className="h-full bg-dashboard-accent rounded-full transition-all duration-1000 ease-out" 
            style={{ width: `${confidencePercent}%` }}
          />
        </div>
      </div>

      {/* Model explanation Message */}
      {message && (
        <div className="bg-dashboard-background border-l-4 border-dashboard-accent p-4 rounded-r-xl text-xs text-dashboard-textSecondary italic leading-relaxed">
          {message}
        </div>
      )}

    </div>
  );
};
export default DemandIndicator;
