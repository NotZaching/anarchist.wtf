import React from 'react';

const Privacy: React.FC = () => {
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-6xl font-black text-white mb-4 anarchist-product-title">
              PRIVACY
              <span className="block text-red-500">POLICY</span>
            </h1>
            <p className="text-xl text-gray-300">
              Last updated: August 2025
            </p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">1. INFORMATION WE COLLECT</h2>
              <p className="text-gray-300 mb-4">
                We collect information you provide directly to us, such as when you create an account, 
                make a purchase, or contact us for support. This may include:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Email address</li>
                <li>Payment information (processed securely through third-party providers)</li>
                <li>Communication preferences</li>
                <li>Support inquiries and correspondence</li>
              </ul>
            </section>

            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">2. HOW WE USE YOUR INFORMATION</h2>
              <p className="text-gray-300 mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Protect against fraudulent or illegal activity</li>
              </ul>
            </section>

            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">3. NO REFUND POLICY</h2>
              <div className="anarchist-callout p-4 bg-red-900/20 border-l-4 border-red-500 rounded mb-4">
                <p className="text-red-400 font-bold">
                  IMPORTANT: Under no circumstances will we provide refunds for any purchases.
                </p>
              </div>
              <p className="text-gray-300 mb-4">
                All sales are final. This policy is strictly enforced regardless of the reason 
                for the refund request. By making a purchase, you acknowledge and agree to this 
                no-refund policy.
              </p>
            </section>

            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">4. DATA SECURITY</h2>
              <p className="text-gray-300 mb-4">
                We implement appropriate security measures to protect your personal information 
                against unauthorized access, alteration, disclosure, or destruction. However, 
                no method of transmission over the internet is 100% secure.
              </p>
            </section>

            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">5. THIRD-PARTY SERVICES</h2>
              <p className="text-gray-300 mb-4">
                We may use third-party services for payment processing and other functions. 
                These services have their own privacy policies, and we encourage you to review them.
              </p>
            </section>

            <section className="bg-black/50 p-6 rounded-lg border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-4">6. CONTACT US</h2>
              <p className="text-gray-300">
                If you have any questions about this Privacy Policy, please contact us through 
                our Discord server.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;