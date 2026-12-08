import axiosInstance from './axiosInstance';
import type {
  DemandPredictionRequest, DemandPredictionResponse,
  SalesForecastRequest, SalesForecastResponse,
  RecommendationsRequest, RecommendationsResponse,
  BusinessInsightsRequest, BusinessInsightsResponse,
  BackendHealthResponse
} from '../types';

export const checkHealth = () =>
  axiosInstance.get<BackendHealthResponse>('/health');

export const predictDemand = (data: DemandPredictionRequest) =>
  axiosInstance.post<DemandPredictionResponse>('/predict-demand', data);

export const forecastSales = (data: SalesForecastRequest) =>
  axiosInstance.post<SalesForecastResponse>('/forecast-sales', data);

export const getRecommendations = (data: RecommendationsRequest) =>
  axiosInstance.post<RecommendationsResponse>('/recommendations', data);

export const getBusinessInsights = (data: BusinessInsightsRequest) =>
  axiosInstance.post<BusinessInsightsResponse>('/business-insights', data);
