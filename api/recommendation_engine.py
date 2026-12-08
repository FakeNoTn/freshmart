class RecommendationEngine:

    def __init__(self):
        pass

    def get_demand_label(
        self,
        demand_class
    ):

        if demand_class == 0:
            return "Low"

        elif demand_class == 1:
            return "Medium"

        else:
            return "High"

    def get_risk_level(
        self,
        demand_class
    ):

        if demand_class == 2:
            return "High Opportunity"

        elif demand_class == 1:
            return "Stable"

        else:
            return "Low Demand Risk"

    def generate(
        self,
        demand_class,
        forecast_sales
    ):

        demand_label = (
            self.get_demand_label(
                demand_class
            )
        )

        risk_level = (
            self.get_risk_level(
                demand_class
            )
        )

        if demand_class == 2:

            inventory = [
                "Increase inventory levels",
                "Place supplier orders early",
                "Maintain safety stock"
            ]

            staffing = [
                "Schedule additional staff",
                "Prepare for higher customer traffic",
                "Extend support coverage if needed"
            ]

            promotions = [
                "Avoid excessive discounts",
                "Focus on premium products",
                "Use targeted marketing campaigns"
            ]

            business_action = (
                "Prepare for growth and increased demand."
            )

        elif demand_class == 1:

            inventory = [
                "Maintain normal inventory",
                "Monitor stock regularly",
                "Avoid over-ordering"
            ]

            staffing = [
                "Maintain standard staffing levels",
                "Monitor peak-hour traffic"
            ]

            promotions = [
                "Run moderate promotions",
                "Promote best-selling products"
            ]

            business_action = (
                "Maintain current operations and monitor trends."
            )

        else:

            inventory = [
                "Reduce inventory purchases",
                "Clear slow-moving products",
                "Avoid overstocking"
            ]

            staffing = [
                "Optimize staff schedules",
                "Reduce unnecessary overtime"
            ]

            promotions = [
                "Run discount campaigns",
                "Offer bundle deals",
                "Increase marketing efforts"
            ]

            business_action = (
                "Stimulate demand and reduce operating costs."
            )

        if forecast_sales >= 100000:

            sales_category = (
                "Excellent"
            )

        elif forecast_sales >= 50000:

            sales_category = (
                "Strong"
            )

        elif forecast_sales >= 20000:

            sales_category = (
                "Moderate"
            )

        else:

            sales_category = (
                "Weak"
            )

        return {

            "predicted_demand":
            demand_label,

            "forecast_sales":
            float(forecast_sales),

            "sales_category":
            sales_category,

            "risk_level":
            risk_level,

            "inventory_recommendations":
            inventory,

            "staffing_recommendations":
            staffing,

            "promotion_recommendations":
            promotions,

            "business_action":
            business_action
        }

    def dashboard_summary(
        self,
        demand_class,
        forecast_sales
    ):

        result = self.generate(
            demand_class,
            forecast_sales
        )

        summary = (
            f"Demand: "
            f"{result['predicted_demand']} | "
            f"Forecast Sales: "
            f"{result['forecast_sales']:.0f} | "
            f"Sales Category: "
            f"{result['sales_category']}"
        )

        return summary
