import { cn } from '../../lib/cn';

export interface StatusBadgeProps {
  status: 'online' | 'offline' | 'checking';
  showText?: boolean;
}

export const StatusBadge = ({ status, showText = true }: StatusBadgeProps) => {
  return (
    <div className="inline-flex items-center space-x-2 bg-dashboard-surface border border-dashboard-border rounded-full px-3 py-1">
      <span className="relative flex h-2 w-2">
        {status === 'online' && (
          <>
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </>
        )}
        {status === 'offline' && (
          <>
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </>
        )}
        {status === 'checking' && (
          <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-500"></span>
        )}
      </span>
      {showText && (
        <span className="text-xs font-semibold text-dashboard-textSecondary">
          {status === 'online' && 'Backend: Online'}
          {status === 'offline' && 'Backend: Offline'}
          {status === 'checking' && 'Connecting...'}
        </span>
      )}
    </div>
  );
};
export default StatusBadge;
