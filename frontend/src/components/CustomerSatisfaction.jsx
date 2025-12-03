import React, { useEffect, useState } from 'react';
import { Star, TrendingUp, MessageSquare, ThumbsUp, Package, Truck, HeadphonesIcon, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const CustomerSatisfaction = () => {
    const [analytics, setAnalytics] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [benchmarks, setBenchmarks] = useState(null);

    useEffect(() => {
        fetch('http://localhost:8001/api/customer-analytics')
            .then(res => res.json())
            .then(data => setAnalytics(data))
            .catch(err => console.error(err));

        fetch('http://localhost:8001/api/customer-reviews')
            .then(res => res.json())
            .then(data => setReviews(data.slice(0, 10))) // Show recent 10
            .catch(err => console.error(err));

        fetch('http://localhost:8001/api/competitor-benchmarks')
            .then(res => res.json())
            .then(data => setBenchmarks(data))
            .catch(err => console.error(err));
    }, []);

    if (!analytics || !benchmarks) return <div className="p-10 text-center">Loading...</div>;

    const categoryIcons = {
        product_quality: <Package className="w-5 h-5" />,
        dealer_service: <HeadphonesIcon className="w-5 h-5" />,
        availability: <Truck className="w-5 h-5" />,
        post_sales: <ThumbsUp className="w-5 h-5" />,
        description_accuracy: <FileText className="w-5 h-5" />
    };

    const chartData = Object.entries(analytics.category_scores).map(([key, value]) => ({
        name: value.name,
        score: value.average
    }));

    const pieData = Object.entries(analytics.rating_distribution).map(([rating, count]) => ({
        name: `${rating} Stars`,
        value: count
    }));

    const COLORS = ['#EF4444', '#F97316', '#F59E0B', '#84CC16', '#22C55E'];

    // Competitor comparison data
    const competitorComparisonData = Object.values(benchmarks).map(comp => ({
        name: comp.name,
        score: comp.overall_score,
        rank: comp.rank
    })).sort((a, b) => a.rank - b.rank);

    const ourRank = benchmarks["Our Store"]?.rank || 0;

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold mb-6">Customer Satisfaction Analytics</h2>

            {/* Benchmarking Alert */}
            <div className={`p-4 rounded-lg border ${ourRank === 1 ? 'bg-green-500/10 border-green-500' : ourRank <= 3 ? 'bg-blue-500/10 border-blue-500' : 'bg-yellow-500/10 border-yellow-500'}`}>
                <div className="flex items-center gap-3">
                    <TrendingUp className={`w-6 h-6 ${ourRank === 1 ? 'text-green-500' : ourRank <= 3 ? 'text-blue-500' : 'text-yellow-500'}`} />
                    <div>
                        <p className="font-bold">Market Position: #{ourRank} out of {Object.keys(benchmarks).length} competitors</p>
                        <p className="text-sm text-gray-400">
                            {ourRank === 1 ? 'Leading the market in customer satisfaction!' :
                                ourRank <= 3 ? 'Strong competitive position' :
                                    'Opportunity to improve customer satisfaction'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Total Reviews</h3>
                        <MessageSquare className="text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold text-white">{analytics.total_reviews}</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Overall Satisfaction</h3>
                        <Star className="text-yellow-500" />
                    </div>
                    <p className="text-3xl font-bold text-white">{analytics.overall_satisfaction}/5.0</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Satisfaction Rate</h3>
                        <TrendingUp className="text-green-500" />
                    </div>
                    <p className="text-3xl font-bold text-white">{analytics.satisfaction_rate}%</p>
                    <p className="text-sm text-gray-500 mt-2">4-5 star reviews</p>
                </div>
            </div>

            {/* Competitor Benchmarking */}
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-bold mb-6">Competitive Benchmarking</h3>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={competitorComparisonData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="name" stroke="#9CA3AF" angle={-45} textAnchor="end" height={100} />
                            <YAxis stroke="#9CA3AF" domain={[0, 5]} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                                formatter={(value) => [value.toFixed(2), "Score"]}
                            />
                            <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                                {competitorComparisonData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.name === "Our Store" ? "#3B82F6" : "#6B7280"} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 text-sm text-gray-400">
                    * Blue bar represents Our Store. Gray bars represent competitors.
                </div>
            </div>

            {/* Category Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold mb-6">Our Performance by Category</h3>
                    <div className="space-y-4">
                        {Object.entries(analytics.category_scores).map(([key, value]) => (
                            <div key={key}>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-blue-400">{categoryIcons[key]}</span>
                                        <span className="text-sm font-medium">{value.name}</span>
                                    </div>
                                    <span className="text-sm font-bold">{value.average}/5.0</span>
                                </div>
                                <div className="w-full bg-gray-700 rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full ${value.average >= 4 ? 'bg-green-500' : value.average >= 3 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                        style={{ width: `${(value.average / 5) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold mb-6">Rating Distribution</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Recent Reviews */}
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-xl font-bold mb-6">Recent Customer Feedback</h3>
                <div className="space-y-4">
                    {reviews.map((review) => (
                        <div key={review.id} className="bg-gray-700/50 p-4 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-medium">{review.customer_name}</span>
                                <span className="text-sm text-gray-400">{review.date}</span>
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < Math.round(review.overall_rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-400">{review.overall_rating}/5.0</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <div><span className="text-gray-400">Product:</span> {review.comments.product_quality}</div>
                                <div><span className="text-gray-400">Service:</span> {review.comments.dealer_service}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CustomerSatisfaction;
