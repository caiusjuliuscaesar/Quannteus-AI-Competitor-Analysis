from typing import Dict, Any, List

def analyze_product(product_data: Dict[str, Any], my_price: float = 0.0) -> Dict[str, Any]:
    """
    Analyzes competitor product data and generates strategies.
    """
    strategies = []
    
    # Price Strategy
    competitor_price = product_data.get("price", 0)
    if competitor_price > 0:
        if my_price == 0:
             # If my price isn't set, suggest a price slightly lower
            target_price = competitor_price - 0.05
            strategies.append({
                "type": "Pricing",
                "title": "Undercut Competitor",
                "description": f"Competitor is selling at ${competitor_price}. Set your price to ${target_price:.2f} to win the Buy Box.",
                "impact": "High"
            })
        elif my_price > competitor_price:
            diff = my_price - competitor_price
            strategies.append({
                "type": "Pricing",
                "title": "Price Alert",
                "description": f"You are ${diff:.2f} more expensive. Consider lowering price or highlighting premium features.",
                "impact": "Critical"
            })
    
    # Keyword Strategy (Mock logic based on features)
    features = product_data.get("features", [])
    missing_keywords = ["Organic", "Eco-friendly", "Lifetime Warranty"]
    strategies.append({
        "type": "Keywords",
        "title": "Keyword Gap",
        "description": f"Competitor is missing high-volume keywords: {', '.join(missing_keywords)}.",
        "impact": "Medium"
    })

    # Sentiment Strategy
    rating = product_data.get("rating", 0)
    if rating < 4.0:
        strategies.append({
            "type": "Sentiment",
            "title": "Exploit Weakness",
            "description": "Competitor has low ratings. Highlight your product's reliability and customer support in ads.",
            "impact": "High"
        })

    return {
        "product": product_data,
        "strategies": strategies,
        "market_score": calculate_market_score(product_data)
    }

def calculate_market_score(data: Dict[str, Any]) -> int:
    # Simple mock score 0-100
    score = 50
    if data.get("rating", 0) > 4.5:
        score += 20
    if data.get("review_count", 0) > 1000:
        score += 20
    if data.get("availability") == "In Stock":
        score += 10
    return min(score, 100)
