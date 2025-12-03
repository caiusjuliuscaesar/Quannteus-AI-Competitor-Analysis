import React, { useEffect, useState } from 'react';
import { Brain, Zap, TrendingUp, DollarSign, AlertTriangle, Target, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

const AIRecommendations = () => {
    const [recommendations, setRecommendations] = useState(null);
    const [expandedRec, setExpandedRec] = useState(null);

    useEffect(() => {
        fetch('http://localhost:8001/api/ai-recommendations')
            .then(res => res.json())
            .then(data => setRecommendations(data))
            .catch(err => console.error(err));
    }, []);

    if (!recommendations) return <div className="p-10 text-center">Loading AI Analysis...</div>;

    const impactColors = {
        "Critical": "text-red-500 bg-red-500/10 border-red-500",
        "High": "text-orange-500 bg-orange-500/10 border-orange-500",
        "Medium": "text-yellow-500 bg-yellow-500/10 border-yellow-500",
        "Low": "text-blue-500 bg-blue-500/10 border-blue-500"
    };

    const categoryIcons = {
        "Pricing": <DollarSign className="w-6 h-6" />,
        "Customer Experience": <Target className="w-6 h-6" />,
        "Market Strategy": <TrendingUp className="w-6 h-6" />,
        "Inventory": <AlertTriangle className="w-6 h-6" />
    };

    const toggleExpand = (idx) => {
        setExpandedRec(expandedRec === idx ? null : idx);
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
                <Brain className="w-8 h-8 text-purple-500" />
                <h2 className="text-3xl font-bold">AI-Powered Insights & Recommendations</h2>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 p-6 rounded-xl border border-purple-500/30">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-300">Total Recommendations</h3>
                        <Zap className="text-purple-500" />
                    </div>
                    <p className="text-3xl font-bold text-white">{recommendations.summary.total_recommendations}</p>
                </div>

                <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 p-6 rounded-xl border border-red-500/30">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-300">High Priority</h3>
                        <AlertTriangle className="text-red-500" />
                    </div>
                    <p className="text-3xl font-bold text-white">{recommendations.summary.high_priority}</p>
                    <p className="text-sm text-gray-400 mt-2">Require immediate attention</p>
                </div>

                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 p-6 rounded-xl border border-green-500/30">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-300">Opportunities</h3>
                        <TrendingUp className="text-green-500" />
                    </div>
                    <p className="text-3xl font-bold text-white">{recommendations.summary.opportunities_identified}</p>
                    <p className="text-sm text-gray-400 mt-2">Growth potential identified</p>
                </div>
            </div>

            {/* Recommendations List */}
            <div className="space-y-6">
                <h3 className="text-2xl font-bold">Strategic Recommendations</h3>
                {recommendations.recommendations.map((rec, idx) => (
                    <div key={idx} className={`bg-gray-800 rounded-xl border ${impactColors[rec.impact].split(' ')[2]} hover:shadow-xl transition-all`}>
                        <div className="p-6">
                            <div className="flex items-start gap-4">
                                <div className={`p-3 rounded-lg ${impactColors[rec.impact]}`}>
                                    {categoryIcons[rec.category]}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-3">
                                        <div>
                                            <span className={`text-xs font-bold uppercase tracking-wider ${impactColors[rec.impact].split(' ')[0]}`}>
                                                {rec.category}
                                            </span>
                                            <h4 className="text-xl font-bold mt-1">{rec.title}</h4>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${impactColors[rec.impact]}`}>
                                            {rec.impact} Impact
                                        </span>
                                    </div>

                                    <p className="text-gray-300 mb-4">{rec.description}</p>

                                    <div className="bg-gray-700/50 p-4 rounded-lg mb-4">
                                        <h5 className="font-bold mb-2 flex items-center gap-2">
                                            <ArrowRight className="w-4 h-4 text-blue-400" />
                                            Action Items:
                                        </h5>
                                        <ul className="space-y-1">
                                            {rec.action_items.map((action, actionIdx) => (
                                                <li key={actionIdx} className="text-sm text-gray-300 flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                                                    {action}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-green-400">
                                            <TrendingUp className="w-4 h-4" />
                                            <span className="font-bold text-sm">Estimated Impact: {rec.estimated_revenue_impact}</span>
                                        </div>

                                        {rec.products && rec.products.length > 0 && (
                                            <button
                                                onClick={() => toggleExpand(idx)}
                                                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                                            >
                                                View {rec.products.length} Products
                                                {expandedRec === idx ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Expandable Product List */}
                        {expandedRec === idx && rec.products && (
                            <div className="border-t border-gray-700 p-6 bg-gray-900/50">
                                <h5 className="font-bold mb-4">Affected Products ({rec.products.length})</h5>
                                <div className="bg-gray-800/50 rounded-lg overflow-hidden">
                                    <table className="w-full text-sm">
                                        <thead className="bg-gray-900/50">
                                            <tr>
                                                <th className="p-3 text-left">Product</th>
                                                <th className="p-3 text-left">Category</th>
                                                <th className="p-3 text-right">Their Price</th>
                                                <th className="p-3 text-right">Our Price</th>
                                                <th className="p-3 text-right">Difference</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-700">
                                            {rec.products.map((product, pIdx) => {
                                                const diff = product.my_price - product.competitor_price;
                                                return (
                                                    <tr key={pIdx} className="hover:bg-gray-700/30">
                                                        <td className="p-3">{product.title}</td>
                                                        <td className="p-3 text-gray-400">{product.category}</td>
                                                        <td className="p-3 text-right">${product.competitor_price}</td>
                                                        <td className="p-3 text-right font-bold">${product.my_price}</td>
                                                        <td className={`p-3 text-right font-bold ${diff > 0 ? 'text-red-500' : 'text-green-500'}`}>
                                                            {diff > 0 ? '+' : ''}${diff.toFixed(2)}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* AI Disclaimer */}
            <div className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-lg text-sm text-gray-400">
                <p><strong className="text-blue-400">AI Analysis:</strong> These recommendations are generated by analyzing your competitive data, pricing strategies, customer satisfaction metrics, and market position. Regular review and action on these insights can significantly improve your competitive advantage.</p>
            </div>
        </div>
    );
};

export default AIRecommendations;
