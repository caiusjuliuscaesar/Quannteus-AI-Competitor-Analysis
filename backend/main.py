from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from spider import Spider
from analysis import analyze_product

app = FastAPI(title="E-Commerce Competitor Analysis")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

spider = Spider()

class AnalyzeRequest(BaseModel):
    url: str
    my_price: Optional[float] = 0.0

from mock_db import MockDB
from customer_reviews import CustomerReviewGenerator
from ai_recommendations import AIRecommendationEngine

# Initialize MockDB with 120 products
db = MockDB(n_products=120)

# Initialize Customer Reviews
review_generator = CustomerReviewGenerator()

# Generate reviews for each competitor
competitors = ["TechGiant Store", "GadgetWorld", "CheapDeals", "ElectroKing", "HomeEssentials"]
all_competitor_reviews = review_generator.generate_competitor_reviews(competitors)

# For backward compatibility, keep "our" reviews
customer_reviews = all_competitor_reviews.get("Our Store", [])

# Initialize AI Engine
ai_engine = AIRecommendationEngine()

@app.get("/")
def read_root():
    return {"message": "Welcome to the E-Commerce Competitor Analysis API"}

@app.post("/api/analyze")
def analyze_url(request: AnalyzeRequest):
    try:
        data = spider.scrape(request.url)
        if "error" in data:
             # For demo purposes, we might still want to return what we have or raise error
             pass
        
        result = analyze_product(data, request.my_price)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/dashboard-stats")
def get_dashboard_stats():
    return db.get_stats()

@app.get("/api/competitors")
def get_competitors():
    return db.get_competitors_summary()

@app.get("/api/products")
def get_products():
    return db.get_products()

@app.get("/api/product-analytics")
def get_product_analytics():
    return db.get_product_analytics()

@app.get("/api/customer-reviews")
def get_customer_reviews():
    return customer_reviews

@app.get("/api/customer-analytics")
def get_customer_analytics():
    analytics = review_generator.calculate_analytics(customer_reviews)
    return analytics

@app.get("/api/competitor-benchmarks")
def get_competitor_benchmarks():
    benchmarks = review_generator.calculate_competitor_benchmarks(all_competitor_reviews)
    return benchmarks

@app.get("/api/competitor-details/{competitor_name}")
def get_competitor_details(competitor_name: str):
    # Get products from this competitor
    all_products = db.get_products()
    competitor_products = [p for p in all_products if p["competitor"] == competitor_name]
    
    # Get reviews for this competitor
    competitor_reviews = all_competitor_reviews.get(competitor_name, [])
    
    # Calculate analytics
    if competitor_reviews:
        analytics = review_generator.calculate_analytics(competitor_reviews)
    else:
        analytics = {}
    
    return {
        "name": competitor_name,
        "products": competitor_products,
        "product_count": len(competitor_products),
        "satisfaction": analytics,
        "avg_price": round(sum(p["competitor_price"] for p in competitor_products) / len(competitor_products), 2) if competitor_products else 0
    }

@app.get("/api/ai-recommendations")
def get_ai_recommendations():
    db_stats = db.get_stats()
    benchmarks = review_generator.calculate_competitor_benchmarks(all_competitor_reviews)
    products = db.get_products()
    
    recommendations = ai_engine.generate_recommendations(db_stats, benchmarks, products)
    return recommendations
