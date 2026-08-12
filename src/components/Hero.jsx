import React from 'react';
import { Globe, Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react';
import { formatCurrency, formatPercentage } from '../utils/formatters';

export const Hero = ({ currency = 'GBP', rate24k, isUpdating, nextUpdateSeconds }) => {
  const hasChange = rate24k && rate24k.changePercent !== null && rate24k.changePercent !== undefined;
  const ouncePrice = rate24k ? rate24k.pricePerGram * 31.1035 : 0;

  return (
    <section className="relative overflow-hidden pt-10 pb-8 bg-gradient-to-b from-amber-500/5 via-slate-50 to-[#F8FAFC]">
      {/* Background Subtle Warm Lighting Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-amber-400/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          
          {/* Main Title & Subtitle */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-300/60 text-amber-900 text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Real-Time Institutional Bullion Feed</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-outfit leading-tight">
              Live Gold Rates & <span className="text-gold-gradient">E-Commerce Store</span>
            </h1>

            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Institutional gold exchange rates powered directly by <strong className="text-amber-700 font-mono">api.gold-api.com/price/XAU/GBP</strong> ({currency}). Every luxury gold product price automatically recalculates as market rates update.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
              <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                <Globe className="w-4 h-4 text-amber-600" />
                <span>Currency: <strong className="text-amber-800 font-bold">{currency} (£)</strong></span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Endpoint: <strong className="text-emerald-700 font-mono">gold-api.com</strong></span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>24K Ounce Rate: <strong className="text-slate-900 font-bold">{rate24k ? formatCurrency(ouncePrice, currency) : '—'} / oz</strong></span>
              </div>
            </div>
          </div>

          {/* Quick Benchmark Widget Card (Matching GOLD.CO.UK Ounce & Tola format) */}
          {rate24k && (
            <div className="lg:w-80 w-full bg-white border border-slate-200 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl group-hover:bg-amber-400/20 transition-all duration-500" />
              
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-2">
                <span>24K SPOT PRICE (TROY OUNCE)</span>
                {hasChange ? (
                  <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    rate24k.isUp ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' : 'text-rose-700 bg-rose-50 border border-rose-200'
                  }`}>
                    {formatPercentage(rate24k.changePercent)}
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono text-slate-500 bg-slate-100 border border-slate-200">
                    Change: —
                  </span>
                )}
              </div>

              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit tracking-tight text-gold-gradient">
                {formatCurrency(ouncePrice, currency)}
              </div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                Spot Benchmark per 1 Troy Ounce (31.1035g)
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Price per Tola (11.66g):</span>
                <span className="font-mono text-slate-900 font-bold">
                  {formatCurrency(rate24k.tolaPrice, currency)}
                </span>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
