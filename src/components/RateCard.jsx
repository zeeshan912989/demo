import React from 'react';
import { TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { formatCurrency, formatPercentage, calculateWeights, formatTime } from '../utils/formatters';

export const RateCard = ({ item, currency = 'GBP', lastUpdated, isUpdating }) => {
  const weights = calculateWeights(item.tolaPrice);
  const hasChange = item.changePercent !== null && item.changePercent !== undefined;
  const isUp = item.isUp;

  return (
    <div className={`relative bg-white rounded-3xl p-5 sm:p-6 border transition-all duration-300 shadow-xs hover:shadow-xl group ${
      item.id === '24k' 
        ? 'border-amber-400/60 shadow-amber-500/5 ring-1 ring-amber-400/30' 
        : 'border-slate-200 hover:border-amber-300'
    }`}>
      {/* Top Header Badge */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
            item.id === '24k' 
              ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 shadow-md shadow-amber-500/20' 
              : 'bg-slate-100 text-amber-800 border border-slate-200'
          }`}>
            {item.karat.substring(0, 3)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-outfit tracking-tight leading-none">
              {item.karat}
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">
              {item.purity}
            </span>
          </div>
        </div>

        {/* Up / Down Percentage Indicator */}
        {hasChange ? (
          <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
            isUp 
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
              : 'bg-rose-50 text-rose-700 border border-rose-200'
          }`}>
            {isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            <span>{formatPercentage(item.changePercent)}</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono text-slate-500 bg-slate-100 border border-slate-200">
            <span>—</span>
          </div>
        )}
      </div>

      {/* Main Tola Price */}
      <div className="my-4 py-3 px-4 rounded-2xl bg-slate-50 border border-slate-200/80 group-hover:border-amber-300 transition-colors">
        <div className="text-[11px] text-slate-500 font-bold tracking-wider uppercase mb-0.5 flex justify-between items-center">
          <span>PRICE PER TOLA (11.6638G)</span>
          <span className="text-amber-700 font-mono text-[10px] font-bold">{currency}</span>
        </div>
        <div className={`text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit tracking-tight transition-opacity ${
          isUpdating ? 'opacity-50 animate-pulse' : 'opacity-100'
        }`}>
          {formatCurrency(weights.tola, currency)}
        </div>
        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500 font-medium">
          <span>Tick Change:</span>
          {hasChange ? (
            <span className={isUp ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
              {isUp ? '+' : '-'}{formatCurrency(item.changeAmount, currency)}
            </span>
          ) : (
            <span className="font-mono text-slate-400">—</span>
          )}
        </div>
      </div>

      {/* Troy Ounce Spot Price (GOLD.CO.UK benchmark) */}
      <div className="bg-amber-500/5 border border-amber-200/80 rounded-xl p-2.5 my-2.5 flex items-center justify-between">
        <span className="text-[11px] text-amber-900 font-bold">Troy Ounce (31.10g):</span>
        <span className="text-sm font-extrabold text-amber-900 font-outfit">
          {formatCurrency(weights.ounce, currency)}
        </span>
      </div>

      {/* Breakdown per 10 Gram and 1 Gram */}
      <div className="grid grid-cols-2 gap-2.5 my-2">
        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            Price per 10 Gram
          </div>
          <div className="text-sm font-bold text-slate-800 font-outfit mt-0.5">
            {formatCurrency(weights.tenGram, currency)}
          </div>
        </div>

        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            Price per 1 Gram
          </div>
          <div className="text-sm font-bold text-slate-800 font-outfit mt-0.5">
            {formatCurrency(weights.gram, currency)}
          </div>
        </div>
      </div>

      {/* Last Tick timestamp */}
      <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
        <div className="flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>Last Tick:</span>
        </div>
        <span className="font-mono text-slate-700 font-medium text-[11px]">
          {lastUpdated ? formatTime(lastUpdated) : '—'}
        </span>
      </div>
    </div>
  );
};
