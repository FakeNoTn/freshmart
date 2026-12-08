export const AUTH = {
  username: 'freshmart_owner',
  password: 'freshmart-demo-access',
};

export const DEFAULT_BACKEND_URL = 'http://localhost:8000';

export const getDefaultBackendURL = () => {
  if (typeof window !== 'undefined') {
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      return '/api';
    }
  }
  return DEFAULT_BACKEND_URL;
};
