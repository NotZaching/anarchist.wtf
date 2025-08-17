import React, { useState } from 'react';
import { Star, Shield, Zap, Target, User, Eye, Users, Clock, Crosshair, Activity, Lock } from 'lucide-react';

const Product: React.FC = () => {
  const [activeTab, setActiveTab] = useState('description');
  const [selectedLicense, setSelectedLicense] = useState('1month');

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Product ID mapping for SellSN
  const productIdMap = {
    '3days': '6a636339-be73-43bf-8cae-af8940f505c9',
    '1week': '98f831ff-9c85-47bb-8614-3124ee88dbde',
    '1month': '2241299d-01cc-4ef0-a0f2-f8c340ab9c95',
    'lifetime': '4bc265c8-cb8b-46be-8c56-aced6140cb1a'
  };

  const handlePurchase = () => {
    const productId = productIdMap[selectedLicense as keyof typeof productIdMap];
    window.openCustomSellSnModal('6061f3cd-1116-440c-9c34-b5b61467931a', productId);
    handleScrollToTop();
  };

  const tabs = [
    { id: 'description', label: 'DESCRIPTION', icon: '📝' },
    { id: 'features', label: 'FEATURES', icon: '⚡' },
    { id: 'reviews', label: 'REVIEWS', icon: '⭐' },
  ];

  const features = [
    { icon: Crosshair, title: "Aimbot", description: "Precision targeting with customizable FOV and smoothing" },
    { icon: Eye, title: "ESP/Wallhack", description: "See players, items, and resources through walls" },
    { icon: Activity, title: "No Recoil", description: "Eliminate weapon recoil for perfect accuracy" },
    { icon: Zap, title: "Speed Hack", description: "Move faster than other players with adjustable speed" },
    { icon: Lock, title: "Anti-Cheat Bypass", description: "Advanced protection against EAC detection" },
    { icon: Target, title: "Silent Aim", description: "Hit targets without moving your crosshair" },
  ];

  const licenses = [
    { id: '3days', name: '3 Days', price: '$7.99', popular: false },
    { id: '1week', name: '1 Week', price: '$14.99', popular: false },
    { id: '1month', name: '1 Month', price: '$19.99', popular: true },
    { id: 'lifetime', name: 'Lifetime', price: '$49.94', popular: false },
  ];

  const reviews = [
    { name: "RustKing47", rating: 5, comment: "Been using this cheat for months, never been banned. The aimbot is insane and ESP works perfectly. Best cheat I've ever used!" },
    { name: "ShadowRaider", rating: 5, comment: "Undetected for over 6 months now. Customer support is amazing, they helped me set everything up in minutes." },
    { name: "DeathDealer", rating: 4, comment: "Great features and regular updates. The no-recoil feature alone is worth the price. Highly recommended!" },
  ];

  return (
    <div className="relative py-12">
      <div className="container mx-auto px-4">
        {/* Product Header */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="relative">
            <div className="anarchist-product-showcase">
              <div className="anarchist-image-glow"></div>
              <div className="anarchist-floating-particles"></div>
              <img
                src="/assets/image.webp"
                alt="Anarchist Cheat Interface"
                className="w-full h-auto rounded-lg shadow-2xl anarchist-main-product"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
              <div className="anarchist-scan-lines"></div>
              <div className="anarchist-torn-corner absolute -top-3 -right-3"></div>
              <div className="anarchist-torn-corner absolute -bottom-3 -left-3 rotate-180"></div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl lg:text-6xl font-black text-white mb-4 anarchist-product-title">
                ANARCHIST
                <span className="block text-red-500">RUST CHEAT</span>
              </h1>
              <p className="text-xl text-gray-300 anarchist-product-subtitle">
                The most advanced and undetected Rust cheat available
              </p>
            </div>

            {/* License Selection */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-red-400 mb-4">SELECT LICENSE</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {licenses.map((license) => (
                  <button
                    key={license.id}
                    onClick={() => setSelectedLicense(license.id)}
                    className={`relative p-4 rounded-lg border-2 transition-all duration-300 ${
                      selectedLicense === license.id
                        ? 'border-red-500 bg-red-900/30'
                        : 'border-red-500/30 bg-black/30 hover:border-red-500/60'
                    }`}
                  >
                    {license.popular && (
                      <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                        POPULAR
                      </div>
                    )}
                    <div className="text-center">
                      <div className="text-lg font-bold text-white mb-1">{license.name}</div>
                      <div className="text-xl font-black text-red-400">{license.price}</div>
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="text-3xl font-bold text-red-500 anarchist-price">
                {licenses.find(l => l.id === selectedLicense)?.price}
              </div>
              
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
                <div className="relative w-6 h-6">
                  <Star className="w-6 h-6 text-gray-400 fill-current absolute" />
                  <div className="absolute inset-0 overflow-hidden" style={{ width: '70%' }}>
                    <Star className="w-6 h-6 text-yellow-400 fill-current" />
                  </div>
                </div>
                <span className="text-gray-300 ml-2">4.7/5 (67 reviews)</span>
              </div>
            </div>

            {/* Purchase Button */}
            <div className="anarchist-purchase-area p-6 bg-red-900/20 border border-red-500/30 rounded-lg">
              <h3 className="text-xl font-bold text-red-400 mb-4">GET INSTANT ACCESS</h3>
              <button 
                onClick={handlePurchase}
                className="w-full px-8 py-4 bg-red-700 text-white font-bold text-lg tracking-wider hover:bg-red-600 transition-all duration-300 anarchist-buy-button"
              >
                BUY NOW - {licenses.find(l => l.id === selectedLicense)?.price}
              </button>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="anarchist-tabs-container">
          {/* Tab Navigation */}
          <div className="flex flex-wrap border-b border-red-500/30 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-bold text-lg tracking-wider transition-all duration-300 anarchist-tab ${
                  activeTab === tab.id
                    ? 'text-red-500 border-b-2 border-red-500 bg-red-900/20'
                    : 'text-gray-300 hover:text-red-400'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="anarchist-tab-content">
            {activeTab === 'description' && (
              <div className="prose prose-invert max-w-none anarchist-description">
                <h3 className="text-2xl font-bold text-red-500 mb-6">DOMINATE EVERY SERVER</h3>
                <p className="text-lg text-gray-300 mb-6">
                  Anarchist is the most advanced Rust cheat available, featuring cutting-edge anti-detection 
                  technology and a comprehensive suite of features designed to give you the ultimate advantage. 
                  Our new cheat features the latest bypass methods with regular updates.
                </p>
                <p className="text-lg text-gray-300 mb-6">
                  Built by experienced developers with deep knowledge of anti-cheat systems, Anarchist 
                  provides features like advanced aimbot, ESP, no-recoil, and much more. All features 
                  are fully customizable with an intuitive interface.
                </p>
                <div className="anarchist-callout p-6 bg-red-900/20 border-l-4 border-red-500 rounded-lg">
                  <p className="text-red-400 font-bold">
                    "New premium cheat with advanced features. Join our growing community."
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-red-500 mb-6">COMPLETE FEATURE SET</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {features.map((feature, index) => (
                    <div key={index} className="anarchist-feature-card p-6 bg-black/50 rounded-lg border border-red-500/20 hover:border-red-500/40 transition-all duration-300">
                      <div className="relative mb-4">
                        <feature.icon className="w-12 h-12 text-red-500" />
                        <div className="absolute inset-0 bg-red-500 opacity-20 blur-lg"></div>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                      <p className="text-gray-300">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-red-500 mb-6">WHAT PLAYERS ARE SAYING</h3>
                <div className="space-y-6">
                  {reviews.map((review, index) => (
                    <div key={index} className="anarchist-review-card p-6 bg-black/50 rounded-lg border border-red-500/20">
                      <div className="flex items-center mb-4">
                        <div className="relative w-12 h-12 mr-4">
                          <User className="w-full h-full text-red-400 p-2 bg-red-900/30 rounded-full" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-white">{review.name}</h4>
                          <div className="flex items-center">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-500'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-300 italic">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;