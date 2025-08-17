import React, { useState, useEffect } from 'react';
import { X, CreditCard, Mail, Lock, Shield, Zap } from 'lucide-react';

interface CustomSellSnModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeId: string;
  productId?: string;
  groupId?: string;
  email?: string;
  quantity?: number;
}

const CustomSellSnModal: React.FC<CustomSellSnModalProps> = ({
  isOpen,
  onClose,
  storeId,
  productId,
  groupId,
  email,
  quantity = 1
}) => {
  const [customerEmail, setCustomerEmail] = useState(email || '');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handlePurchase = () => {
    setIsLoading(true);
    // Use the original SellSN modal for actual payment processing
    window.openSellSnModal(storeId, productId, groupId, customerEmail, quantity);
    setIsLoading(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md mx-4 bg-black border-2 border-red-500/30 rounded-lg shadow-2xl anarchist-purchase-area">
        <div className="anarchist-section-texture"></div>
        
        {/* Header */}
        <div className="relative z-10 flex items-center justify-between p-6 border-b border-red-500/30">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Shield className="w-8 h-8 text-red-500" />
              <div className="absolute inset-0 bg-red-500 opacity-20 blur-lg"></div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white anarchist-feature-title">
                SECURE CHECKOUT
              </h2>
              <p className="text-sm text-gray-400">Powered by SellSN</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-red-400 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="relative z-10 p-6 space-y-6">
          {/* Product Info */}
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-white anarchist-product-title">
              ANARCHIST <span className="text-red-500">RUST CHEAT</span>
            </h3>
            <p className="text-gray-300">Premium undetected cheat</p>
          </div>

          {/* Email Input */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-red-400 anarchist-feature-title">
              EMAIL ADDRESS
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-12 pr-4 py-3 bg-black/50 border border-red-500/30 rounded-lg text-white placeholder-gray-500 focus:border-red-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Quantity */}
          {quantity > 1 && (
            <div className="flex items-center justify-between p-4 bg-red-900/20 rounded-lg border border-red-500/20">
              <span className="text-white font-bold">Quantity:</span>
              <span className="text-red-400 font-bold">{quantity}</span>
            </div>
          )}

          {/* Security Features */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 p-3 bg-black/30 rounded-lg border border-red-500/20">
              <Lock className="w-5 h-5 text-green-400" />
              <span className="text-sm text-gray-300">SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2 p-3 bg-black/30 rounded-lg border border-red-500/20">
              <Zap className="w-5 h-5 text-blue-400" />
              <span className="text-sm text-gray-300">Instant Access</span>
            </div>
          </div>

          {/* Purchase Button */}
          <button
            onClick={handlePurchase}
            disabled={!customerEmail || isLoading}
            className="w-full px-6 py-4 bg-red-700 text-white font-bold text-lg tracking-wider hover:bg-red-600 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 anarchist-buy-button flex items-center justify-center space-x-2"
          >
            <CreditCard className="w-5 h-5" />
            <span>{isLoading ? 'PROCESSING...' : 'CONTINUE TO PAYMENT'}</span>
          </button>

          {/* Footer */}
          <div className="text-center space-y-2">
            <p className="text-xs text-gray-500">
              By continuing, you agree to our Terms of Service
            </p>
            <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
              <span>🔒 256-bit SSL</span>
              <span>💳 Secure Payment</span>
              <span>⚡ Instant Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomSellSnModal;