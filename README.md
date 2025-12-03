# Quannteus AI - Competitive Intelligence Platform

A full-stack e-commerce competitor analysis system with AI-powered insights and comprehensive analytics.

![Dashboard](https://img.shields.io/badge/Status-Demo-purple)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![React](https://img.shields.io/badge/React-18+-61DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-009688)

## 🚀 Features

### Executive Dashboard
- **Market Position Tracking** - Monitor your estimated market share
- **Price Competitiveness Analysis** - Compare your pricing against competitors over time
- **Category Analytics** - Visualize product distribution and inventory value by category
- **Real-time Alerts** - Track underpriced products and competitive threats

### AI-Powered Insights
- **Strategic Recommendations** - AI-generated insights based on competitive analysis
- **Price Optimization** - Identify overpriced products with detailed comparisons
- **Inventory Analysis** - Detect dormant products and optimization opportunities
- **Impact Estimation** - Quantified potential impact for each recommendation

### Competitor Intelligence
- **Multi-Competitor Tracking** - Monitor 5+ competitors simultaneously
- **Detailed Views** - Deep-dive into competitor product catalogs and pricing
- **Product Categorization** - Automatic categorization across 5 main categories
- **Price Benchmarking** - Compare prices and identify competitive gaps

### Customer Satisfaction Analytics
- **Multi-Criteria Analysis** - Track satisfaction across 5 key criteria
- **Competitor Benchmarking** - Compare your ratings against competitors
- **Market Positioning** - See your ranking in the competitive landscape
- **Review Insights** - 250+ simulated customer reviews with detailed breakdowns

### Product Analytics
- **Comprehensive Product List** - 120+ products with search and filtering
- **Category Breakdown** - Pie charts showing distribution by count and value
- **Pricing Analysis** - Average prices and ratings by category
- **Interactive Charts** - Built with Recharts for responsive visualizations

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern, fast web framework for APIs
- **Python 3.8+** - Core language
- **Pydantic** - Data validation
- **BeautifulSoup4** - Web scraping (for future real data integration)

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization library
- **Lucide React** - Icon library

## 📦 Installation

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Quick Start

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd E-Commerce
```

2. **Backend Setup**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

3. **Frontend Setup** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

4. **Or use the automated script**
```bash
chmod +x start_demo.sh
./start_demo.sh
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8001
- API Docs: http://localhost:8001/docs

## 📊 Demo Data

The system includes:
- **120+ simulated products** across 5 categories (Electronics, Fashion, Home & Kitchen, Sports, Gadgets)
- **5 tracked competitors** with detailed product catalogs
- **250+ customer reviews** with multi-criteria ratings
- **6 months** of price competitiveness data
- **AI-generated recommendations** based on competitive analysis

## 🎨 Screenshots

### Dashboard
![Dashboard](/path/to/screenshot) <!-- Add after pushing -->

### AI Insights
![AI Insights](/path/to/screenshot) <!-- Add after pushing -->

### Product Analytics
![Product Analytics](/path/to/screenshot) <!-- Add after pushing -->

## 🔑 Key Components

### Backend (`/backend`)
- `main.py` - FastAPI application and API endpoints
- `spider.py` - Web scraping logic (currently using mock data)
- `analysis.py` - Competitive analysis algorithms
- `mock_db.py` - Simulated product database
- `customer_reviews.py` - Review generation and analytics
- `ai_recommendations.py` - AI recommendation engine

### Frontend (`/frontend/src`)
- `App.jsx` - Main application component with routing
- `components/Dashboard.jsx` - Executive dashboard
- `components/AIRecommendations.jsx` - AI insights tab
- `components/ProductList.jsx` - Product analytics view
- `components/CompetitorList.jsx` - Competitor tracking
- `components/CustomerSatisfaction.jsx` - Satisfaction analytics
- `components/Analysis.jsx` - Single product analysis

## 🔄 API Endpoints

- `GET /api/dashboard-stats` - Executive dashboard metrics
- `GET /api/products` - All products with filtering
- `GET /api/product-analytics` - Category-based analytics
- `GET /api/competitors` - Tracked competitors list
- `GET /api/competitor-details/{name}` - Detailed competitor data
- `GET /api/customer-reviews` - Recent customer reviews
- `GET /api/customer-analytics` - Satisfaction metrics
- `GET /api/competitor-benchmarks` - Comparative satisfaction data
- `GET /api/ai-recommendations` - AI-generated insights
- `POST /api/analyze` - Analyze a competitor URL

## 🎯 Future Enhancements

- [ ] Real-time web scraping integration
- [ ] Historical data tracking and trends
- [ ] Email alerts for price changes
- [ ] Export reports to PDF/Excel
- [ ] Multi-user support with authentication
- [ ] Custom competitor management
- [ ] Advanced ML-based price prediction
- [ ] Integration with e-commerce platforms

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ using FastAPI and React**
