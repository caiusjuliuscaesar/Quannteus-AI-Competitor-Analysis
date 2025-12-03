import React, { useEffect, useState } from 'react';
import { TrendingUp, Users, DollarSign, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [analytics, setAnalytics] = useState(null);

    useEffect(() => {
        fetch('http://localhost:8001/api/dashboard-stats')
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error(err));

        fetch('http://localhost:8001/api/product-analytics')
            .then(res => res.json())
            .then(data => setAnalytics(data))
            .catch(err => console.error(err));
    }, []);

    if (!stats || !analytics) return <div className="p-10 text-center">Loading...</div>;

    // Realistic data: Price competitiveness over time
    const priceData = [
        { month: 'Jan', ourAvgPrice: 85, competitorAvgPrice: 90, priceAdvantage: 5.6 },
        { month: 'Feb', ourAvgPrice: 82, competitorAvgPrice: 88, priceAdvantage: 6.8 },
        { month: 'Mar', ourAvgPrice: 80, competitorAvgPrice: 87, priceAdvantage: 8.0 },
        { month: 'Apr', ourAvgPrice: 83, competitorAvgPrice: 89, priceAdvantage: 6.7 },
        { month: 'May', ourAvgPrice: 81, competitorAvgPrice: 86, priceAdvantage: 5.8 },
        { month: 'Jun', ourAvgPrice: 79, competitorAvgPrice: 85, priceAdvantage: 7.1 }
    ];

    // Transform analytics data for pie charts
    const categoryCountData = analytics.by_category.map(cat => ({
        category: cat.category,
        count: cat.item_count
    }));

    const categoryValueData = analytics.by_category.map(cat => ({
        category: cat.category,
        value: cat.total_value
    }));

    // Colors for pie charts
    const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold mb-6">Executive Dashboard</h2>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Market Position</h3>
                        <TrendingUp className="text-green-500" />
                    </div>
                    <p className="text-3xl font-bold">{stats.market_share}%</p>
                    <p className="text-sm text-gray-500 mt-2">Estimated share</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Competitors Tracked</h3>
                        <Users className="text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold">{stats.competitors_tracked}</p>
                    <p className="text-sm text-gray-500 mt-2">Active monitoring</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Price Position</h3>
                        <DollarSign className="text-yellow-500" />
                    </div>
                    <p className="text-3xl font-bold">{stats.price_position}</p>
                    <p className="text-sm text-gray-500 mt-2">vs market avg</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Price Alerts</h3>
                        <AlertCircle className="text-red-500" />
                    </div>
                    <p className="text-3xl font-bold">{stats.alerts}</p>
                    <p className="text-sm text-gray-500 mt-2">Products underpriced</p>
                </div>
            </div>

            {/* Price Competitiveness Chart */}
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-bold mb-6">Price Competitiveness Trend</h3>
                <p className="text-sm text-gray-400 mb-4">Average pricing comparison vs competitors (lower is better for customers)</p>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={priceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="month" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" label={{ value: 'Avg Price ($)', angle: -90, position: 'insideLeft', fill: '#9CA3AF' }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                                formatter={(value) => `$${value}`}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="ourAvgPrice" stroke="#3B82F6" name="Our Avg Price" strokeWidth={2} dot={{ r: 4 }} />
                            <Line type="monotone" dataKey="competitorAvgPrice" stroke="#EF4444" name="Competitor Avg Price" strokeWidth={2} dot={{ r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Category Distribution Pie Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Product Count by Category */}
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold mb-6">Products by Category</h3>
                    <p className="text-sm text-gray-400 mb-4">Distribution of product count across categories</p>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryCountData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ category, count, percent }) => `${category}: ${count} (${(percent * 100).toFixed(0)}%)`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="count"
                                >
                                    {categoryCountData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                                    formatter={(value, name, props) => [`${value} products`, props.payload.category]}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Total Value by Category */}
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold mb-6">Inventory Value by Category</h3>
                    <p className="text-sm text-gray-400 mb-4">Total inventory value distribution</p>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryValueData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ category, value, percent }) => `${category}: $${value.toFixed(0)} (${(percent * 100).toFixed(0)}%)`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {categoryValueData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                                    formatter={(value, name, props) => [`$${value.toFixed(2)}`, props.payload.category]}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
