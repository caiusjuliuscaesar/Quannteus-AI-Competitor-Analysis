import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Analysis from './components/Analysis';
import CompetitorList from './components/CompetitorList';
import ProductList from './components/ProductList';
import CustomerSatisfaction from './components/CustomerSatisfaction';
import AIRecommendations from './components/AIRecommendations';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      {/* Sidebar */}
      <div className="flex">
        <aside className="w-64 bg-gray-800 min-h-screen p-6 flex flex-col">
          <h1 className="text-2xl font-bold text-purple-500 mb-2">Quannteus AI</h1>
          <p className="text-xs text-gray-500 mb-8">Competitive Intelligence Platform</p>
          <nav className="space-y-4">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === 'ai' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}
            >
              🤖 AI Insights
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab('analysis')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === 'analysis' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}
            >
              Competitor Analysis
            </button>
            <button
              onClick={() => setActiveTab('competitors')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === 'competitors' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}
            >
              Tracked Competitors
            </button>
            <button
              onClick={() => setActiveTab('satisfaction')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === 'satisfaction' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}
            >
              Customer Satisfaction
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'ai' && <AIRecommendations />}
          {activeTab === 'products' && <ProductList />}
          {activeTab === 'analysis' && <Analysis />}
          {activeTab === 'competitors' && <CompetitorList />}
          {activeTab === 'satisfaction' && <CustomerSatisfaction />}
        </main>
      </div>
    </div>
  );
}

export default App;
