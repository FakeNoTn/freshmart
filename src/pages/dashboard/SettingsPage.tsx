import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Settings, ShieldCheck, Database, RefreshCw, LogOut } from 'lucide-react';
import { checkHealth } from '../../api/mlApi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getDefaultBackendURL } from '../../lib/constants';
import toast from 'react-hot-toast';

export const SettingsPage = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  // Load configuration from local storage
  const [storeName, setStoreName] = useState(
    () => localStorage.getItem('fm_store_name') || 'FreshMart'
  );
  const [storeAddress, setStoreAddress] = useState(
    () => localStorage.getItem('fm_store_address') || '742 Evergreen Terrace, Austin, TX 78704'
  );
  const [storePhone, setStorePhone] = useState(
    () => localStorage.getItem('fm_store_phone') || '+1 (512) 555-0198'
  );
  const [backendUrl, setBackendUrl] = useState(
    () => localStorage.getItem('fm_backend_url') || getDefaultBackendURL()
  );

  const [testing, setTesting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'failed' | null>(null);

  // Save Settings
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('fm_store_name', storeName);
    localStorage.setItem('fm_store_address', storeAddress);
    localStorage.setItem('fm_store_phone', storePhone);
    localStorage.setItem('fm_backend_url', backendUrl);
    toast.success('Configuration settings saved successfully');
  };

  // Test API connection health
  const handleTestConnection = async () => {
    setTesting(true);
    setConnectionStatus(null);
    try {
      // Temporarily store target URL to let axios request interceptor capture it
      localStorage.setItem('fm_backend_url', backendUrl);
      const res = await checkHealth();
      if (res.data?.status === 'healthy' || res.data?.status === 'running') {
        setConnectionStatus('connected');
        toast.success('FastAPI server connection test passed!');
      } else {
        setConnectionStatus('failed');
        toast.error('FastAPI returned unhealthy status.');
      }
    } catch (err) {
      setConnectionStatus('failed');
      toast.error('Connection failed. Verify server URL and status.');
    } finally {
      setTesting(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="space-y-12 select-none animate-fade-in text-left max-w-[1600px] mx-auto w-full">
      
      {/* Title */}
      <div>
        <h2 className="text-xl md:text-2xl font-black text-dashboard-textPrimary font-sans">
          Store Settings
        </h2>
        <p className="text-sm text-dashboard-textSecondary mt-1">
          Adjust store information details, operational timings, and ML API servers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Core Settings Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSave} className="space-y-6">
            
            {/* Store Information */}
            <Card isDashboard>
              <CardHeader className="border-dashboard-border flex items-center space-x-2">
                <Settings className="h-5 w-5 text-dashboard-accent" />
                <span className="font-bold text-dashboard-textPrimary">Business Profile Details</span>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <Input
                  isDashboard
                  label="Store Name"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  required
                />
                <Input
                  isDashboard
                  label="Store Address"
                  value={storeAddress}
                  onChange={(e) => setStoreAddress(e.target.value)}
                  required
                />
                <Input
                  isDashboard
                  label="Contact Phone"
                  value={storePhone}
                  onChange={(e) => setStorePhone(e.target.value)}
                  required
                />
              </CardContent>
            </Card>

            {/* API Setup */}
            <Card isDashboard>
              <CardHeader className="border-dashboard-border flex items-center space-x-2">
                <Database className="h-5 w-5 text-dashboard-accent" />
                <span className="font-bold text-dashboard-textPrimary">ML Model Integration Endpoint</span>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <Input
                  isDashboard
                  label="FastAPI Backend Server URL"
                  value={backendUrl}
                  onChange={(e) => setBackendUrl(e.target.value)}
                  required
                />
                
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    loading={testing}
                    onClick={handleTestConnection}
                    className="border-dashboard-border text-dashboard-textSecondary bg-dashboard-surface hover:bg-dashboard-surfaceHover"
                  >
                    <span>Test Integration Status</span>
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      const defUrl = getDefaultBackendURL();
                      setBackendUrl(defUrl);
                      localStorage.setItem('fm_backend_url', defUrl);
                      setConnectionStatus(null);
                      toast.success('Reset backend URL to default');
                    }}
                    className="border-dashboard-border text-dashboard-textSecondary bg-dashboard-surface hover:bg-dashboard-surfaceHover"
                  >
                    <span>Reset to Default</span>
                  </Button>
                  
                  {connectionStatus === 'connected' && (
                    <span className="text-xs font-bold text-dashboard-success flex items-center space-x-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span>Connected Successfully</span>
                    </span>
                  )}
                  {connectionStatus === 'failed' && (
                    <span className="text-xs font-bold text-dashboard-danger flex items-center space-x-1.5">
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                      <span>Connection Failed</span>
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Form actions */}
            <div className="flex justify-end">
              <Button
                type="submit"
                className="bg-dashboard-accent hover:bg-emerald-600 text-white font-bold px-8 py-2.5 rounded-xl focus:ring-dashboard-accent"
              >
                Save Settings
              </Button>
            </div>

          </form>
        </div>

        {/* Portal Session Control */}
        <div className="space-y-6">
          <h3 className="font-extrabold text-dashboard-textPrimary text-base tracking-tight font-sans">
            User Session Admin
          </h3>
          
          <Card isDashboard className="p-6 text-left space-y-4">
            <div>
              <h4 className="font-bold text-dashboard-textPrimary text-sm mb-1">Owner Portal Token</h4>
              <p className="text-xs text-dashboard-textSecondary leading-relaxed">
                Log out to clear authentication keys stored in local browser cookie-caches.
              </p>
            </div>
            <Button
              onClick={handleLogout}
              variant="danger"
              className="w-full flex items-center justify-center space-x-2 rounded-xl text-xs font-bold"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out of Dashboard</span>
            </Button>
          </Card>
        </div>

      </div>

    </div>
  );
};
export default SettingsPage;
