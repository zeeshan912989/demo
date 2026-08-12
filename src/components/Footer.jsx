import React from 'react';
import { Coins, ShieldCheck, Terminal, Cpu } from 'lucide-react';

export const Footer = ({ onOpenApiModal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-12 pb-8 mt-16 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-slate-800">
          
          {/* Col 1: Brand & Logo */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 shadow-md shadow-amber-500/20">
                <div className="w-full h-full bg-[#0F172A] rounded-[6px] flex items-center justify-center">
                  <Coins className="w-4 h-4 text-amber-400" />
                </div>
              </div>
              <span className="text-lg font-bold text-white font-outfit tracking-tight">
                Aura Bullion & Jewelry
              </span>
            </div>

            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Institutional-grade gold market rate display platform & luxury e-commerce catalog powered by Gold API. Real-time dynamic product price recalculation engine.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-xs text-amber-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Status: <strong>Live API Feed Active</strong></span>
            </div>
          </div>

          {/* Col 2: Technology & Features */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
              Technology Stack
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-amber-400" />
                <span>React JS + Vite Engine</span>
              </li>
              <li>White Luxury Financial Design</li>
              <li>Dynamic Product Pricing Engine</li>
              <li>Lucide React Icon System</li>
              <li>Vercel Subdomain Ready</li>
            </ul>
          </div>

          {/* Col 3: API Integration */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
              Developer & API
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={onOpenApiModal}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1 text-amber-300 font-medium cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>API Integration Docs</span>
                </button>
              </li>
              <li>Strict 10 Req/Hr Policy</li>
              <li>Instant LocalStorage Hydration</li>
              <li>Automatic Product Recalculation</li>
              <li>Sub-second State Updates</li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © {currentYear} <strong>Aura Bullion & Jewelry</strong>. All rights reserved.
          </div>
          
          <div className="flex items-center gap-1 text-slate-400">
            <span>Powered by</span>
            <span className="text-white font-bold px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px]">
              React JS + Vite
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
