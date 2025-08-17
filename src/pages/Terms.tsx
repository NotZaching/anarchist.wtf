import React from 'react';

const Terms: React.FC = () => {
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-6xl font-black text-white mb-4 anarchist-product-title">
              TERMS OF
              <span className="block text-red-500">SERVICE</span>
            </h1>
            <p className="text-xl text-gray-300">
              Last updated: August 2025
            </p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">1. ACCEPTANCE OF TERMS</h2>
              <p className="text-gray-300 mb-4">
                By accessing and using Anarchist services, you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, please do not 
                use this service.
              </p>
            </section>

            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">2. NO REFUND POLICY</h2>
              <div className="anarchist-callout p-4 bg-red-900/20 border-l-4 border-red-500 rounded mb-4">
                <p className="text-red-400 font-bold">
                  IMPORTANT: Under no circumstances will we provide refunds for any purchases.
                </p>
              </div>
              <p className="text-gray-300 mb-4">
                All sales are final. We do not offer refunds, exchanges, or credits for any reason, 
                including but not limited to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Account bans or suspensions</li>
                <li>Game updates that temporarily affect functionality</li>
                <li>User error or misuse of the software</li>
                <li>Change of mind or buyer's remorse</li>
                <li>Technical issues on the user's end</li>
              </ul>
            </section>

            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">3. USE OF SERVICE</h2>
              <p className="text-gray-300 mb-4">
                You understand that using game modification software may violate the terms of service 
                of the games you play. You use our service at your own risk and acknowledge that we 
                are not responsible for any consequences that may result from your use of our software.
              </p>
            </section>

            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">4. LIMITATION OF LIABILITY</h2>
              <p className="text-gray-300 mb-4">
                In no event shall Anarchist be liable for any indirect, incidental, special, 
                consequential, or punitive damages, including without limitation, loss of profits, 
                data, use, goodwill, or other intangible losses.
              </p>
            </section>

            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">5. CONTACT INFORMATION</h2>
              <p className="text-gray-300">
                If you have any questions about these Terms of Service, please contact us through 
                our Discord server.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;