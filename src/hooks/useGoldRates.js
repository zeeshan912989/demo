import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchGoldRates, getApiConfigInfo, getCachedMarketData } from '../services/goldRateService';

const DEFAULT_REFRESH_INTERVAL = 360; // 360 seconds (6 minutes)

export const useGoldRates = () => {
  const [currency, setCurrency] = useState('GBP');
  
  // Instant 0ms Hydration from localStorage
  const initialCache = getCachedMarketData('GBP');
  const [marketData, setMarketData] = useState(initialCache);
  const [loading, setLoading] = useState(!initialCache);
  const [isUpdating, setIsUpdating] = useState(false);
  const [apiConnected, setApiConnected] = useState(Boolean(initialCache));
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(DEFAULT_REFRESH_INTERVAL);
  const [apiCallCount, setApiCallCount] = useState(initialCache?.apiCallCount || 0);

  const countdownTimerRef = useRef(null);

  // Core refresh trigger (Background Stale-While-Revalidate)
  const loadRates = useCallback(async (isManual = false, targetCurrency = currency) => {
    try {
      if (isManual) {
        setIsUpdating(true);
      }

      const response = await fetchGoldRates({ currency: targetCurrency });
      
      if (response.data) {
        setMarketData(response.data);
        if (response.data.apiCallCount) {
          setApiCallCount(response.data.apiCallCount);
        }
      }

      if (response.success && response.apiConnected) {
        setApiConnected(true);
        setError(null);
      } else {
        setApiConnected(false);
        setError(response.errorMsg || 'API Connection Error');
      }
    } catch (err) {
      console.error('Error in useGoldRates:', err);
      setApiConnected(false);
      setError('API Connection Error');
    } finally {
      setLoading(false);
      setIsUpdating(false);
      setCountdown(DEFAULT_REFRESH_INTERVAL);
    }
  }, [currency]);

  // Instant Currency Switch & Background API Fetch
  useEffect(() => {
    const cached = getCachedMarketData(currency);
    if (cached) {
      setMarketData(cached);
      setLoading(false);
    } else {
      setLoading(true);
    }
    loadRates(false, currency);
  }, [currency]);

  // Automatic countdown timer loop (360s = 6 mins)
  useEffect(() => {
    countdownTimerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          loadRates(false, currency);
          return DEFAULT_REFRESH_INTERVAL;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (countdownTimerRef.current) {
        clearInterval(countdownTimerRef.current);
      }
    };
  }, [loadRates, currency]);

  const handleManualRefresh = () => {
    if (!isUpdating) {
      loadRates(true, currency);
    }
  };

  const handleCurrencyChange = (newCurrency) => {
    if (newCurrency !== currency) {
      setCurrency(newCurrency);
    }
  };

  return {
    currency,
    setCurrency: handleCurrencyChange,
    marketData,
    loading,
    isUpdating,
    apiConnected,
    error,
    countdown,
    nextUpdateSeconds: countdown,
    apiCallCount,
    refreshRates: handleManualRefresh,
    apiConfig: getApiConfigInfo(),
  };
};
