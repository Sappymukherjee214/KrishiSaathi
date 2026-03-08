import React, { useState } from 'react';
import { Search, Sprout, Droplets, X, CheckCircle2, ChevronRight, Info, Filter } from 'lucide-react';
import cropsData from '../data/crops';

const categories = ["All", ...new Set(cropsData.map(c => c.category))];

const CropIntelligence = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedCrop, setSelectedCrop] = useState(null);

    const filteredCrops = cropsData.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center max-w-4xl mx-auto space-y-6">
                <h1 className="text-4xl font-black text-forest">Crop Intelligence Library</h1>
                <p className="text-gray-500 text-lg">Detailed insights into {cropsData.length} varieties, soil needs, and farming schedules.</p>

                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative group flex-grow">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-earth transition-colors" size={20} />
                        <input
                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-gray-100 shadow-sm outline-none focus:ring-2 focus:ring-earth/20 transition-all"
                            placeholder="Search crop name (e.g. Wheat, Tomato...)"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-2xl border border-gray-100 shadow-sm overflow-x-auto max-w-full no-scrollbar">
                        <Filter className="text-gray-400 shrink-0" size={18} />
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${selectedCategory === cat
                                        ? 'bg-earth text-white shadow-md'
                                        : 'text-gray-500 hover:bg-gray-50'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCrops.map((crop, idx) => (
                    <div key={idx} className="card p-0 overflow-hidden hover:shadow-xl transition-all group">
                        <div className="relative h-48 overflow-hidden">
                            <img src={crop.img} alt={crop.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-forest uppercase">
                                {crop.season}
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">{crop.name}</h3>
                                <p className="text-sm text-earth font-medium">Variety: {crop.variety}</p>
                            </div>
                            <p className="text-sm text-gray-500 line-clamp-2">{crop.desc}</p>

                            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-50">
                                <div className="flex items-center gap-2 text-[10px] text-gray-400">
                                    <Sprout size={14} className="text-sapling" />
                                    <span>{crop.soil}</span>
                                </div>
                                <div className="flex items-center gap-2 text-[10px] text-gray-400">
                                    <Droplets size={14} className="text-blue-400" />
                                    <span>{crop.water} Water</span>
                                </div>
                            </div>

                            <button
                                onClick={() => setSelectedCrop(crop)}
                                className="w-full py-2 bg-gray-50 text-xs font-bold text-forest rounded-lg hover:bg-sapling/10 transition-colors border hover:border-sapling"
                            >
                                View Cultivation Guide
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {selectedCrop && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                        <div className="relative h-48">
                            <img src={selectedCrop.img} className="w-full h-full object-cover" />
                            <button
                                onClick={() => setSelectedCrop(null)}
                                className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                            >
                                <X size={20} />
                            </button>
                            <div className="absolute bottom-6 left-6 text-white">
                                <h2 className="text-3xl font-black drop-shadow-lg">{selectedCrop.name}</h2>
                                <p className="flex items-center gap-2 font-semibold drop-shadow-lg opacity-90">
                                    <CheckCircle2 size={16} className="text-sapling" /> {selectedCrop.variety} Variety
                                </p>
                            </div>
                        </div>

                        <div className="p-8 grid md:grid-cols-2 gap-8 max-h-[60vh] overflow-y-auto">
                            <div>
                                <h4 className="font-bold text-forest uppercase text-[10px] tracking-widest mb-4">Cultivation Steps</h4>
                                <ul className="space-y-3">
                                    {selectedCrop.guide.steps.map((step, i) => (
                                        <li key={i} className="flex gap-3 text-sm text-gray-600">
                                            <ChevronRight size={16} className="text-earth shrink-0" />
                                            {step}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
                                    <h4 className="flex items-center gap-2 font-bold text-amber-800 text-[10px] uppercase tracking-widest mb-3">
                                        <Info size={14} /> Expert Warnings
                                    </h4>
                                    <ul className="space-y-2">
                                        {selectedCrop.guide.warnings.map((warn, i) => (
                                            <li key={i} className="text-xs text-amber-900 list-disc list-inside leading-relaxed">
                                                {warn}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-gray-50 rounded-2xl p-5">
                                    <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-tighter">
                                        <span>Optimal Soil</span>
                                        <span className="text-forest">{selectedCrop.soil}</span>
                                    </div>
                                    <div className="h-px bg-gray-200 my-3" />
                                    <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-tighter">
                                        <span>Water Need</span>
                                        <span className="text-blue-500">{selectedCrop.water}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CropIntelligence;
