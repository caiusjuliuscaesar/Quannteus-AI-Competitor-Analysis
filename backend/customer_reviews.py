import random
from typing import List, Dict, Any

class CustomerReviewGenerator:
    def __init__(self):
        self.categories = {
            "product_quality": {
                "name": "Product Quality",
                "positive": [
                    "Excellent build quality", "Very durable", "Premium materials",
                    "Works as described", "Better than expected", "High quality construction"
                ],
                "negative": [
                    "Poor quality", "Feels cheap", "Broke after a week",
                    "Not durable", "Defective unit", "Low quality materials"
                ]
            },
            "dealer_service": {
                "name": "Dealer Service",
                "positive": [
                    "Great customer support", "Fast response time", "Very helpful staff",
                    "Professional service", "Went above and beyond", "Excellent communication"
                ],
                "negative": [
                    "Poor customer service", "Slow to respond", "Unhelpful support",
                    "Rude staff", "Ignored my messages", "Terrible communication"
                ]
            },
            "availability": {
                "name": "Availability",
                "positive": [
                    "In stock when I needed it", "Fast shipping", "Quick delivery",
                    "Always available", "Delivered on time", "Same day shipping"
                ],
                "negative": [
                    "Out of stock constantly", "Delayed shipping", "Very slow delivery",
                    "Had to wait weeks", "Never in stock", "Shipping took forever"
                ]
            },
            "post_sales": {
                "name": "Post-Sales Support",
                "positive": [
                    "Great warranty support", "Easy returns", "Helpful after purchase",
                    "Good follow-up", "Honored warranty claim", "Smooth return process"
                ],
                "negative": [
                    "No support after sale", "Difficult returns", "Warranty denied",
                    "Never followed up", "Return process was nightmare", "No help with issues"
                ]
            },
            "description_accuracy": {
                "name": "Description Accuracy",
                "positive": [
                    "Matches description perfectly", "Accurate specifications", "As advertised",
                    "Photos were accurate", "Got exactly what I ordered", "True to description"
                ],
                "negative": [
                    "Nothing like the description", "Misleading photos", "Wrong specs",
                    "Not as advertised", "Deceptive listing", "Completely different product"
                ]
            }
        }

    def generate_reviews(self, count: int = 200) -> List[Dict[str, Any]]:
        reviews = []
        for i in range(count):
            # Random ratings for each category (1-5)
            ratings = {}
            comments = {}
            
            for cat_id, cat_data in self.categories.items():
                rating = random.choices([1, 2, 3, 4, 5], weights=[5, 10, 20, 35, 30])[0]
                ratings[cat_id] = rating
                
                # Pick comment based on rating
                if rating >= 4:
                    comment = random.choice(cat_data["positive"])
                elif rating <= 2:
                    comment = random.choice(cat_data["negative"])
                else:
                    comment = "Average experience"
                
                comments[cat_id] = comment
            
            # Overall satisfaction
            overall = round(sum(ratings.values()) / len(ratings), 1)
            
            reviews.append({
                "id": i + 1,
                "customer_name": f"Customer_{i+1}",
                "ratings": ratings,
                "comments": comments,
                "overall_rating": overall,
                "date": "2024-12-0" + str(random.randint(1, 9))
            })
        
        return reviews

    def calculate_analytics(self, reviews: List[Dict[str, Any]]) -> Dict[str, Any]:
        if not reviews:
            return {}
        
        # Calculate average ratings per category
        category_averages = {}
        for cat_id, cat_data in self.categories.items():
            total = sum(r["ratings"][cat_id] for r in reviews)
            avg = round(total / len(reviews), 2)
            category_averages[cat_id] = {
                "name": cat_data["name"],
                "average": avg,
                "count": len(reviews)
            }
        
        # Overall satisfaction
        overall_avg = round(sum(r["overall_rating"] for r in reviews) / len(reviews), 2)
        
        # Distribution
        rating_distribution = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
        for review in reviews:
            overall_rounded = round(review["overall_rating"])
            rating_distribution[overall_rounded] = rating_distribution.get(overall_rounded, 0) + 1
        
        return {
            "total_reviews": len(reviews),
            "overall_satisfaction": overall_avg,
            "category_scores": category_averages,
            "rating_distribution": rating_distribution,
            "satisfaction_rate": round((rating_distribution.get(4, 0) + rating_distribution.get(5, 0)) / len(reviews) * 100, 1)
        }

    def generate_competitor_reviews(self, competitors: List[str]) -> Dict[str, List[Dict[str, Any]]]:
        """Generate reviews for each competitor including 'Our Store'"""
        all_reviews = {}
        
        # Add "Our Store" to the list
        all_competitors = ["Our Store"] + competitors
        
        for competitor in all_competitors:
            # Generate 40-60 reviews per competitor
            count = random.randint(40, 60)
            reviews = []
            
            # Slightly bias "Our Store" to have better reviews
            if competitor == "Our Store":
                weights = [3, 8, 15, 35, 39]  # Bias toward higher ratings
            else:
                weights = [5, 10, 20, 35, 30]  # Normal distribution
            
            for i in range(count):
                ratings = {}
                comments = {}
                
                for cat_id, cat_data in self.categories.items():
                    rating = random.choices([1, 2, 3, 4, 5], weights=weights)[0]
                    ratings[cat_id] = rating
                    
                    if rating >= 4:
                        comment = random.choice(cat_data["positive"])
                    elif rating <= 2:
                        comment = random.choice(cat_data["negative"])
                    else:
                        comment = "Average experience"
                    
                    comments[cat_id] = comment
                
                overall = round(sum(ratings.values()) / len(ratings), 1)
                
                reviews.append({
                    "id": i + 1,
                    "customer_name": f"Customer_{i+1}",
                    "ratings": ratings,
                    "comments": comments,
                    "overall_rating": overall,
                    "date": "2024-12-0" + str(random.randint(1, 9)),
                    "competitor": competitor
                })
            
            all_reviews[competitor] = reviews
        
        return all_reviews

    def calculate_competitor_benchmarks(self, all_reviews: Dict[str, List[Dict[str, Any]]]) -> Dict[str, Any]:
        """Calculate comparative analytics across all competitors"""
        benchmarks = {}
        
        for competitor, reviews in all_reviews.items():
            analytics = self.calculate_analytics(reviews)
            benchmarks[competitor] = {
                "name": competitor,
                "overall_score": analytics["overall_satisfaction"],
                "total_reviews": analytics["total_reviews"],
                "satisfaction_rate": analytics["satisfaction_rate"],
                "category_scores": analytics["category_scores"]
            }
        
        # Calculate rankings
        sorted_competitors = sorted(benchmarks.items(), key=lambda x: x[1]["overall_score"], reverse=True)
        for rank, (comp_name, data) in enumerate(sorted_competitors, 1):
            benchmarks[comp_name]["rank"] = rank
        
        return benchmarks
