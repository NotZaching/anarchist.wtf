import React from 'react';
import { Link } from 'react-router-dom';
import { Skull, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black border-t border-red-500/30 py-12">
      <div className="anarchist-section-texture"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" onClick={handleNavClick} className="flex items-center space-x-2 group">
              <div className="relative">
                <Skull className="w-8 h-8 text-red-700 group-hover:text-red-500 transition-colors" />
                <div className="absolute inset-0 bg-red-700 opacity-20 blur-lg group-hover:opacity-40 transition-opacity"></div>
              </div>
              <span className="text-2xl font-black tracking-wider text-white anarchist-logo">
                ANARCHIST
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm">
              The most advanced and undetected Rust cheat available. Dominate every server with our premium features.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-red-400 anarchist-feature-title">LEGAL</h3>
            <div className="space-y-2">
              <Link 
                to="/terms" 
                onClick={handleNavClick}
                className="block text-gray-300 hover:text-red-400 transition-colors"
              >
                Terms of Service
              </Link>
              <Link 
                to="/privacy" 
                onClick={handleNavClick}
                className="block text-gray-300 hover:text-red-400 transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-red-400 anarchist-feature-title">COMMUNITY</h3>
            <a
              href="/discord"
              onClick={handleNavClick}
              className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-500 transition-colors"
            >
              <img src="/assets/dc.png" alt="Discord" className="w-6 h-6 mr-2" />
              Join Discord
            </a>
          </div>
        </div>

        <div className="border-t border-red-500/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Anarchist. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-2 md:mt-0">
              anarchist.wtf
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;