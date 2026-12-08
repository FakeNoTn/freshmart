import { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  isDashboard?: boolean;
}

export const Badge = ({ className, variant = 'default', isDashboard = false, children, ...props }: BadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
        isDashboard
          ? {
              default: "bg-slate-100 border-slate-200 text-slate-700",
              success: "bg-emerald-50 border-emerald-100/80 text-emerald-700",
              warning: "bg-amber-50 border-amber-100/80 text-amber-700",
              danger: "bg-red-50 border-red-100/80 text-red-700",
              info: "bg-indigo-50 border-indigo-100/80 text-indigo-700",
            }[variant]
          : {
              default: "bg-slate-100 border-slate-200 text-slate-800",
              success: "bg-green-50 border-green-200 text-green-700",
              warning: "bg-amber-50 border-amber-200 text-amber-700",
              danger: "bg-red-50 border-red-200 text-red-700",
              info: "bg-blue-50 border-blue-200 text-blue-700",
            }[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
export default Badge;
