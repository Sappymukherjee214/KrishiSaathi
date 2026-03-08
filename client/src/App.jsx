import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home, Cloud, BarChart2, Users, MessageSquare, Menu, X, Leaf } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import CropIntelligence from './pages/CropIntelligence';
import MandiPrices from './pages/MandiPrices';
import Community from './pages/Community';
import AIChatbot from './pages/AIChatbot';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Navigation */}
        <nav className="bg-forest text-white shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <Link to="/" className="flex items-center space-x-2">
                <Leaf className="text-sapling" />
                <span className="text-xl font-bold tracking-tight">KrishiSaathi</span>
              </Link>

              {/* Desktop Menu */}
              <div className="hidden md:flex space-x-8">
                <Link to="/" className="hover:text-sapling transition-colors">Home</Link>
                <Link to="/crops" className="hover:text-sapling transition-colors">Crops</Link>
                <Link to="/mandi" className="hover:text-sapling transition-colors">Mandi</Link>
                <Link to="/community" className="hover:text-sapling transition-colors">Community</Link>
                <Link to="/ai" className="hover:text-sapling transition-colors font-semibold text-harvest">Ask Expert AI</Link>
              </div>

              {/* Mobile Menu Button */}
              <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-meadow text-white p-4 space-y-4">
              <Link to="/" className="block" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/crops" className="block" onClick={() => setIsMenuOpen(false)}>Crops</Link>
              <Link to="/mandi" className="block" onClick={() => setIsMenuOpen(false)}>Mandi</Link>
              <Link to="/community" className="block" onClick={() => setIsMenuOpen(false)}>Community</Link>
              <Link to="/ai" className="block text-harvest font-bold" onClick={() => setIsMenuOpen(false)}>Ask Expert AI</Link>
            </div>
          )}
        </nav>

        {/* Main Content */}
        <main className="flex-grow max-w-7xl mx-auto px-4 py-8 w-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/crops" element={<CropIntelligence />} />
            <Route path="/mandi" element={<MandiPrices />} />
            <Route path="/community" element={<Community />} />
            <Route path="/ai" element={<AIChatbot />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-forest text-gray-400 py-8 text-center text-sm border-t border-meadow/20">
          <p>© 2026 KrishiSaathi. Empowering Farmers with Intelligence.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
