import React, { useEffect, useState } from 'react';
import { Package, Search, DollarSign, Star, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [analytics, setAnalytics] = useState(null);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        fetch('http://localhost:8001/api/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error(err));

        fetch('http://localhost:8001/api/product-analytics')
            .then(res => res.json())
            .then(data => setAnalytics(data))
            .catch(err => console.error(err));
    }, []);

    const filteredProducts = products.filter(p =>
        p.title.toLowerCase().includes(filter.toLowerCase()) ||
        p.category.toLowerCase().includes(filter.toLowerCase()) ||
        p.competitor.toLowerCase().includes(filter.toLowerCase())
    );

    const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

    if (!analytics) return <div className="p-10 text-center">Loading...</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">All Tracked Products ({products.length})</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-blue-500"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                </div>
            </div>

            {/* Analytics Overview */}
            <div className="grid grid-cols-3 gap-6">
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Total Products</h3>
                        <Package className="text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold">{analytics.total_products}</p>
                </div>
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Total Inventory Value</h3>
                        <DollarSign className="text-green-500" />
                    </div>
                    <p className="text-3xl font-bold">${analytics.total_value.toLocaleString()}</p>
                </div>
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400">Categories</h3>
                        <TrendingUp className="text-purple-500" />
                    </div>
                    <p className="text-3xl font-bold">{analytics.by_category.length}</p>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-2 gap-6">
                {/* Value by Category */}
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold mb-6">Inventory Value by Category</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={analytics.by_category}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ category, total_value }) => `${category}: $${total_value.toFixed(0)}`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="total_value"
                                >
                                    {analytics.by_category.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Items by Category */}
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold mb-6">Product Count by Category</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={analytics.by_category}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ category, item_count }) => `${category}: ${item_count}`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="item_count"
                                >
                                    {analytics.by_category.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Average Price by Category */}
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold mb-6">Average Price by Category</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={analytics.by_category}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis dataKey="category" stroke="#9CA3AF" angle={-45} textAnchor="end" height={100} />
                                <YAxis stroke="#9CA3AF" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                                    formatter={(value) => [`$${value.toFixed(2)}`, "Avg Price"]}
                                />
                                <Bar dataKey="avg_price" fill="#10B981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Satisfaction by Category */}
                <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold mb-6">Average Rating by Category</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={analytics.by_category}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis dataKey="category" stroke="#9CA3AF" angle={-45} textAnchor="end" height={100} />
                                <YAxis stroke="#9CA3AF" domain={[0, 5]} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                                    formatter={(value) => [`${value.toFixed(2)}/5.0`, "Avg Rating"]}
                                />
                                <Bar dataKey="avg_rating" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <div className="p-4 bg-gray-900/50 border-b border-gray-700">
                    <h3 className="text-lg font-bold">Product Inventory ({filteredProducts.length})</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-900/50 text-gray-400 uppercase text-xs font-bold tracking-wider">
                            <tr>
                                <th className="p-6">Product</th>
                                <th className="p-6">Category</th>
                                <th className="p-6">Competitor</th>
                                <th className="p-6">Their Price</th>
                                <th className="p-6">My Price</th>
                                <th className="p-6">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {filteredProducts.map((p) => (
                                <tr key={p.id} className="hover:bg-gray-700/50 transition-colors">
                                    <td className="p-6 font-medium text-white">{p.title}</td>
                                    <td className="p-6 text-gray-300">{p.category}</td>
                                    <td className="p-6 text-gray-300">{p.competitor}</td>
                                    <td className="p-6 text-white font-bold">${p.competitor_price}</td>
                                    <td className={`p-6 font-bold ${p.my_price < p.competitor_price ? 'text-green-500' : 'text-red-500'}`}>
                                        ${p.my_price}
                                    </td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${p.status === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-gray-600/20 text-gray-400'}`}>
                                            {p.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductList;
