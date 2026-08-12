import React from 'react';
import { Code, ShieldCheck } from 'lucide-react';

export const DemoBanner = ({ onOpenApiModal }) => {
  return (
    <div className="bg-amber-500/10 border-b border-amber-200/80 px-4 py-2.5 text-xs sm:text-sm font-medium">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-amber-950">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-900 font-bold text-xs border border-amber-400/40 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
            Live Bullion Exchange Feed
          </span>
          <span className="text-amber-800/60 hidden md:inline">•</span>
          <span className="text-slate-700">
            Live market price provided by Gold API. Rates are indicative and may differ from retail/jewellery prices.
          </span>
        </div>
        
        <button
          onClick={onOpenApiModal}
          className="inline-flex items-center gap-1.5 text-xs text-amber-900 hover:text-amber-700 font-bold hover:underline transition-all shrink-0 cursor-pointer"
        >
          <Code className="w-3.5 h-3.5" />
          <span>API Config</span>
        </button>
      </div>
    </div>
  );
};
