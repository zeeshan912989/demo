import React, { useState } from 'react';
import { useGoldRates } from './hooks/useGoldRates';
import { Header } from './components/Header';
import { DemoBanner } from './components/DemoBanner';
import { Hero } from './components/Hero';
import { RateCard } from './components/RateCard';
import { GoldProducts } from './components/GoldProducts';
import { MarketStatus } from './components/MarketStatus';
import { StatisticsCard } from './components/StatisticsCard';
import { GoldCalculator } from './components/GoldCalculator';
import { ApiDocModal } from './components/ApiDocModal';
import { Footer } from './components/Footer';
import { LoadingState } from './components/LoadingState';
import { Layers, Flame } from 'lucide-react';

export default function App() {
  const {
    currency,
    setCurrency,
    marketData,
    loading,
    isUpdating,
    apiConnected,
    lastUpdated,
    nextUpdateSeconds,
    apiCallCount,
    refreshRates,
    apiConfig,
  } = useGoldRates();

  const [isApiModalOpen, setIsApiModalOpen] = useState(false);

  if (loading && !marketData) {
    return <LoadingState />;
  }

  const rate24k = marketData?.purities?.find((p) => p.id === '24k');
  const purities = marketData?.purities || [];
  const base24kGramRate = rate24k?.pricePerGram || 0;

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 font-sans selection:bg-amber-500/30 selection:text-amber-300 flex flex-col justify-between">
      
      <div>
        {/* Customer Demo Banner */}
        <DemoBanner onOpenApiModal={() => setIsApiModalOpen(true)} />

        {/* Financial Header */}
        <Header
          currency={currency}
          onCurrencyChange={setCurrency}
          lastUpdated={marketData?.lastUpdated}
          isUpdating={isUpdating}
          apiConnected={apiConnected}
          onRefresh={refreshRates}
          onOpenApiModal={() => setIsApiModalOpen(true)}
        />

        {/* Hero Section */}
        <Hero
          currency={currency}
          rate24k={rate24k}
          isUpdating={isUpdating}
          nextUpdateSeconds={nextUpdateSeconds}
        />

        {/* Main Content Dashboard */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
          
          {/* Section 1: Gold Rate Cards (24K, 22K, 21K, 18K) */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Layers className="w-4 h-4" />
                </div>
                <h2 className="text-xl font-bold text-white font-outfit tracking-tight">
                  Spot Rates by Purity ({currency})
                </h2>
              </div>
              <span className="text-xs text-slate-400 font-medium hidden sm:block">
                Source: <strong className="text-emerald-400 font-mono">api.gold-api.com</strong> • Auto Refresh: <strong className="text-amber-300">Every 360s (6 Mins)</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {purities.map((item) => (
                <RateCard
                  key={item.id}
                  item={item}
                  currency={currency}
                  lastUpdated={marketData?.lastUpdated}
                  isUpdating={isUpdating}
                />
              ))}
            </div>
          </section>

          {/* Section 2: Gold Products Catalog (Replaces Price Chart) */}
          <section>
            <GoldProducts
              base24kGramRate={base24kGramRate}
              currency={currency}
              lastUpdated={marketData?.lastUpdated}
              apiConnected={apiConnected}
            />
          </section>

          {/* Section 3: Market Telemetry & API Status */}
          <section>
            <MarketStatus
              currency={currency}
              marketData={marketData}
              lastUpdated={marketData?.lastUpdated}
              nextUpdateSeconds={nextUpdateSeconds}
              apiConnected={apiConnected}
              apiCallCount={apiCallCount}
              isUpdating={isUpdating}
            />
          </section>

          {/* Section 4: Key Demo Statistics Grid */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Flame className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-bold text-white font-outfit tracking-tight">
                Market Summary Statistics ({currency})
              </h2>
            </div>
            <StatisticsCard
              currency={currency}
              rate24k={rate24k}
              apiCallCount={apiCallCount}
            />
          </section>

          {/* Section 5: Gold Weight & Purity Calculator */}
          <section>
            <GoldCalculator
              currency={currency}
              purities={purities}
            />
          </section>

        </main>
      </div>

      {/* Developer API Setup Modal */}
      <ApiDocModal
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        apiConfig={apiConfig}
      />

      {/* Production Footer */}
      <Footer onOpenApiModal={() => setIsApiModalOpen(true)} />

    </div>
  );
}
