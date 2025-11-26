import React, { useState } from 'react';
import Header from './components/Header';
import UploadZone from './components/UploadZone';
import StyleSelector from './components/StyleSelector';
import ResultCard from './components/ResultCard';
import Button from './components/Button';
import { TransformationStyle, GeneratedImageResult } from './types';
import { generate3DTransformation, cleanBase64, getMimeType } from './services/geminiService';
import { Sparkles, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<TransformationStyle>(TransformationStyle.DisneyPixar);
  const [generatedResult, setGeneratedResult] = useState<GeneratedImageResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (base64: string) => {
    setSelectedImage(base64);
    setGeneratedResult(null);
    setError(null);
  };

  const handleClear = () => {
    setSelectedImage(null);
    setGeneratedResult(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;

    setIsGenerating(true);
    setError(null);

    try {
      const cleanData = cleanBase64(selectedImage);
      const mimeType = getMimeType(selectedImage);
      
      const resultBase64 = await generate3DTransformation(cleanData, selectedStyle, mimeType);
      
      setGeneratedResult({
        imageUrl: resultBase64,
        style: selectedStyle,
        timestamp: Date.now()
      });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 pb-20">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <Header />

        <div className="grid lg:grid-cols-2 gap-8 items-start mt-8">
          {/* Left Column: Input */}
          <div className="space-y-6">
            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Input Image</h2>
                <span className="text-xs font-medium px-2 py-1 bg-slate-800 rounded text-slate-400">Step 1</span>
              </div>
              
              <UploadZone 
                selectedImage={selectedImage} 
                onImageSelected={handleImageSelect}
                onClear={handleClear}
              />
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Choose Style</h2>
                <span className="text-xs font-medium px-2 py-1 bg-slate-800 rounded text-slate-400">Step 2</span>
              </div>
              
              <StyleSelector 
                currentStyle={selectedStyle} 
                onStyleChange={setSelectedStyle}
                disabled={isGenerating}
              />

              <div className="mt-8">
                <Button 
                  onClick={handleGenerate}
                  disabled={!selectedImage || isGenerating}
                  isLoading={isGenerating}
                  className="w-full h-14 text-lg shadow-xl shadow-blue-500/20"
                  icon={<Sparkles className="w-5 h-5" />}
                >
                  Generate 3D Character
                </Button>
              </div>
              
              {error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-200">{error}</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="space-y-6">
             <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 backdrop-blur-sm h-full">
               <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">3D Result</h2>
                <span className="text-xs font-medium px-2 py-1 bg-slate-800 rounded text-slate-400">Step 3</span>
              </div>
              
              <ResultCard 
                result={generatedResult} 
                isLoading={isGenerating} 
              />
              
              {generatedResult && (
                <div className="mt-6 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                  <h4 className="text-sm font-semibold text-slate-300 mb-2">Pro Tip:</h4>
                  <p className="text-xs text-slate-400">
                    Try different styles to see how the lighting and texture change. The "Claymation" style adds a tangible feel, while "Cyberpunk" adds dramatic neon lighting.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <footer className="mt-20 py-8 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Toonify 3D Studio. Powered by Google Gemini.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;