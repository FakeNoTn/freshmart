import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  isDashboard?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, isDashboard = false, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label 
            className={cn(
              "block text-xs font-semibold uppercase tracking-wider mb-2",
              isDashboard ? "text-dashboard-textSecondary" : "text-slate-700"
            )}
          >
            {label}
          </label>
        )}
        <input
          type={type}
          ref={ref}
          className={cn(
            "w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2",
            isDashboard
              ? "bg-dashboard-background border-dashboard-border text-dashboard-textPrimary placeholder-dashboard-textMuted focus:border-dashboard-accent focus:ring-dashboard-accent/20 focus:ring-offset-0"
              : "bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-customer-primary focus:ring-customer-primary/20",
            error && (isDashboard ? "border-dashboard-danger focus:ring-dashboard-danger/20" : "border-red-500 focus:ring-red-200"),
            className
          )}
          {...props}
        />
        {error && (
          <p className={cn("text-xs mt-1.5", isDashboard ? "text-dashboard-danger" : "text-red-500")}>
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';
export default Input;
