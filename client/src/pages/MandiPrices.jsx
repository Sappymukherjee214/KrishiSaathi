import React, { useState, useEffect } from 'react';
import { IndianRupee, TrendingUp, Filter, MapPin } from 'lucide-react';
import { fetchMandiPrices } from '../api';

const MandiPrices = () => {
    const [prices, setPrices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [state, setState] = useState('Haryana');

    useEffect(() => {
        setLoading(true);
        fetchMandiPrices(state, 'Gurgaon')
            .then(res => setPrices(res.data))
            .catch(() => setPrices([]))
            .finally(() => setLoading(false));
    }, [state]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-forest">Mandi Market Watch</h1>
                    <p className="text-gray-500">Live commodity prices across regional markets.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Filter size={18} className="text-gray-400" />
                    <select
                        className="bg-white border text-sm rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-meadow"
                        onChange={(e) => setState(e.target.value)}
                    >
                        <option value="Haryana">Haryana</option>
                        <option value="Punjab">Punjab</option>
                        <option value="Rajasthan">Rajasthan</option>
                        <option value="Delhi">Delhi</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <TrendingUp className="animate-bounce text-sapling" size={48} />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {prices.map((item, idx) => (
                        <div key={idx} className="card hover:shadow-md transition-shadow group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="bg-gray-100 w-10 h-10 rounded-lg flex items-center justify-center text-forest group-hover:bg-meadow group-hover:text-white transition-colors">
                                    <IndianRupee size={20} />
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Arrival Date</p>
                                    <p className="text-xs font-semibold">{item.arrival_date || 'N/A'}</p>
                                </div>
                            </div>

                            <h3 className="text-lg font-bold text-gray-800">{item.commodity}</h3>
                            <p className="text-sm text-gray-500 flex items-center gap-1 mb-6">
                                <MapPin size={14} /> {item.market}
                            </p>

                            <div className="bg-gray-50 rounded-xl p-4 flex justify-between items-center">
                                <div>
                                    <p className="text-[10px] text-gray-400 uppercase font-bold">Modal Price</p>
                                    <p className="text-xl font-black text-meadow">₹{item.modal_price}</p>
                                </div>
                                <div className="text-right border-l pl-4 border-gray-200">
                                    <p className="text-[10px] text-gray-400 uppercase font-bold">Range</p>
                                    <p className="text-xs font-medium text-gray-600">₹{item.min_price} - ₹{item.max_price}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && prices.length === 0 && (
                <div className="text-center py-20 card">
                    <p className="text-gray-500">No price data available for {state} currently.</p>
                </div>
            )}
        </div>
    );
};

export default MandiPrices;
