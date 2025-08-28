
import React from 'react';

const BytecodeLogo: React.FC = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.6 18.2L3.8 12.4L9.6 6.6L10.7 7.7L6 12.4L10.7 17.1L9.6 18.2ZM14.4 17.1L19.2 12.4L14.4 7.7L13.3 6.6L19.1 12.4L13.3 18.2L14.4 17.1Z" fill="#1E293B"/>
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex items-center gap-3">
        <BytecodeLogo />
        <h1 className="text-xl font-semibold text-gray-700">Bytecode Sustainable Marketing Agency</h1>
      </div>
    </header>
  );
};

export default Header;
