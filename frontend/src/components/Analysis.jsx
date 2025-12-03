import React, { useState } from 'react';
import { Search, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';

const Analysis = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleAnalyze = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);

        try {
            const response = await fetch('http://localhost:8001/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url, my_price: 19.99 }) // Mock my_price
            });
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error("Analysis failed", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Competitor Analysis</h2>

            {/* Search Bar */}
            <form onSubmit={handleAnalyze} className="relative mb-12">
                <div className="flex items-center bg-gray-800 rounded-full border border-gray-700 p-2 shadow-xl focus-within:border-blue-500 transition-colors">
                    <Search className="ml-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Paste competitor product URL (try an Amazon link for demo)..."
                        className="flex-1 bg-transparent border-none focus:ring-0 text-white px-4 py-2 outline-none"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                        {loading ? 'Analyzing...' : 'Analyze'}
                        {!loading && <ArrowRight className="ml-2 w-4 h-4" />}
                    </button>
                </div>
            </form>

            {/* Results */}
            {result && (
                <div className="space-y-8 animate-fade-in">
                    {/* Product Header */}
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex gap-6">
                        {result.product.images && result.product.images[0] && (
                            <img src={result.product.images[0]} alt="Product" className="w-32 h-32 object-cover rounded-lg bg-gray-700" />
                        )}
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    {result.product.platform}
                                </span>
                                <span className="bg-purple-500/20 text-purple-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    {result.product.category || 'Uncategorized'}
                                </span>
                                <span className="text-gray-400 text-sm">Market Score: {result.market_score}/100</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">{result.product.title}</h3>
                            <div className="text-3xl font-bold text-white">${result.product.price}</div>
                        </div>
                    </div>

                    {/* Strategies */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {result.strategies.map((strategy, idx) => (
                            <div key={idx} className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors cursor-default group">
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`p-3 rounded-lg ${strategy.impact === 'Critical' ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'}`}>
                                        {strategy.impact === 'Critical' ? <AlertCircle /> : <CheckCircle />}
                                    </div>
                                    <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">{strategy.type}</span>
                                </div>
                                <h4 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors">{strategy.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{strategy.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Analysis;
