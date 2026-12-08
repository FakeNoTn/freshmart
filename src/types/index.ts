export interface DemandPredictionRequest {
  day_of_week: number;        // 0=Monday to 6=Sunday
  month: number;              // 1–12
  is_holiday: boolean;
  is_weekend: boolean;
  temperature: number;        // Celsius
  competition_nearby: boolean;
  promotions_active: boolean;
  foot_traffic: number;       // estimated daily foot traffic
  avg_transaction_value: number;
}

export interface DemandPredictionResponse {
  demand_class: "Low" | "Medium" | "High";
  confidence: number;         // 0.0 to 1.0
  demand_score: number;
  message: string;
}

export interface SalesForecastRequest {
  historical_sales: number[];  // array of recent daily sales ($ USD)
  forecast_days: number;       // how many days to forecast (1–30)
  include_weekends: boolean;
  seasonality_factor: number;  // 0.5 to 2.0
}

export interface SalesForecastResponse {
  forecasted_sales: number[];
  total_forecast: number;
  average_daily: number;
  trend: "Increasing" | "Stable" | "Decreasing";
  confidence_interval: {
    lower: number[];
    upper: number[];
  };
}

export interface RecommendationsRequest {
  current_inventory: number;
  current_staff: number;
  demand_level: string;
  forecasted_sales: number;
  active_promotions: number;
}

export interface RecommendationsResponse {
  inventory: {
    action: string;
    priority: "High" | "Medium" | "Low";
    details: string;
  };
  staffing: {
    action: string;
    recommended_staff: number;
    shift_suggestion: string;
  };
  promotions: {
    action: string;
    suggested_type: string;
    timing: string;
  };
}

export interface BusinessInsightsRequest {
  sales_data: number[];
  inventory_level: number;
  staff_count: number;
  promotions_active: boolean;
  day_of_week: number;
  month: number;
}

export interface BusinessInsightsResponse {
  demand_level: "Low" | "Medium" | "High";
  forecasted_sales: number;
  sales_category: string;
  risk_level: "Low" | "Medium" | "High";
  business_action: string;
  inventory_recommendation: string;
  staffing_recommendation: string;
  promotion_recommendation: string;
  business_health_score: number;   // 0–100
  insights_summary: string;
}

export interface BackendHealthResponse {
  status: "healthy" | "unhealthy" | "running";
  model_loaded: boolean;
  timestamp: string;
  service?: string;
}
