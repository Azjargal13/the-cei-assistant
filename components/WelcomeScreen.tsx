
import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center max-w-3xl mx-auto py-12">
      <div className="flex justify-center mb-6">
        <div className="relative w-32 h-32">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 bg-emerald-500 rounded-full opacity-80" style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }}></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-teal-600 rounded-full opacity-80" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)', transform: 'rotate(-60deg) translate(5px, -15px)'}}></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-amber-500 rounded-full opacity-80" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)', transform: 'rotate(60deg) translate(-5px, -15px)' }}></div>
        </div>
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">The CEI Growth Framework Assistant</h2>
      <p className="text-lg text-gray-600 mb-8">
        A regenerative growth strategy inspired by nature's rhythms for guiding purpose-led brands. Discover your current growth phase and get tailored strategic advice.
      </p>
      <button
        onClick={onStart}
        className="bg-emerald-600 text-white font-bold py-3 px-8 rounded-full hover:bg-emerald-700 transition-transform transform hover:scale-105 shadow-lg"
      >
        Find Your Phase
      </button>
    </div>
  );
};

export default WelcomeScreen;
