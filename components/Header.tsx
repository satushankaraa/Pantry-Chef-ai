
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-6 bg-slate-900">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
        Pantry Chef AI
      </h1>
      <p className="text-slate-400 mt-2 text-lg">
        Turn your available ingredients into amazing meals.
      </p>
    </header>
  );
};

export default Header;
