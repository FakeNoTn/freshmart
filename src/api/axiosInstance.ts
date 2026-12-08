import axios from 'axios';
import { getDefaultBackendURL } from '../lib/constants';

const getBaseURL = () => {
  if (typeof window !== 'undefined') {
    const isProd = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';
    if (isProd) {
      const saved = localStorage.getItem('fm_backend_url');
      if (saved && saved !== 'http://localhost:8000' && saved !== 'http://127.0.0.1:8000' && saved !== '/api') {
        return saved;
      }
      return '/api';
    }
    
    const saved = localStorage.getItem('fm_backend_url');
    if (saved) return saved;
  }
  return import.meta.env.VITE_API_BASE_URL || getDefaultBackendURL();
};

const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Update baseURL on each request in case settings changed
axiosInstance.interceptors.request.use((config) => {
  config.baseURL = getBaseURL();
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;
