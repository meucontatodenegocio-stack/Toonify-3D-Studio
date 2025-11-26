import React, { useState } from 'react';
import { Download, Share2, Maximize2, X } from 'lucide-react';
import { GeneratedImageResult } from '../types';
import Button from './Button';

interface ResultCardProps {
  result: GeneratedImageResult | null;
  isLoading: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, isLoading }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleDownload = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `toonify-3d-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="w-full aspect-square md:aspect-[4/3] rounded-2xl glass-panel flex flex-col items-center justify-center p-8 relative overflow-hidden">
        {/* Animated gradient background for loading state */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-purple-500/10 to-pink-500/10 animate-pulse"></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 mb-6 relative">
            <div className="absolute inset-0 rounded-full border-4 border-slate-700"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 border-r-purple-500 border-b-transparent border-l-transparent animate-spin"></div>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Creating Magic...</h3>
          <p className="text-slate-400 text-center max-w-xs">
            Our AI is sculpting your 3D character. This might take a few seconds.
          </p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="w-full aspect-square md:aspect-[4/3] rounded-2xl border-2 border-slate-800 bg-slate-900/50 flex flex-col items-center justify-center text-center p-8 text-slate-500">
        <div className="w-16 h-16 mb-4 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center opacity-50">
          <span className="text-2xl font-bold">3D</span>
        </div>
        <p>Your masterpiece will appear here</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="relative w-full aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden glass-panel group shadow-2xl shadow-purple-900/20">
        <img 
          src={result.imageUrl} 
          alt="Generated 3D Style" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-xs font-bold text-white shadow-lg border border-white/10">
          {result.style}
        </div>

        <button 
          onClick={() => setIsFullscreen(true)}
          className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Maximize2 className="w-5 h-5" />
        </button>
      </div>

      <div className="flex gap-3">
        <Button 
          onClick={handleDownload} 
          variant="primary" 
          className="flex-1"
          icon={<Download className="w-4 h-4" />}
        >
          Download
        </Button>
        {/* Placeholder for sharing - in a real app would use Web Share API */}
        <Button 
          onClick={() => alert("Shared to social media! (Simulation)")} 
          variant="secondary"
          icon={<Share2 className="w-4 h-4" />}
        >
          Share
        </Button>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
          <button 
            onClick={() => setIsFullscreen(false)}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img 
            src={result.imageUrl} 
            alt="Full size 3D render" 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};

export default ResultCard;