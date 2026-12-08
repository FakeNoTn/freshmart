import { useState, useEffect } from 'react';
import { checkHealth } from '../api/mlApi';
import type { BackendHealthResponse } from '../types';

export const useBackendHealth = () => {
  const [health, setHealth] = useState<BackendHealthResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const check = async () => {
    try {
      const response = await checkHealth();
      setHealth(response.data);
    } catch (err) {
      setHealth({ status: 'unhealthy', model_loaded: false, timestamp: new Date().toISOString() });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    check();
    const interval = setInterval(check, 30000);
    return () => clearInterval(interval);
  }, []);

  const isOnline = health?.status === 'healthy' || health?.status === 'running';

  return { health, loading, isOnline, check };
};
export default useBackendHealth;
