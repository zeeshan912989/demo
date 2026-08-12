import React from 'react';
import { Activity, RefreshCw, ShieldCheck, Database } from 'lucide-react';
import { formatTime, formatCurrency } from '../utils/formatters';

export const MarketStatus = ({
  currency = 'GBP',
  marketData,
  lastUpdated,
  nextUpdateSeconds,
  apiConnected,
  apiCallCount = 0,
  isUpdating,
}) => {
  const change24k = marketData?.purities?.find((p) => p.id === '24k')?.changeAmount;
  const isUp = marketData?.purities?.find((p) => p.id === '24k')?.isUp;
  const hasChange = change24k !== null && change24k !== undefined;

  const formatMinutesSeconds = (sec) => {
    const mins = Math.floor(sec / 60);
    const remainingSec = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSec.toString().padStart(2, '0')}`;
  };

  const totalDuration = 360; // 6 mins
  const progressPercent = Math.max(0, Math.min(100, ((totalDuration - nextUpdateSeconds) / totalDuration) * 100));

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-700 border border-amber-300">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 font-outfit tracking-tight">
              Market Telemetry & API Status
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Live feed monitor for <strong className="text-amber-700 font-mono">api.gold-api.com/price/XAU/{currency}</strong>
            </p>
          </div>
        </div>

        {apiConnected ? (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4" />
            <span>API Connected</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold self-start sm:self-auto">
            <span>API Connection Error</span>
          </div>
        )}
      </div>

      {/* Telemetry Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5 my-5">
        
        {/* 1. Market Status */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            Market Status
          </span>
          <div className="flex items-center gap-1.5 mt-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-live-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
            </span>
            <span className="text-sm font-extrabold text-emerald-700 font-outfit">
              OPEN
            </span>
          </div>
        </div>

        {/* 2. Currency */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            Active Currency
          </span>
          <div className="text-sm font-extrabold text-amber-800 font-outfit mt-2">
            {currency}
          </div>
        </div>

        {/* 3. Base Unit */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            Base Unit
          </span>
          <div className="text-sm font-extrabold text-slate-800 font-outfit mt-2">
            Tola (11.6638g)
          </div>
        </div>

        {/* 4. Today's Net Change */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            Tick Change
          </span>
          {hasChange ? (
            <div className={`text-sm font-extrabold font-outfit mt-2 ${isUp ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isUp ? '+' : '-'}{formatCurrency(change24k, currency)}
            </div>
          ) : (
            <div className="text-sm font-extrabold text-slate-400 font-mono mt-2">
              —
            </div>
          )}
        </div>

        {/* 5. Last API Tick */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            Last API Tick
          </span>
          <div className="text-xs font-mono font-bold text-slate-800 mt-2 truncate">
            {lastUpdated ? formatTime(lastUpdated) : '—'}
          </div>
        </div>

        {/* 6. Successful API Requests Count */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            Successful Calls
          </span>
          <div className="text-sm font-extrabold text-amber-800 font-outfit mt-2">
            {apiCallCount} / 10
          </div>
        </div>

      </div>

      {/* Next Auto Refresh Live Countdown Bar */}
      <div className="mt-4 pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5 font-medium">
          <div className="flex items-center gap-1.5">
            <RefreshCw className={`w-3.5 h-3.5 text-amber-600 ${isUpdating ? 'animate-spin' : ''}`} />
            <span className="font-bold text-slate-800">Next Scheduled API Refresh (6 Mins)</span>
          </div>
          <span className="font-mono text-amber-800 font-bold">
            {isUpdating ? 'Calling Gold API...' : `${formatMinutesSeconds(nextUpdateSeconds)} remaining (${nextUpdateSeconds}s)`}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-1000 ease-linear rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};
