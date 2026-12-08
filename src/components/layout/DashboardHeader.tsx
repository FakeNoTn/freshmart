import { RefreshCw, User, Menu } from 'lucide-react';
import { useBackendHealth } from '../../hooks/useBackendHealth';
import StatusBadge from '../ui/StatusBadge';
import { useLocation } from 'react-router-dom';

interface DashboardHeaderProps {
  onMenuClick?: () => void;
}

export const DashboardHeader = ({ onMenuClick }: DashboardHeaderProps) => {
  const { health, loading, isOnline, check } = useBackendHealth();
  const location = useLocation();

  // Determine current page title based on path
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('overview')) return 'Overview';
    if (path.includes('demand')) return 'Demand Prediction';
    if (path.includes('forecast')) return 'Sales Forecasting';
    if (path.includes('recommendations')) return 'Recommendations';
    if (path.includes('insights')) return 'Business Insights';
    if (path.includes('analytics')) return 'Performance Analytics';
    if (path.includes('settings')) return 'Settings';
    return 'Dashboard';
  };

  return (
    <header className="h-16 bg-dashboard-surface/80 backdrop-blur-md sticky top-0 z-40 border-b border-dashboard-border/60 px-4 md:px-6 flex items-center justify-between select-none shrink-0">
      {/* Title & Mobile Hamburger */}
      <div className="flex items-center space-x-3 overflow-hidden">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="lg:hidden p-1.5 rounded-lg text-dashboard-textMuted hover:text-dashboard-textPrimary hover:bg-dashboard-surfaceHover transition-all focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <h1 className="text-sm md:text-lg font-bold text-dashboard-textPrimary tracking-tight truncate">
          {getPageTitle()}
        </h1>
      </div>

      {/* Right Side Tools */}
      <div className="flex items-center space-x-3 md:space-x-6 shrink-0">
        {/* Backend Status indicator */}
        <div className="flex items-center space-x-1.5 md:space-x-2">
          <StatusBadge status={loading ? 'checking' : (isOnline ? 'online' : 'offline')} />
          <button
            onClick={check}
            disabled={loading}
            className="p-1 rounded-lg text-dashboard-textMuted hover:text-dashboard-textPrimary hover:bg-dashboard-surfaceHover disabled:opacity-50 transition-all"
            title="Refresh connection status"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Vertical divider */}
        <div className="h-5 border-r border-dashboard-border" />

        {/* User Account */}
        <div className="flex items-center space-x-2 md:space-x-3">
          <div className="text-right hidden sm:block">
            <span className="block text-xs font-semibold text-dashboard-textPrimary">
              Owner
            </span>
            <span className="block text-[10px] text-dashboard-textMuted font-mono">
              admin
            </span>
          </div>
          <div className="h-8 w-8 rounded-full bg-dashboard-border border border-dashboard-border flex items-center justify-center text-dashboard-accent">
            <User className="h-4 w-4" />
          </div>
        </div>
      </div>
    </header>
  );
};
export default DashboardHeader;
