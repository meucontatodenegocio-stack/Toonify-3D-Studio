import React from 'react';
import { TransformationStyle } from '../types';
import { Check, Sparkles } from 'lucide-react';

interface StyleSelectorProps {
  currentStyle: TransformationStyle;
  onStyleChange: (style: TransformationStyle) => void;
  disabled?: boolean;
}

const styles = Object.values(TransformationStyle);

const StyleSelector: React.FC<StyleSelectorProps> = ({ currentStyle, onStyleChange, disabled }) => {
  return (
    <div className="w-full space-y-3">
      <div className="flex items-center space-x-2 mb-2">
        <Sparkles className="w-4 h-4 text-purple-400" />
        <span className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Select 3D Style</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {styles.map((style) => (
          <button
            key={style}
            onClick={() => onStyleChange(style)}
            disabled={disabled}
            className={`relative flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border text-left
              ${currentStyle === style 
                ? 'bg-blue-600/20 border-blue-500 text-blue-100 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
                : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600 hover:bg-slate-800'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <span>{style}</span>
            {currentStyle === style && (
              <Check className="w-4 h-4 text-blue-400" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StyleSelector;