import { useState } from 'react';
import { getBusinessInsights } from '../api/mlApi';
import type { BusinessInsightsRequest, BusinessInsightsResponse } from '../types';

export const useBusinessInsights = () => {
  const [data, setData] = useState<BusinessInsightsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInsights = async (request: BusinessInsightsRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getBusinessInsights(request);
      setData(response.data);
      
      const history = JSON.parse(sessionStorage.getItem('fm_insights_history') || '[]');
      history.push({
        timestamp: new Date().toISOString(),
        request,
        response: response.data
      });
      sessionStorage.setItem('fm_insights_history', JSON.stringify(history));

      return response.data;
    } catch (err: any) {
      const errMsg = err.response?.status === 422 
        ? 'Invalid input. Please check all form fields.' 
        : 'Failed to get business insights. Is the backend running?';
      setError(errMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchInsights };
};
export default useBusinessInsights;
