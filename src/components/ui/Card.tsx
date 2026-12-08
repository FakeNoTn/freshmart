import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  isDashboard?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverEffect = false, isDashboard = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl border transition-all duration-300",
          isDashboard 
            ? "bg-dashboard-surface/90 backdrop-blur-md border-dashboard-border/60 text-dashboard-textPrimary"
            : "bg-white border-slate-200 text-slate-900",
          hoverEffect && (
            isDashboard 
              ? "hover:border-dashboard-accent/50 hover:shadow-glow hover:-translate-y-1 cursor-pointer"
              : "hover:shadow-lg hover:border-slate-300 hover:-translate-y-1 cursor-pointer"
          ),
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';

export const CardHeader = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("p-6 pb-4 border-b border-inherit", className)} {...props}>
    {children}
  </div>
);

export const CardContent = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("p-6", className)} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("p-6 pt-4 border-t border-inherit", className)} {...props}>
    {children}
  </div>
);
export default Card;
