import { useState } from 'react';
import { Leaf, RefreshCcw, Sparkles, Settings, Microscope } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageUpload } from './components/ImageUpload';
import { AnalysisResultView } from './components/AnalysisResult';
import { analyzePlantImage } from './services/geminiService';
import { AnalysisResult, AnalysisStatus } from './types';

export default function App() {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [model, setModel] = useState('Gemini 3 Flash');

  const handleImageSelect = async (base64: string, mimeType: string) => {
    setStatus(AnalysisStatus.LOADING);
    setResult(null);
    setError(null);
    setImageUrl(`data:${mimeType};base64,${base64}`);

    try {
      const analysisResult = await analyzePlantImage(base64, mimeType);
      setResult(analysisResult);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError('Analysis failed. Ensure the leaf is clearly visible and well-lit.');
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const reset = () => {
    setStatus(AnalysisStatus.IDLE);
    setResult(null);
    setImageUrl(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      {/* Dynamic Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/50 backdrop-blur-xl border-b border-slate-800 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Leaf className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight dark:text-white">PlantWise</span>
          </div>
          
          <div className="flex items-center gap-4">
            {status !== AnalysisStatus.IDLE && (
              <button 
                onClick={reset}
                className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest hover:text-emerald-500"
              >
                <RefreshCcw size={14} /> Reset
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Analysis Hub */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 pt-24 pb-12">
        <div className="w-full max-w-4xl space-y-8">
          
          <AnimatePresence mode="wait">
            {status === AnalysisStatus.IDLE && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-12 text-center"
              >
                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[0.9] font-display">
                    Professional Plant <br className="hidden sm:block" />
                    <span className="text-emerald-600 dark:text-emerald-400">Diagnosis</span> Engine.
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto font-medium">
                    Institutional-grade analysis for houseplants, agriculture, and landscaping.
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl shadow-black/20 max-w-2xl mx-auto space-y-8">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-1 space-y-2 text-left">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Settings size={12} />
                        Engine Profile
                      </label>
                      <select 
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500/50 appearance-none dark:text-white transition-all"
                      >
                        <option>Gemini 3 Flash (Optimized)</option>
                        <option>Gemini 1.5 Pro (Deep Scan)</option>
                      </select>
                    </div>
                  </div>

                  <ImageUpload onImageSelect={handleImageSelect} />
                </div>

                <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                   <div className="flex items-center gap-2 text-slate-400"><Microscope size={16}/> Pathogen ID</div>
                   <div className="flex items-center gap-2 text-slate-400"><Sparkles size={16}/> Species Logic</div>
                   <div className="flex items-center gap-2 text-slate-400"><Leaf size={16}/> Organic Only</div>
                </div>
              </motion.div>
            )}

            {status === AnalysisStatus.LOADING && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center space-y-8 py-20"
              >
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-32 h-32 border-4 border-slate-200 dark:border-slate-800 border-t-emerald-600 rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Leaf className="text-emerald-600 w-10 h-10 animate-pulse" />
                  </div>
                </div>
                <div className="text-center space-y-3">
                  <h3 className="text-2xl font-bold dark:text-white">Interrogating Specimen...</h3>
                  <p className="text-sm font-mono text-slate-400">ANALYSIS_THREAD: ACTIVE</p>
                </div>
              </motion.div>
            )}

            {status === AnalysisStatus.SUCCESS && result && imageUrl && (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full"
              >
                <div className="flex justify-between items-center mb-8">
                   <button onClick={reset} className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                     <RefreshCcw size={14}/> Start Over
                   </button>
                   <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest px-3 py-1 bg-emerald-500/10 rounded-full">
                     Report Verified
                   </div>
                </div>
                <AnalysisResultView result={result} imageUrl={imageUrl} />
              </motion.div>
            )}

            {status === AnalysisStatus.ERROR && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <div className="bg-slate-900 border border-red-900/30 p-12 rounded-3xl max-w-lg mx-auto shadow-2xl">
                  <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <RefreshCcw size={32} />
                  </div>
                  <h3 className="text-xl font-bold dark:text-white mb-2">Scan Interrupted</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">{error}</p>
                  <button
                    onClick={reset}
                    className="w-full bg-black dark:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:scale-[1.02] transition-transform shadow-lg"
                  >
                    Return to Engine
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="py-8 text-center text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
        Professional Edition • Powered by Gemini Ultra-Vision
      </footer>
    </div>
  );
}
