import React, { useState } from 'react';
import { X, Copy, Check, Terminal, ShieldCheck } from 'lucide-react';

export const ApiDocModal = ({ isOpen, onClose, apiConfig }) => {
  const [copiedTab, setCopiedTab] = useState(null);
  const [activeTab, setActiveTab] = useState('env');

  if (!isOpen) return null;

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedTab(key);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const envCode = `# Production API Configuration (.env)
VITE_GOLD_API_URL=https://api.gold-api.com/price/XAU/GBP
VITE_BASE_CURRENCY=GBP
VITE_AUTO_REFRESH_INTERVAL_SECONDS=180
VITE_USE_REAL_API=true`;

  const reactServiceCode = `// src/services/goldRateService.js
export const fetchGoldRates = async (currency = 'GBP') => {
  const response = await fetch(\`https://api.gold-api.com/price/XAU/\${currency}\`, {
    headers: { 'Accept': 'application/json' }
  });
  const data = await response.json();
  // Returns real live price, price_gram_24k, price_gram_22k, etc.
  return data;
};`;

  const curlCode = `curl -X GET "https://api.gold-api.com/price/XAU/GBP" \\
  -H "Accept: application/json"`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-[#0F172A] border border-amber-500/30 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-outfit">
                Live API Architecture (Gold-API.com)
              </h3>
              <p className="text-xs text-slate-400">
                Connected to <span className="text-amber-400 font-mono">https://api.gold-api.com/price/XAU/GBP</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-amber-300 font-semibold block mb-0.5">Live Production API Active</strong>
              Real-time spot rates are fetched directly from <code className="text-amber-300 font-mono">https://api.gold-api.com/price/XAU/GBP</code> with automatic unit conversions for Tola (11.6638g), 10 Grams, and 1 Gram.
            </div>
          </div>

          {/* Code Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <button
              onClick={() => setActiveTab('env')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'env' 
                  ? 'bg-amber-500 text-slate-950 shadow-md' 
                  : 'text-slate-400 hover:text-white bg-slate-900'
              }`}
            >
              1. Environment Config (.env)
            </button>
            <button
              onClick={() => setActiveTab('service')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'service' 
                  ? 'bg-amber-500 text-slate-950 shadow-md' 
                  : 'text-slate-400 hover:text-white bg-slate-900'
              }`}
            >
              2. goldRateService.js
            </button>
            <button
              onClick={() => setActiveTab('curl')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'curl' 
                  ? 'bg-amber-500 text-slate-950 shadow-md' 
                  : 'text-slate-400 hover:text-white bg-slate-900'
              }`}
            >
              3. Live cURL Test
            </button>
          </div>

          {/* Active Code Snippet Block */}
          <div className="relative bg-slate-950 rounded-xl p-4 border border-slate-800">
            <button
              onClick={() => {
                const textToCopy = activeTab === 'env' ? envCode : activeTab === 'service' ? reactServiceCode : curlCode;
                handleCopy(textToCopy, activeTab);
              }}
              className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1 transition-colors cursor-pointer"
            >
              {copiedTab === activeTab ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedTab === activeTab ? 'Copied' : 'Copy'}</span>
            </button>

            <pre className="text-xs font-mono text-amber-200/90 overflow-x-auto leading-relaxed pt-2">
              {activeTab === 'env' && envCode}
              {activeTab === 'service' && reactServiceCode}
              {activeTab === 'curl' && curlCode}
            </pre>
          </div>

          <div className="text-xs text-slate-400 space-y-1">
            <div className="flex items-center justify-between py-1 border-b border-slate-800">
              <span>Active Endpoint:</span>
              <span className="font-mono text-emerald-400 font-bold">https://api.gold-api.com/price/XAU/GBP</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-800">
              <span>Supported Currencies:</span>
              <span className="text-amber-300 font-medium">GBP (£), PKR (Rs), USD ($)</span>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
          >
            Close Developer View
          </button>
        </div>
      </div>
    </div>
  );
};
