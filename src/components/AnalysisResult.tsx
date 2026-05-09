import React from 'react';
import { CheckCircle2, ShieldCheck, Microscope, ThermometerSun, Leaf as LeafIcon, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { AnalysisResult } from '../types';

interface AnalysisResultViewProps {
  result: AnalysisResult;
  imageUrl: string;
}

export const AnalysisResultView: React.FC<AnalysisResultViewProps> = ({ result, imageUrl }) => {
  return (
    <div className="grid grid-cols-12 gap-6 sm:gap-8 items-start animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Left Column: Image & Confidence */}
      <div className="col-span-12 lg:col-span-5 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-2 shadow-xl shadow-black/20 relative group overflow-hidden">
          <div className="aspect-square bg-slate-100 dark:bg-slate-950 rounded-2xl overflow-hidden relative">
            <img src={imageUrl} alt="Analysis sample" className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 bg-slate-900/40 dark:bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded font-mono uppercase tracking-widest border border-white/10">
              SPECIMEN_ALPHA_V1
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 font-mono">Confidence Level</p>
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">ML Alignment</h4>
            </div>
            <span className="text-2xl font-black text-emerald-600 tracking-tighter">
              {(result.confidenceScore * 100).toFixed(1)}%
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${result.confidenceScore * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-emerald-500"
            />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium italic">
            *Analysis based on high-order feature extraction and horticultural training sets.
          </p>
        </div>
      </div>

      {/* Right Column: Classification & Treatment */}
      <div className="col-span-12 lg:col-span-7 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0 border border-emerald-100/50 dark:border-emerald-500/20">
            <Microscope size={24} />
          </div>
          <div className="flex-1 space-y-4 w-full">
            <div>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 font-mono">Classification</p>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h3 className="text-2xl font-black text-white tracking-tight leading-none">{result.plantName.split('(')[0].trim()}</h3>
                {result.plantName.includes('(') && (
                  <span className="text-sm italic text-slate-400 dark:text-slate-500 font-serif lowercase">
                    {result.plantName.match(/\(([^)]+)\)/)?.[1]}
                  </span>
                )}
              </div>
            </div>

            <div className={`p-5 rounded-2xl border transition-colors ${
              result.isHealthy 
                ? 'bg-emerald-50 dark:bg-emerald-500/5 border-emerald-100 dark:border-emerald-500/20' 
                : 'bg-red-50 dark:bg-red-500/5 border-red-100 dark:border-red-500/20'
            }`}>
              <div className="flex justify-between items-center mb-2">
                <span className={`text-[10px] font-black uppercase tracking-tighter ${
                  result.isHealthy ? 'text-emerald-600' : 'text-red-500'
                }`}>
                  Condition Report
                </span>
                <span className={`px-2.5 py-1 text-[9px] rounded-lg text-white font-black tracking-widest uppercase ${
                  result.isHealthy ? 'bg-emerald-600' : 'bg-red-600'
                }`}>
                  {result.isHealthy ? 'Optimal' : 'Compromised'}
                </span>
              </div>
              <p className={`text-lg font-bold tracking-tight ${
                result.isHealthy ? 'text-emerald-950 dark:text-emerald-200' : 'text-red-950 dark:text-red-200'
              }`}>
                {result.isHealthy ? 'Systemic Health Confirmed' : result.diseases[0]?.name || 'Anomalous Mutation'}
              </p>
              <p className={`text-xs leading-relaxed mt-2 font-medium opacity-80 ${
                result.isHealthy ? 'text-emerald-800 dark:text-emerald-400' : 'text-red-800 dark:text-red-400'
              }`}>
                {result.description}
              </p>
            </div>
          </div>
        </div>

        {/* Treatment Protocol */}
        {!result.isHealthy && (
           <div className="bg-slate-950 dark:bg-slate-900 text-slate-300 rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col border border-slate-800">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 bg-emerald-500 text-slate-950 rounded-xl flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-white font-black text-xl tracking-tight">Remediation Protocol</h3>
            </div>
            
            <div className="space-y-8 flex-1">
              {(result.diseases[0]?.treatments || []).map((treatment, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 group-hover:bg-emerald-500 transition-colors flex items-center justify-center font-mono text-emerald-400 group-hover:text-slate-950 text-xs font-black shrink-0 border border-slate-800 group-hover:border-emerald-400 shadow-lg">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-600 uppercase tracking-widest font-mono">Module Alpha-{idx + 1}</p>
                    <p className="text-sm text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                      {treatment}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
              <span className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-600 flex items-center gap-2">
                <Info size={12} />
                Bio-Safety Level 1 Compliant
              </span>
              <div className="flex gap-6">
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-black uppercase tracking-widest">
                   <LeafIcon size={14} className="text-emerald-500" /> Plant-First Logic
                </div>
              </div>
            </div>
          </div>
        )}

        {result.isHealthy && (
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-5">
               <div className="flex items-center gap-3 text-white font-black">
                  <ThermometerSun size={20} className="text-amber-500" />
                  <h4 className="tracking-tight">Care Strategy</h4>
               </div>
               <ul className="space-y-4">
                  {result.careTips.slice(0, 3).map((tip, i) => (
                    <li key={i} className="text-xs text-slate-500 dark:text-slate-400 flex gap-3 font-medium">
                      <span className="text-emerald-500 font-bold tracking-tighter">0{i+1} —</span> {tip}
                    </li>
                  ))}
               </ul>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-5">
               <div className="flex items-center gap-3 text-white font-black">
                  <CheckCircle2 size={20} className="text-emerald-500" />
                  <h4 className="tracking-tight">Summary Scan</h4>
               </div>
               <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Analysis indicates robust cellular integrity. No markers of biotic or abiotic stress detected. Maintain current saturation parameters.
               </p>
               <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-[10px] font-bold text-slate-300 dark:text-slate-700 uppercase tracking-widest">Observation: Normal</p>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
