import React, { useEffect } from 'react';

const Discord: React.FC = () => {
  useEffect(() => {
    // Redirect to Discord server
    window.location.href = 'https://discord.gg/eaVQ26CC5d';
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Redirecting to Discord...</h1>
        <p className="text-gray-400">
          If you're not redirected automatically, 
          <a href="https://discord.gg/eaVQ26CC5d" className="text-red-400 hover:text-red-300 ml-1">
            click here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Discord;