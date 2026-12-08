import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import ProtectedRoute from '../auth/ProtectedRoute';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';

export const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex bg-dashboard-background text-dashboard-textPrimary font-sans relative overflow-hidden">
        {/* Ambient background glow design elements */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[50%] rounded-full bg-gradient-to-tr from-dashboard-accent/5 to-emerald-500/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[60%] rounded-full bg-gradient-to-br from-indigo-500/5 to-dashboard-accent/5 blur-[130px] pointer-events-none" />
        
        {/* Desktop Sidebar - Hidden on mobile, visible on lg screens */}
        <div className="hidden lg:block h-screen sticky top-0">
          <Sidebar />
        </div>

        {/* Mobile Sidebar - Drawer slide-out overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar drawer */}
            <div className="relative flex w-64 max-w-xs flex-col bg-dashboard-surface border-r border-dashboard-border animate-slide-in h-full z-10">
              <Sidebar mobileClose={() => setSidebarOpen(false)} />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
          <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-grow p-4 md:p-8 overflow-y-auto custom-scrollbar">
            <Outlet />
          </main>
        </div>

      </div>
    </ProtectedRoute>
  );
};
export default DashboardLayout;
