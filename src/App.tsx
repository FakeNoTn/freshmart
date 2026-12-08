import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import ScrollToTop from './components/layout/ScrollToTop';

// Layouts
import CustomerLayout from './components/layout/CustomerLayout';
import DashboardLayout from './components/layout/DashboardLayout';

// Customer Pages
import HomePage from './pages/customer/HomePage';
import ProductsPage from './pages/customer/ProductsPage';
import PromotionsPage from './pages/customer/PromotionsPage';
import AboutPage from './pages/customer/AboutPage';
import ContactPage from './pages/customer/ContactPage';

// Portal Login
import LoginPage from './pages/auth/LoginPage';

// Dashboard Pages
import OverviewPage from './pages/dashboard/OverviewPage';
import DemandPredictionPage from './pages/dashboard/DemandPredictionPage';
import SalesForecastingPage from './pages/dashboard/SalesForecastingPage';
import RecommendationsPage from './pages/dashboard/RecommendationsPage';
import BusinessInsightsPage from './pages/dashboard/BusinessInsightsPage';
import AnalyticsPage from './pages/dashboard/AnalyticsPage';
import SettingsPage from './pages/dashboard/SettingsPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Customer Facing Web Routing */}
          <Route path="/" element={<CustomerLayout />}>
            <Route index element={<HomePage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="promotions" element={<PromotionsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>

          {/* Secure Admin Portal Portal Login */}
          <Route path="/login" element={<LoginPage />} />

          {/* Owner Intelligence Dashboard Portal Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard/overview" replace />} />
            <Route path="overview" element={<OverviewPage />} />
            <Route path="demand" element={<DemandPredictionPage />} />
            <Route path="forecast" element={<SalesForecastingPage />} />
            <Route path="recommendations" element={<RecommendationsPage />} />
            <Route path="insights" element={<BusinessInsightsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Fallback Catch */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      {/* Toast Notification Container */}
      <Toaster 
        position="top-right"
        toastOptions={{
          className: 'text-xs font-semibold',
          duration: 3000,
        }}
      />
    </AuthProvider>
  );
}

export default App;
