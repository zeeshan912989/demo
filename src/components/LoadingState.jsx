import React from 'react';
import { Coins, RefreshCw } from 'lucide-react';

export const LoadingState = () => {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white flex flex-col items-center justify-center p-6">
      <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 shadow-2xl shadow-amber-500/30 animate-pulse">
        <div className="w-full h-full bg-[#0F172A] rounded-[14px] flex items-center justify-center">
          <Coins className="w-8 h-8 text-amber-400 animate-bounce" />
        </div>
      </div>

      <h2 className="mt-6 text-2xl font-extrabold font-outfit text-white tracking-tight">
        Initializing Live Gold Feed
      </h2>
      <p className="mt-1 text-xs text-slate-400 font-medium max-w-xs text-center">
        Connecting to bullion exchange telemetry & hydrating PKR spot rates...
      </p>

      <div className="mt-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-amber-400">
        <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
        <span>Syncing 24K, 22K, 21K, 18K...</span>
      </div>
    </div>
  );
};
