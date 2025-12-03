import React, { useEffect, useState } from 'react';
import { ExternalLink, MoreVertical, Trash2, PauseCircle, Eye, X, Package, Star, DollarSign } from 'lucide-react';

const CompetitorList = () => {
    const [competitors, setCompetitors] = useState([]);
    const [openMenuId, setOpenMenuId] = useState(null);
    const [selectedCompetitor, setSelectedCompetitor] = useState(null);
    const [competitorDetails, setCompetitorDetails] = useState(null);

    useEffect(() => {
        fetch('http://localhost:8001/api/competitors')
            .then(res => res.json())
            .then(data => setCompetitors(data))
            .catch(err => console.error(err));
    }, []);

    const toggleMenu = (id) => {
        setOpenMenuId(openMenuId === id ? null : id);
    };

    const handleViewDetails = async (name) => {
        setOpenMenuId(null);
        setSelectedCompetitor(name);

        // Fetch detailed data
        try {
            const response = await fetch(`http://localhost:8001/api/competitor-details/${encodeURIComponent(name)}`);
            const data = await response.json();
            setCompetitorDetails(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAction = (action, name) => {
        alert(`${action} action triggered for ${name}`);
        setOpenMenuId(null);
    };

    const closeModal = () => {
        setSelectedCompetitor(null);
        setCompetitorDetails(null);
    };

    return (
        <div onClick={() => setOpenMenuId(null)}>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">Tracked Competitors</h2>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                    + Add Competitor
                </button>
            </div>

            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-visible">
                <table className="w-full text-left">
                    <thead className="bg-gray-900/50 text-gray-400 uppercase text-xs font-bold tracking-wider">
                        <tr>
                            <th className="p-6">Competitor Name</th>
                            <th className="p-6">Category</th>
                            <th className="p-6">Status</th>
                            <th className="p-6">Products Tracked</th>
                            <th className="p-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {competitors.map((comp) => (
                            <tr key={comp.id} className="hover:bg-gray-700/50 transition-colors relative">
                                <td className="p-6 font-medium text-white">{comp.name}</td>
                                <td className="p-6 text-gray-300">{comp.category}</td>
                                <td className="p-6">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${comp.status === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-gray-600/20 text-gray-400'}`}>
                                        {comp.status}
                                    </span>
                                </td>
                                <td className="p-6 text-gray-300">{comp.products}</td>
                                <td className="p-6 text-right relative">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); toggleMenu(comp.id); }}
                                        className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-600 transition-colors"
                                    >
                                        <MoreVertical className="w-5 h-5" />
                                    </button>

                                    {openMenuId === comp.id && (
                                        <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-xl border border-gray-700 z-50 overflow-hidden">
                                            <button
                                                onClick={() => handleViewDetails(comp.name)}
                                                className="w-full text-left px-4 py-3 hover:bg-gray-700 flex items-center gap-2 text-sm text-gray-200"
                                            >
                                                <Eye className="w-4 h-4" /> View Details
                                            </button>
                                            <button
                                                onClick={() => handleAction('Pause Tracking', comp.name)}
                                                className="w-full text-left px-4 py-3 hover:bg-gray-700 flex items-center gap-2 text-sm text-gray-200"
                                            >
                                                <PauseCircle className="w-4 h-4" /> Pause Tracking
                                            </button>
                                            <button
                                                onClick={() => handleAction('Delete', comp.name)}
                                                className="w-full text-left px-4 py-3 hover:bg-gray-700 flex items-center gap-2 text-sm text-red-400 hover:text-red-300"
                                            >
                                                <Trash2 className="w-4 h-4" /> Delete
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {selectedCompetitor && competitorDetails && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={closeModal}>
                    <div className="bg-gray-800 rounded-xl border border-gray-700 max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-gray-800 z-10">
                            <h2 className="text-2xl font-bold">{selectedCompetitor}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Summary Cards */}
                            <div className="grid grid-cols-3 gap-4">
                                <div className="bg-gray-700/50 p-4 rounded-lg">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Package className="w-4 h-4 text-blue-400" />
                                        <span className="text-sm text-gray-400">Products</span>
                                    </div>
                                    <p className="text-2xl font-bold">{competitorDetails.product_count}</p>
                                </div>
                                <div className="bg-gray-700/50 p-4 rounded-lg">
                                    <div className="flex items-center gap-2 mb-2">
                                        <DollarSign className="w-4 h-4 text-green-400" />
                                        <span className="text-sm text-gray-400">Avg Price</span>
                                    </div>
                                    <p className="text-2xl font-bold">${competitorDetails.avg_price}</p>
                                </div>
                                <div className="bg-gray-700/50 p-4 rounded-lg">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Star className="w-4 h-4 text-yellow-400" />
                                        <span className="text-sm text-gray-400">Satisfaction</span>
                                    </div>
                                    <p className="text-2xl font-bold">{competitorDetails.satisfaction.overall_satisfaction || 'N/A'}</p>
                                </div>
                            </div>

                            {/* Products List */}
                            <div>
                                <h3 className="text-lg font-bold mb-4">Their Products ({competitorDetails.products.length})</h3>
                                <div className="bg-gray-700/30 rounded-lg overflow-hidden">
                                    <table className="w-full text-sm">
                                        <thead className="bg-gray-900/50">
                                            <tr>
                                                <th className="p-3 text-left">Product</th>
                                                <th className="p-3 text-left">Category</th>
                                                <th className="p-3 text-right">Their Price</th>
                                                <th className="p-3 text-right">Our Price</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-700">
                                            {competitorDetails.products.slice(0, 10).map((product) => (
                                                <tr key={product.id} className="hover:bg-gray-700/30">
                                                    <td className="p-3">{product.title}</td>
                                                    <td className="p-3 text-gray-400">{product.category}</td>
                                                    <td className="p-3 text-right font-bold">${product.competitor_price}</td>
                                                    <td className={`p-3 text-right font-bold ${product.my_price < product.competitor_price ? 'text-green-500' : 'text-red-500'}`}>
                                                        ${product.my_price}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CompetitorList;
