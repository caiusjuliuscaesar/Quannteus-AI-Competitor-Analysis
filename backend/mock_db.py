import random
from typing import List, Dict, Any

class MockDB:
    def __init__(self, n_products: int = 120):
        self.products = self._generate_products(n_products)

    def _generate_products(self, n: int) -> List[Dict[str, Any]]:
        products = []
        competitors = ["TechGiant Store", "GadgetWorld", "CheapDeals", "ElectroKing", "HomeEssentials"]
        categories = ["Electronics", "Gadgets", "Home & Kitchen", "Fashion", "Sports"]
        
        # Predefined products per category for consistency
        category_products = {
            "Electronics": [
                ("Wireless Headphones", "Headphones"),
                ("Smart Watch Series 5", "SmartWatch"),
                ("Bluetooth Speaker", "Speaker"),
                ("4K Monitor", "Monitor"),
                ("Gaming Mouse", "Mouse")
            ],
            "Gadgets": [
                ("Drone with Camera", "Drone"),
                ("VR Headset", "VR"),
                ("Portable Charger", "PowerBank"),
                ("Smart Home Hub", "SmartHub")
            ],
            "Home & Kitchen": [
                ("Coffee Maker", "CoffeeMaker"),
                ("Air Fryer", "AirFryer"),
                ("Robot Vacuum", "Vacuum"),
                ("Blender", "Blender")
            ],
            "Fashion": [
                ("Running Shoes", "Shoes"),
                ("Leather Wallet", "Wallet"),
                ("Polarized Sunglasses", "Sunglasses"),
                ("Backpack", "Backpack")
            ],
            "Sports": [
                ("Yoga Mat", "YogaMat"),
                ("Dumbbell Set", "Dumbbells"),
                ("Tennis Racket", "Racket"),
                ("Camping Tent", "Tent")
            ]
        }
        
        for i in range(n):
            competitor = random.choice(competitors)
            category = random.choice(categories)
            
            # Pick a specific product for this category
            product_name, image_keyword = random.choice(category_products.get(category, [("Generic Item", "Product")]))
            
            base_price = random.uniform(20.0, 200.0)
            
            # 30% chance we are cheaper, 70% chance competitor is cheaper or equal
            my_price = base_price * random.uniform(0.9, 1.1)
            competitor_price = base_price
            
            products.append({
                "id": i + 1,
                "title": f"{product_name} - {competitor} Edition",
                "competitor": competitor,
                "category": category,
                "competitor_price": round(competitor_price, 2),
                "my_price": round(my_price, 2),
                "status": "Active" if random.random() > 0.1 else "Inactive",
                "review_count": random.randint(10, 5000),
                "rating": round(random.uniform(3.0, 5.0), 1),
                "image": f"https://placehold.co/400x400?text={image_keyword}"
            })
        return products

    def get_stats(self) -> Dict[str, Any]:
        total_products = len(self.products)
        active_products = [p for p in self.products if p["status"] == "Active"]
        
        # Market Share: Mock calculation based on how many products we beat on price
        price_wins = sum(1 for p in active_products if p["my_price"] < p["competitor_price"])
        market_share = (price_wins / len(active_products)) * 100 if active_products else 0
        
        # Alerts: Competitor price is significantly lower (> 5% difference)
        alerts = sum(1 for p in active_products if p["competitor_price"] < p["my_price"] * 0.95)
        
        # Price Position
        if market_share > 60:
            position = "Dominant"
        elif market_share > 40:
            position = "Competitive"
        else:
            position = "Lagging"

        return {
            "market_share": round(market_share, 1),
            "competitors_tracked": len(set(p["competitor"] for p in self.products)),
            "price_position": position,
            "alerts": alerts,
            "total_products": total_products
        }

    def get_competitors_summary(self) -> List[Dict[str, Any]]:
        comp_map = {}
        for p in self.products:
            c_name = p["competitor"]
            if c_name not in comp_map:
                comp_map[c_name] = {"id": len(comp_map)+1, "name": c_name, "status": "Active", "products": 0, "category": p["category"]}
            
            comp_map[c_name]["products"] += 1
            # Simple logic: if we have mixed categories, just keep the first one or say "Mixed"
            if comp_map[c_name]["category"] != p["category"]:
                 comp_map[c_name]["category"] = "Mixed"
        
        return list(comp_map.values())

    def get_products(self) -> List[Dict[str, Any]]:
        return self.products

    def get_product_analytics(self) -> Dict[str, Any]:
        """Calculate analytics by category"""
        category_data = {}
        
        for product in self.products:
            category = product["category"]
            if category not in category_data:
                category_data[category] = {
                    "category": category,
                    "total_value": 0,
                    "item_count": 0,
                    "total_rating": 0,
                    "products": []
                }
            
            category_data[category]["total_value"] += product["my_price"]
            category_data[category]["item_count"] += 1
            category_data[category]["total_rating"] += product["rating"]
            category_data[category]["products"].append(product)
        
        # Calculate averages
        analytics = []
        for cat, data in category_data.items():
            analytics.append({
                "category": cat,
                "total_value": round(data["total_value"], 2),
                "item_count": data["item_count"],
                "avg_price": round(data["total_value"] / data["item_count"], 2),
                "avg_rating": round(data["total_rating"] / data["item_count"], 2)
            })
        
        return {
            "by_category": analytics,
            "total_products": len(self.products),
            "total_value": round(sum(p["my_price"] for p in self.products), 2)
        }
