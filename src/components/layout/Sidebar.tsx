import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  TrendingUp, 
  BarChart2, 
  Lightbulb, 
  Brain, 
  LineChart, 
  Settings, 
  LogOut,
  ShoppingBag,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/cn';

interface SidebarProps {
  mobileClose?: () => void;
}

export const Sidebar = ({ mobileClose }: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    { label: 'Overview', path: '/dashboard/overview', icon: LayoutDashboard },
    { label: 'Demand Prediction', path: '/dashboard/demand', icon: TrendingUp },
    { label: 'Sales Forecasting', path: '/dashboard/forecast', icon: BarChart2 },
    { label: 'Recommendations', path: '/dashboard/recommendations', icon: Lightbulb },
    { label: 'Business Insights', path: '/dashboard/insights', icon: Brain },
    { label: 'Analytics', path: '/dashboard/analytics', icon: LineChart },
    { label: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
    mobileClose?.();
  };

  return (
    <aside className="w-64 bg-dashboard-surface/80 backdrop-blur-md border-r border-dashboard-border/60 flex flex-col h-full text-dashboard-textSecondary select-none shrink-0">
      {/* Brand Logo */}
      <div className="h-16 px-6 border-b border-dashboard-border flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-dashboard-accent font-bold text-lg group">
          <div className="bg-dashboard-accent/10 p-1.5 rounded-lg group-hover:bg-dashboard-accent/20 transition-all">
            <ShoppingBag className="h-5 w-5 text-dashboard-accent" />
          </div>
          <span className="font-extrabold tracking-tight text-dashboard-textPrimary font-sans">
            Fresh<span className="text-dashboard-accent">Mart</span>
          </span>
          <span className="text-[10px] bg-dashboard-accent/10 border border-dashboard-accent/20 text-dashboard-accent px-1.5 py-0.5 rounded ml-1 font-mono">
            BI
          </span>
        </Link>
        {mobileClose && (
          <button 
            onClick={mobileClose}
            className="lg:hidden p-1.5 rounded-lg text-dashboard-textMuted hover:text-dashboard-textPrimary hover:bg-dashboard-surfaceHover transition-all focus:outline-none"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Nav Menu */}
      <nav className="flex-grow p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.path}
              onClick={() => mobileClose?.()}
              className={cn(
                "flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all group relative border",
                isActive
                  ? "bg-gradient-to-r from-dashboard-accent/10 to-dashboard-accent/[0.02] border-dashboard-accent/20 text-dashboard-textPrimary shadow-[inset_3px_0_0_0_#10B981]"
                  : "hover:bg-dashboard-surfaceHover/50 hover:text-dashboard-textPrimary border-transparent"
              )}
            >
              <Icon 
                className={cn(
                  "h-4 w-4 transition-colors", 
                  isActive ? "text-dashboard-accent" : "text-dashboard-textMuted group-hover:text-dashboard-accent"
                )} 
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout button at bottom */}
      <div className="p-4 border-t border-dashboard-border">
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-50 hover:text-red-600 transition-all border border-transparent hover:border-red-100"
        >
          <LogOut className="h-4 w-4 text-dashboard-textMuted hover:text-red-400 transition-colors" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
export default Sidebar;
