import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Thermometer, Wind, Droplets, ArrowUpRight, Leaf, MessageSquare, Users, BarChart2 } from 'lucide-react';
import { fetchWeather, fetchMandiPrices } from '../api';

const Dashboard = () => {
    const [weather, setWeather] = useState(null);
    const [mandi, setMandi] = useState([]);
    const [city, setCity] = useState('New Delhi');

    useEffect(() => {
        fetchWeather(city).then(res => setWeather(res.data));
        fetchMandiPrices('Haryana', 'Gurgaon').then(res => setMandi(res.data.slice(0, 3)));
    }, [city]);

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-grow">
                    <h1 className="text-3xl font-bold text-forest">Ghar Ki Kheti, Digital Mod Pe</h1>
                    <p className="text-gray-600">Overview of your farming environment today.</p>
                </div>
                <div className="hidden lg:block w-48 h-20 rounded-2xl overflow-hidden border border-white/20 shadow-inner">
                    <img src="/assets/images/banner.png" className="w-full h-full object-cover" />
                </div>
                <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm border border-gray-100">
                    <input
                        type="text"
                        placeholder="Search City..."
                        className="outline-none text-sm w-32"
                        onKeyDown={(e) => e.key === 'Enter' && setCity(e.currentTarget.value)}
                    />
                    <Cloud className="text-earth w-4 h-4 ml-2" />
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Weather Card */}
                <div className="md:col-span-2 card bg-gradient-to-br from-earth to-meadow text-white border-none">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="opacity-90">Current Weather in {city}</p>
                            <h2 className="text-6xl font-black mt-2">{weather?.main?.temp}°C</h2>
                            <p className="mt-4 capitalize text-lg">{weather?.weather?.[0]?.description}</p>
                        </div>
                        <Cloud size={80} className="opacity-20 translate-y-4" />
                    </div>
                    <div className="grid grid-cols-3 mt-8 pt-6 border-t border-white/10">
                        <div className="flex items-center gap-2">
                            <Droplets size={16} />
                            <span>{weather?.main?.humidity}% Humidity</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Wind size={16} />
                            <span>12km/h Wind</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Thermometer size={16} />
                            <span>Feels 30°C</span>
                        </div>
                    </div>
                </div>

                {/* Mandi Quick View */}
                <div className="card">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-forest">Mandi Today</h3>
                        <ArrowUpRight className="text-gray-400 w-4 h-4" />
                    </div>
                    <div className="space-y-4">
                        {mandi.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-gray-50">
                                <div>
                                    <p className="font-semibold text-sm">{item.commodity}</p>
                                    <p className="text-xs text-gray-500">{item.market}</p>
                                </div>
                                <p className="font-bold text-meadow">₹{item.modal_price}/q</p>
                            </div>
                        ))}
                        {mandi.length === 0 && <p className="text-center text-gray-400 text-sm py-4">Loading prices...</p>}
                    </div>
                    <Link to="/mandi" className="block w-full mt-6 text-center text-sm font-semibold text-earth hover:text-forest transition-colors">
                        View All Markets
                    </Link>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link to="/crops" className="card text-center hover:border-earth cursor-pointer transition-all hover:scale-105 block">
                    <div className="bg-sapling/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Leaf className="text-earth" />
                    </div>
                    <p className="font-semibold text-sm">Crop Guide</p>
                </Link>
                <Link to="/ai" className="card text-center hover:border-earth cursor-pointer transition-all hover:scale-105 block">
                    <div className="bg-harvest/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <MessageSquare className="text-amber-600" />
                    </div>
                    <p className="font-semibold text-sm">Ask Expert</p>
                </Link>
                <Link to="/community" className="card text-center hover:border-earth cursor-pointer transition-all hover:scale-105 block">
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Users className="text-blue-600" />
                    </div>
                    <p className="font-semibold text-sm">Community</p>
                </Link>
                <Link to="/mandi" className="card text-center hover:border-earth cursor-pointer transition-all hover:scale-105 block">
                    <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <BarChart2 className="text-purple-600" />
                    </div>
                    <p className="font-semibold text-sm">Price Trends</p>
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
