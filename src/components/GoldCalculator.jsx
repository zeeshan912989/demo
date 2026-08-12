import React, { useState } from 'react';
import { Calculator, Sparkles, Scale } from 'lucide-react';
import { formatCurrency, calculateWeights } from '../utils/formatters';

export const GoldCalculator = ({ currency = 'GBP', purities = [] }) => {
  const [selectedPurity, setSelectedPurity] = useState('24k');
  const [weightInput, setWeightInput] = useState('1');
  const [inputUnit, setInputUnit] = useState('tola');

  const selectedItem = purities.find((p) => p.id === selectedPurity) || purities[0];
  const baseTolaPrice = selectedItem ? selectedItem.tolaPrice : 969;
  const weights = calculateWeights(baseTolaPrice);

  const numWeight = parseFloat(weightInput) || 0;

  // Convert input weight to grams
  let grams = 0;
  if (inputUnit === 'tola') grams = numWeight * 11.6638;
  if (inputUnit === 'gram') grams = numWeight;
  if (inputUnit === 'tenGram') grams = numWeight * 10;
  if (inputUnit === 'ounce') grams = numWeight * 31.1035;

  // Total valuation
  const totalValuation = grams * weights.gram;

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-700 border border-amber-300">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 font-outfit tracking-tight">
              Gold Weight & Valuation Converter ({currency})
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Convert weight and purity into live {currency} valuation instantly
            </p>
          </div>
        </div>
        <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          Live Converter
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Purity Selection Pills */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Gold Purity (Karat)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {purities.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPurity(p.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                    selectedPurity === p.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {p.karat.substring(0, 3)}
                </button>
              ))}
            </div>
          </div>

          {/* Weight & Unit Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Enter Weight
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 font-mono text-xs font-bold focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
                  placeholder="e.g. 1"
                />
                <Scale className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Unit Type
              </label>
              <select
                value={inputUnit}
                onChange={(e) => setInputUnit(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white cursor-pointer"
              >
                <option value="tola">Tola (11.6638 grams)</option>
                <option value="gram">Grams (g)</option>
                <option value="tenGram">10 Grams</option>
                <option value="ounce">Troy Ounce (31.1035g)</option>
              </select>
            </div>
          </div>

          <div className="text-[11px] text-slate-600 font-medium bg-slate-50 p-3 rounded-xl border border-slate-200">
            Selected Rate: <strong className="text-amber-800">{selectedItem?.karat}</strong> @ {formatCurrency(baseTolaPrice, currency)} / Tola
          </div>

        </div>

        {/* Result Card Column */}
        <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-slate-50 border border-amber-300 rounded-3xl p-6 shadow-md text-center relative overflow-hidden">
          <div className="text-xs text-amber-900 font-extrabold uppercase tracking-wider mb-1">
            ESTIMATED TOTAL VALUATION ({currency})
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight my-2 text-gold-gradient">
            {formatCurrency(totalValuation, currency)}
          </div>
          <div className="text-xs text-slate-600 font-medium">
            Net gold weight equivalent: <strong className="text-slate-900">{grams.toFixed(3)} g</strong>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 grid grid-cols-2 gap-2 text-[11px] text-slate-600">
            <div className="bg-white p-2.5 rounded-xl border border-slate-200">
              <span>Per Gram Rate:</span>
              <div className="text-slate-900 font-bold font-mono mt-0.5">
                {formatCurrency(weights.gram, currency)}
              </div>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-slate-200">
              <span>Selected Purity:</span>
              <div className="text-amber-800 font-bold mt-0.5">
                {selectedItem?.karat}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
