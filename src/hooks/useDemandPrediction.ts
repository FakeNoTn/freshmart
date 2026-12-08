import { useState } from 'react';
import { predictDemand } from '../api/mlApi';
import type { DemandPredictionRequest, DemandPredictionResponse } from '../types';

export const useDemandPrediction = () => {
  const [data, setData] = useState<DemandPredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const predict = async (request: DemandPredictionRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await predictDemand(request);
      setData(response.data);
      
      // Store in session storage for analytics
      const history = JSON.parse(sessionStorage.getItem('fm_demand_history') || '[]');
      history.push({
        timestamp: new Date().toISOString(),
        request,
        response: response.data
      });
      sessionStorage.setItem('fm_demand_history', JSON.stringify(history));
      
      return response.data;
    } catch (err: any) {
      const errMsg = err.response?.status === 422 
        ? 'Invalid input. Please check all form fields.' 
        : 'Failed to get prediction. Is the backend running?';
      setError(errMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, predict };
};
export default useDemandPrediction;
