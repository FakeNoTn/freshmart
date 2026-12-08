import { useState } from 'react';
import { forecastSales } from '../api/mlApi';
import type { SalesForecastRequest, SalesForecastResponse } from '../types';

export const useSalesForecast = () => {
  const [data, setData] = useState<SalesForecastResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const forecast = async (request: SalesForecastRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await forecastSales(request);
      setData(response.data);
      
      // Store in session storage for analytics
      const history = JSON.parse(sessionStorage.getItem('fm_forecast_history') || '[]');
      history.push({
        timestamp: new Date().toISOString(),
        request,
        response: response.data
      });
      sessionStorage.setItem('fm_forecast_history', JSON.stringify(history));
      
      return response.data;
    } catch (err: any) {
      const errMsg = err.response?.status === 422 
        ? 'Invalid input. Please check all form fields.' 
        : 'Failed to get sales forecast. Is the backend running?';
      setError(errMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, forecast };
};
export default useSalesForecast;
