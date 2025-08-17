import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Skull, MessageCircle } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const handleProductClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { path: '/discord', label: 'DISCORD', icon: MessageCircle },
    { path: '/', label: 'HOME', icon: '⚡' },
    { path: '/product', label: 'PRODUCT', icon: '🔥' },
  ];

  return (
    <nav className="relative z-50">
      <div className="anarchist-nav-bg"></div>
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" onClick={handleLogoClick} className="flex items-center space-x-2 group">
            <div className="relative">
              <Skull className="w-8 h-8 text-red-700 group-hover:text-red-500 transition-colors" />
              <div className="absolute inset-0 bg-red-700 opacity-20 blur-lg group-hover:opacity-40 transition-opacity"></div>
            </div>
            <span className="text-2xl font-black tracking-wider text-white anarchist-logo">
              ANARCHIST
            </span>
            
            {/* Status Indicator */}
            <div className="ml-4 flex items-center">
              <div className="flex items-center space-x-2 bg-green-900/30 px-3 py-1 rounded-full border border-green-500/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm font-bold">RUST ONLINE</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleNavClick}
                className={`relative px-4 py-2 font-bold tracking-wider transition-all duration-300 anarchist-nav-item ${
                  location.pathname === item.path
                    ? 'text-red-500'
                    : 'text-white hover:text-red-400'
                }`}
              >
                {item.path === '/discord' ? (
                  <img src="/assets/dc.png" alt="Discord" className="w-6 h-6 mr-2 inline-block" />
                ) : (
                  <span className="mr-2">{item.icon}</span>
                )}
                {item.label}
                {location.pathname === item.path && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 anarchist-underline"></div>
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-red-700 text-white hover:bg-red-600 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-6 p-6 bg-black/90 backdrop-blur-sm rounded-lg anarchist-mobile-menu">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleNavClick}
                className={`block py-3 px-4 font-bold tracking-wider transition-all duration-300 anarchist-nav-item ${
                  location.pathname === item.path
                    ? 'text-red-500'
                    : 'text-white hover:text-red-400'
                }`}
              >
                {item.path === '/discord' ? (
                  <img src="/assets/dc.png" alt="Discord" className="w-6 h-6 mr-2 inline-block" />
                ) : (
                  <span className="mr-2">{item.icon}</span>
                )}
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;