import random
import time
from typing import Dict, Any

class Spider:
    def __init__(self):
        self.headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
        }

    def scrape(self, url: str) -> Dict[str, Any]:
        """
        Scrapes data from a URL. 
        If it's an Amazon URL, returns simulated rich data to avoid CAPTCHAs during demo.
        Otherwise, attempts a basic fetch (placeholder for real scraping).
        """
        if "amazon" in url.lower():
            return self._simulate_amazon_data(url)
        else:
            return self._scrape_generic(url)

    def _simulate_amazon_data(self, url: str) -> Dict[str, Any]:
        """
        Returns mock data for Amazon to ensure a smooth demo.
        """
        # Simulate network delay for realism
        time.sleep(1.5)
        
        # Randomize slightly to make it feel live
        price = random.uniform(15.0, 50.0)
        rating = random.uniform(3.5, 5.0)
        reviews = random.randint(50, 5000)
        
        return {
            "platform": "Amazon",
            "url": url,
            "title": "Premium Wireless Headphones with Noise Cancelling - 30H Playtime",
            "price": round(price, 2),
            "currency": "USD",
            "rating": round(rating, 1),
            "review_count": reviews,
            "availability": "In Stock",
            "category": "Electronics",
            "features": [
                "Active Noise Cancelling",
                "30-Hour Battery Life",
                "Bluetooth 5.0",
                "Fast Charging"
            ],
            "images": [
                "https://placehold.co/400x400?text=Headphones+Image"
            ]
        }

    def _scrape_generic(self, url: str) -> Dict[str, Any]:
        # Placeholder for real scraping logic using requests/bs4
        # For the demo, we focus on the Amazon simulation
        return {
            "platform": "Generic",
            "url": url,
            "title": "Generic Product Title",
            "price": 0.00,
            "currency": "USD",
            "category": "Uncategorized",
            "error": "Generic scraping not fully implemented for demo"
        }
