import { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  isDashboard?: boolean;
}

export const SectionHeading = ({
  className,
  title,
  subtitle,
  align = 'left',
  isDashboard = false,
  ...props
}: SectionHeadingProps) => {
  return (
    <div
      className={cn(
        "mb-8",
        align === 'center' ? "text-center" : "text-left",
        className
      )}
      {...props}
    >
      <div className={cn("inline-block", align === 'center' ? "mx-auto" : "")}>
        <h2
          className={cn(
            "text-2xl md:text-3xl font-extrabold tracking-tight font-sans",
            isDashboard ? "text-dashboard-textPrimary" : "text-slate-900"
          )}
        >
          {title}
        </h2>
        <div 
          className={cn(
            "h-1 rounded mt-2 w-12",
            isDashboard ? "bg-dashboard-accent" : "bg-customer-primary",
            align === 'center' ? "mx-auto" : ""
          )} 
        />
      </div>
      {subtitle && (
        <p
          className={cn(
            "text-sm mt-3 max-w-2xl",
            isDashboard ? "text-dashboard-textSecondary" : "text-slate-500",
            align === 'center' ? "mx-auto" : ""
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
export default SectionHeading;
