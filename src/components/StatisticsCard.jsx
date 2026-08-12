import React from 'react';
import { Coins, ArrowUpRight, ArrowDownRight, Activity, Server } from 'lucide-react';
import { formatCurrency, formatPercentage } from '../utils/formatters';

export const StatisticsCard = ({ currency = 'GBP', rate24k, apiCallCount = 0 }) => {
  if (!rate24k) return null;

  const hasChange = rate24k.changePercent !== null && rate24k.changePercent !== undefined;
  const isUp = rate24k.isUp;

  const stats = [
    {
      label: 'CURRENT 24K RATE',
      value: formatCurrency(rate24k.tolaPrice, currency),
      subtext: `Base ${currency} / Tola Benchmark`,
      icon: Coins,
      color: 'text-amber-700',
      bg: 'bg-amber-500/10 border-amber-300',
    },
    {
      label: "TODAY'S HIGH",
      value: formatCurrency(rate24k.high24h, currency),
      subtext: 'Observed Today',
      icon: ArrowUpRight,
      color: 'text-emerald-700',
      bg: 'bg-emerald-50 border-emerald-200',
    },
    {
      label: "TODAY'S LOW",
      value: formatCurrency(rate24k.low24h, currency),
      subtext: 'Observed Today',
      icon: ArrowDownRight,
      color: 'text-rose-700',
      bg: 'bg-rose-50 border-rose-200',
    },
    {
      label: "TODAY'S CHANGE",
      value: hasChange ? `${isUp ? '+' : '-'}${formatCurrency(rate24k.changeAmount, currency)}` : '—',
      subtext: hasChange ? `${formatPercentage(rate24k.changePercent)} since last tick` : 'Waiting for next tick',
      icon: Activity,
      color: hasChange ? (isUp ? 'text-emerald-700' : 'text-rose-700') : 'text-slate-500',
      bg: hasChange ? (isUp ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200') : 'bg-slate-100 border-slate-200',
    },
    {
      label: 'API UPDATE COUNT',
      value: `${apiCallCount} / 10`,
      subtext: 'Successful API Calls',
      icon: Server,
      color: 'text-sky-700',
      bg: 'bg-sky-50 border-sky-200',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs hover:shadow-xl transition-all duration-200 group"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">
                {stat.label}
              </span>
              <div className={`p-2 rounded-xl border ${stat.bg} ${stat.color} group-hover:scale-105 transition-transform`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 font-outfit tracking-tight">
              {stat.value}
            </div>

            <div className="text-xs text-slate-500 font-medium mt-1">
              {stat.subtext}
            </div>
          </div>
        );
      })}
    </div>
  );
};
