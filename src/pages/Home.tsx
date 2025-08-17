import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Target, Clock, Users, Eye, ChevronDown } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="bg-black/50 border border-red-500/20 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-red-900/20 transition-colors"
      >
        <span className="text-lg font-bold text-white anarchist-feature-title">
          {question}
        </span>
        <ChevronDown 
          className={`w-5 h-5 text-red-500 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-4 border-t border-red-500/20">
          <p className="text-gray-300 pt-4">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
};

const Home: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-0 md:pt-0">
        <div className="anarchist-hero-bg"></div>
        <div className="container mx-auto px-4 relative z-10 -mt-24 md:mt-0">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8">
              <div className="anarchist-glitch-container mb-6">
                <h1 className="text-5xl lg:text-7xl font-black mb-6 text-white anarchist-title">
                  DOMINATE
                  <span className="block text-red-500 anarchist-highlight">RUST</span>
                  SERVERS
                </h1>
              </div>
              <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-lg anarchist-subtitle">
                The most advanced Rust cheat available. Undetected, feature-rich, and built for domination.
                <br />
                <span className="text-red-400 font-bold">Own every server. Leave no survivors.</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  to="/product"
                  onClick={handleScrollToTop}
                  className="inline-flex items-center px-8 py-4 bg-red-700 text-white font-bold text-lg tracking-wider hover:bg-red-600 transition-all duration-300 anarchist-cta-primary group"
                >
                  GET CHEAT NOW
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <a
                  href="/discord"
                  onClick={handleScrollToTop}
                  className="inline-flex items-center px-8 py-4 border-2 border-red-500 text-red-500 font-bold text-lg tracking-wider hover:bg-red-500 hover:text-white transition-all duration-300 anarchist-cta-secondary"
                >
                  JOIN DISCORD
                </a>
              </div>
            </div>

            {/* Product Showcase */}
            <div className="relative hidden lg:block">
              <div className="anarchist-product-frame">
                <div className="anarchist-image-glow"></div>
                <div className="anarchist-floating-particles"></div>
                <img
                  src="/assets/image.webp"
                  alt="Anarchist Cheat Interface"
                  className="w-full h-auto rounded-lg shadow-2xl anarchist-product-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
                <div className="anarchist-scan-lines"></div>
                <div className="anarchist-torn-corner absolute -top-3 -right-3"></div>
                <div className="anarchist-torn-corner absolute -bottom-3 -left-3 rotate-180"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-black/30 relative">
        <div className="anarchist-section-texture"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl lg:text-5xl font-black text-center mb-16 text-white anarchist-section-title">
            FREQUENTLY ASKED <span className="text-red-500">QUESTIONS</span>
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-4">
            <FAQItem 
              question="What are the payment options?"
              answer="We accept Credit / Debit Card, Apple/Google Pay, PayPal and Crypto."
            />
            <FAQItem 
              question="Can i be a media creator?"
              answer="Yes, we are always looking for quality media creators if you think you have what it takes please open a ticket in our discord to apply!"
            />
            <FAQItem 
              question="My question isn't listed here. What should I do?"
              answer="Please create a support ticket in our Discord"
            />
            <FAQItem 
              question="Does this software work on both windows 10 and windows 11?"
              answer="Yes"
            />
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-20 bg-black/50 relative">
        <div className="anarchist-section-texture"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl lg:text-5xl font-black text-center mb-16 text-white anarchist-section-title">
            WHY CHOOSE <span className="text-red-500">ANARCHIST?</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: "UNDETECTED",
                description: "Advanced anti-cheat bypass technology keeps you safe from bans"
              },
              {
                icon: Users,
                title: "24/7 SUPPORT",
                description: "Round-the-clock customer support and instant assistance"
              },
              {
                icon: Zap,
                title: "INSTANT UPDATES",
                description: "Automatic updates ensure compatibility with latest Rust patches"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="relative mx-auto w-20 h-20 mb-6 anarchist-feature-icon">
                  <feature.icon className="w-full h-full text-red-500 group-hover:text-red-400 transition-colors" />
                  <div className="absolute inset-0 bg-red-500 opacity-20 blur-xl group-hover:opacity-40 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 anarchist-feature-title">
                  {feature.title}
                </h3>
                <p className="text-gray-300 anarchist-feature-description">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;