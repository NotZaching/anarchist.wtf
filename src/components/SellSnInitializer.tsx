import { useEffect } from 'react';

const SellSnInitializer: React.FC = () => {
  useEffect(() => {
    // Initialize SellSN embed system when component mounts
    if (typeof window !== 'undefined' && window.initializeSellSnEmbed) {
      window.initializeSellSnEmbed();
    }
  }, []);

  return null;
};

export default SellSnInitializer;