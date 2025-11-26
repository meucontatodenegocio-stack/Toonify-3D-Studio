import React from 'react';
import { Wand2 } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="flex flex-col items-center justify-center py-10 px-4 text-center">
      <div className="flex items-center justify-center p-3 mb-4 rounded-full bg-slate-800/50 border border-slate-700/50 shadow-xl backdrop-blur-sm">
        <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full">
          <Wand2 className="w-6 h-6 text-white" />
        </div>
      </div>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
        <span className="gradient-text">Toonify 3D</span> Studio
      </h1>
      <p className="text-lg text-slate-400 max-w-xl mx-auto">
        Transform your photos into stunning 3D animated characters instantly using advanced AI.
      </p>
    </header>
  );
};

export default Header;