import { useState } from 'react';
import { getRecommendations } from '../api/mlApi';
import type { RecommendationsRequest, RecommendationsResponse } from '../types';

export const useRecommendations = () => {
  const [data, setData] = useState<RecommendationsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = async (request: RecommendationsRequest) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getRecommendations(request);
      setData(response.data);
      
      const history = JSON.parse(sessionStorage.getItem('fm_recommendation_history') || '[]');
      history.push({
        timestamp: new Date().toISOString(),
        request,
        response: response.data
      });
      sessionStorage.setItem('fm_recommendation_history', JSON.stringify(history));

      return response.data;
    } catch (err: any) {
      const errMsg = err.response?.status === 422 
        ? 'Invalid input. Please check all form fields.' 
        : 'Failed to get recommendations. Is the backend running?';
      setError(errMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchRecommendations };
};
export default useRecommendations;
