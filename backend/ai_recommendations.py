from typing import Dict, Any, List
import random

class AIRecommendationEngine:
    def __init__(self):
        pass

    def generate_recommendations(self, 
                                db_stats: Dict[str, Any], 
                                competitor_benchmarks: Dict[str, Any],
                                all_products: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Generate AI-powered recommendations based on all available data"""
        
        recommendations = []
        
        # Pricing recommendations
        pricing_rec = self._analyze_pricing(all_products)
        if pricing_rec:
            recommendations.append(pricing_rec)
        
        # Satisfaction recommendations
        satisfaction_rec = self._analyze_satisfaction(competitor_benchmarks)
        if satisfaction_rec:
            recommendations.append(satisfaction_rec)
        
        # Market position recommendations
        market_rec = self._analyze_market_position(db_stats, competitor_benchmarks)
        if market_rec:
            recommendations.append(market_rec)
        
        # Product availability recommendations
        availability_rec = self._analyze_availability(all_products)
        if availability_rec:
            recommendations.append(availability_rec)
        
        # Priority scoring
        for rec in recommendations:
            rec["priority_score"] = self._calculate_priority(rec)
        
        # Sort by priority
        recommendations.sort(key=lambda x: x["priority_score"], reverse=True)
        
        return {
            "recommendations": recommendations,
            "summary": {
                "total_recommendations": len(recommendations),
                "high_priority": len([r for r in recommendations if r["impact"] == "Critical"]),
                "opportunities_identified": len(recommendations)
            }
        }

    def _analyze_pricing(self, products: List[Dict[str, Any]]) -> Dict[str, Any]:
        overpriced = [p for p in products if p["my_price"] > p["competitor_price"] * 1.05]
        if len(overpriced) > 10:
            avg_diff = sum((p["my_price"] - p["competitor_price"]) for p in overpriced) / len(overpriced)
            return {
                "category": "Pricing",
                "title": "Price Optimization Opportunity",
                "description": f"You have {len(overpriced)} products priced above competitors. Average price difference: ${avg_diff:.2f}",
                "impact": "Critical" if len(overpriced) > 20 else "High",
                "action_items": [
                    f"Review pricing for {len(overpriced)} overpriced products",
                    "Consider dynamic pricing strategy",
                    "Implement price matching for high-volume items"
                ],
                "estimated_revenue_impact": f"+${len(overpriced) * 150:.0f}/month",
                "products": overpriced[:20]  # Include top 20 products
            }
        return None

    def _analyze_satisfaction(self, benchmarks: Dict[str, Any]) -> Dict[str, Any]:
        our_store = benchmarks.get("Our Store", {})
        our_rank = our_store.get("rank", 999)
        
        if our_rank > 3:
            category_scores = our_store.get("category_scores", {})
            lowest_category = min(category_scores.items(), key=lambda x: x[1]["average"])
            
            return {
                "category": "Customer Experience",
                "title": "Improve Customer Satisfaction Ranking",
                "description": f"Currently ranked #{our_rank}. Weakest area: {lowest_category[1]['name']} ({lowest_category[1]['average']:.2f}/5.0)",
                "impact": "High",
                "action_items": [
                    f"Focus on improving {lowest_category[1]['name']}",
                    "Implement customer feedback loop",
                    "Train support team on customer service excellence"
                ],
                "estimated_revenue_impact": "+15% customer retention"
            }
        return None

    def _analyze_market_position(self, db_stats: Dict[str, Any], benchmarks: Dict[str, Any]) -> Dict[str, Any]:
        market_share = db_stats.get("market_share", 0)
        
        if market_share < 30:
            return {
                "category": "Market Strategy",
                "title": "Expand Market Share",
                "description": f"Current market share: {market_share}%. Significant growth potential exists.",
                "impact": "High",
                "action_items": [
                    "Launch targeted marketing campaigns",
                    "Expand product catalog in high-demand categories",
                    "Improve SEO and online visibility"
                ],
                "estimated_revenue_impact": "+25% in 6 months"
            }
        return None

    def _analyze_availability(self, products: List[Dict[str, Any]]) -> Dict[str, Any]:
        inactive = [p for p in products if p["status"] == "Inactive"]
        
        if len(inactive) > 5:
            return {
                "category": "Inventory",
                "title": "Reactivate Dormant Products",
                "description": f"{len(inactive)} products are inactive. Potential revenue loss.",
                "impact": "Medium",
                "action_items": [
                    "Review and restock inactive products",
                    "Implement automated reorder system",
                    "Analyze demand patterns for better forecasting"
                ],
                "estimated_revenue_impact": f"+${len(inactive) * 75:.0f}/month",
                "products": inactive[:20]  # Include top 20 products
            }
        return None

    def _calculate_priority(self, recommendation: Dict[str, Any]) -> int:
        impact_scores = {"Critical": 100, "High": 75, "Medium": 50, "Low": 25}
        return impact_scores.get(recommendation["impact"], 0)
