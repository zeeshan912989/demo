import React from 'react';
import { RefreshCw, Coins, Terminal, ShoppingBag } from 'lucide-react';

export const Header = ({
  currency = 'GBP',
  lastUpdated,
  isUpdating,
  apiConnected,
  onRefresh,
  onOpenApiModal,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Title */}
          <div className="flex items-center gap-3.5">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-0.5 shadow-md shadow-amber-500/20 group cursor-pointer">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center transition-colors group-hover:bg-amber-50">
                <Coins className="w-6 h-6 text-amber-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 font-outfit">
                  Aura Bullion & Jewelry
                </h1>
                
                {/* API Connected / Error Status Badge */}
                {apiConnected ? (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-live-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                    </span>
                    API Connected
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                    API Offline
                  </div>
                )}
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                Real-Time Exchange Rates • <strong className="text-amber-700 font-mono">api.gold-api.com/price/XAU/GBP</strong>
              </p>
            </div>
          </div>

          {/* Controls: Currency Badge + Cart + Refresh */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* GBP Currency Badge */}
            <div className="flex items-center bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200 text-amber-900 text-xs font-bold shadow-2xs">
              <span>GBP (£)</span>
            </div>

            {/* Shopping Cart Preview */}
            <div className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold shadow-2xs">
              <ShoppingBag className="w-4 h-4 text-amber-600" />
              <span>Bag (3)</span>
            </div>

            {/* Dev API Button */}
            <button
              onClick={onOpenApiModal}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-all cursor-pointer"
              title="View API Integration Details"
            >
              <Terminal className="w-4 h-4 text-amber-600" />
              <span>Gold API</span>
            </button>

            {/* Refresh Button */}
            <button
              onClick={onRefresh}
              disabled={isUpdating}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer ${
                isUpdating
                  ? 'bg-amber-100 text-amber-900 border-amber-300 cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20 active:scale-95'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${isUpdating ? 'animate-spin text-slate-950' : 'text-slate-950'}`} />
              <span className="hidden sm:inline">
                {isUpdating ? 'Updating...' : 'Refresh Rates'}
              </span>
              <span className="sm:hidden">
                {isUpdating ? '...' : 'Refresh'}
              </span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
