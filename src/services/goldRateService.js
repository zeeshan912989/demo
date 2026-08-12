import { GOLD_PURITIES_META, STORAGE_KEYS } from '../data/mockGoldData';

const GRAMS_PER_TOLA = 11.6638;
const DEFAULT_API_URL = import.meta.env.VITE_GOLD_API_URL || 'https://api.gold-api.com/price/XAU/GBP';

let lastSuccessfulMarketData = null;
let successfulApiCallCount = 0;

const CACHE_KEY_PREFIX = 'gold_api_last_data_';
const PREVIOUS_PRICE_KEY_PREFIX = 'gold_previous_price_';

/**
 * Read cached market data instantly from localStorage for 0ms initial render
 */
export const getCachedMarketData = (currency = 'GBP') => {
  try {
    const raw = localStorage.getItem(`${CACHE_KEY_PREFIX}${currency.toUpperCase()}`);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    // Ignore storage parse error
  }
  return lastSuccessfulMarketData;
};

/**
 * Save market data to localStorage for instant hydration on next load
 */
const saveCachedMarketData = (currency, data) => {
  try {
    localStorage.setItem(`${CACHE_KEY_PREFIX}${currency.toUpperCase()}`, JSON.stringify(data));
  } catch (e) {
    // Ignore storage quota error
  }
};

/**
 * Get stored observations for High/Low calculation from localStorage
 */
const getStoredObservations = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.OBSERVATIONS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const today = new Date().toISOString().split('T')[0];
    return Array.isArray(parsed) ? parsed.filter(obs => obs.date === today) : [];
  } catch (e) {
    return [];
  }
};

/**
 * Store a new observation for today's High/Low tracking
 */
const storeObservation = (tola24k) => {
  try {
    const observations = getStoredObservations();
    const today = new Date().toISOString().split('T')[0];
    observations.push({ date: today, price: tola24k, timestamp: Date.now() });
    localStorage.setItem(STORAGE_KEYS.OBSERVATIONS, JSON.stringify(observations));
    return observations;
  } catch (e) {
    return [{ date: new Date().toISOString().split('T')[0], price: tola24k, timestamp: Date.now() }];
  }
};

/**
 * Get stored previous tick price & timestamp for GBP
 */
const getPreviousPrice = (currency = 'GBP') => {
  try {
    const key = `${PREVIOUS_PRICE_KEY_PREFIX}${currency.toUpperCase()}`;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.price !== 'number' || !parsed.timestamp) return null;

    // Session validation: ignore previous price if older than 1 hour (3600000ms)
    const ageMs = Date.now() - new Date(parsed.timestamp).getTime();
    if (ageMs > 3600000 || ageMs < 0) {
      return null;
    }
    return parsed;
  } catch (e) {
    return null;
  }
};

/**
 * Store current live API price & timestamp in localStorage for next tick comparison
 */
const setPreviousPrice = (currency, price, timestamp) => {
  try {
    const key = `${PREVIOUS_PRICE_KEY_PREFIX}${currency.toUpperCase()}`;
    const payload = {
      price: price,
      timestamp: timestamp || new Date().toISOString(),
    };
    localStorage.setItem(key, JSON.stringify(payload));
  } catch (e) {
    // Ignore storage errors
  }
};

/**
 * Primary API Fetcher: Fetch live Gold Rates directly from https://api.gold-api.com/price/XAU/GBP
 */
export const fetchGoldRates = async ({ currency = 'GBP' } = {}) => {
  const targetCurrency = 'GBP';
  const endpoint = `https://api.gold-api.com/price/XAU/GBP`;

  // Create AbortController with 6-second timeout for fast fallback
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API HTTP Error: ${response.status}`);
    }

    const rawData = await response.json();

    if (rawData.error || !rawData.price || typeof rawData.price !== 'number') {
      throw new Error(rawData.error || 'Invalid API price payload');
    }

    successfulApiCallCount += 1;

    // Source of Truth: 24K Price per Gram from API (1 Troy Ounce = 31.1035 grams)
    const priceGram24k = rawData.price_gram_24k || (rawData.price / 31.1035);
    const tola24k = priceGram24k * GRAMS_PER_TOLA;
    const apiTimestamp = rawData.updatedAt
      ? new Date(rawData.updatedAt).toISOString()
      : (rawData.timestamp ? new Date(rawData.timestamp * 1000).toISOString() : new Date().toISOString());

    // Read previous tick price for GBP
    const prevTickData = getPreviousPrice(targetCurrency);
    
    let changeAmount = null;
    let changePercent = null;
    let isUp = null;

    if (prevTickData && typeof prevTickData.price === 'number' && prevTickData.price > 0) {
      const prevTola24k = prevTickData.price;
      const diff = tola24k - prevTola24k;
      changeAmount = Math.abs(diff);
      changePercent = ((tola24k - prevTola24k) / prevTola24k) * 100;
      isUp = diff >= 0;
    }

    // Save CURRENT live price & timestamp to localStorage for NEXT tick comparison
    setPreviousPrice(targetCurrency, tola24k, apiTimestamp);

    // Save observation for High/Low calculation
    const todaysObs = storeObservation(tola24k);
    const obsPrices = todaysObs.map(o => o.price);
    const high24h = Math.max(...obsPrices);
    const low24h = Math.min(...obsPrices);

    // Calculate exact purities mathematically based on 24K base
    const purities = GOLD_PURITIES_META.map(meta => {
      const gramPrice = priceGram24k * meta.purityFactor;
      const tolaPrice = gramPrice * GRAMS_PER_TOLA;
      
      let purityChangeAmount = null;
      let purityChangePercent = null;
      if (changeAmount !== null) {
        purityChangeAmount = changeAmount * meta.purityFactor;
        purityChangePercent = changePercent;
      }

      return {
        id: meta.id,
        karat: meta.karat,
        purity: meta.purity,
        purityFactor: meta.purityFactor,
        tolaPrice: tolaPrice,
        pricePerGram: gramPrice,
        high24h: high24h * meta.purityFactor,
        low24h: low24h * meta.purityFactor,
        changeAmount: purityChangeAmount,
        changePercent: purityChangePercent !== null ? Number(purityChangePercent.toFixed(2)) : null,
        isUp: isUp,
        tag: meta.tag,
      };
    });

    const formattedData = {
      baseCurrency: targetCurrency,
      lastUpdated: apiTimestamp,
      marketStatus: 'Open',
      apiCallCount: successfulApiCallCount,
      rawApi: rawData,
      purities: purities,
    };

    lastSuccessfulMarketData = formattedData;
    saveCachedMarketData(targetCurrency, formattedData);

    return {
      success: true,
      apiConnected: true,
      apiUrl: endpoint,
      timestamp: apiTimestamp,
      data: formattedData,
    };
  } catch (err) {
    clearTimeout(timeoutId);
    console.error('Gold API request timeout/error:', err);

    const cachedData = getCachedMarketData(targetCurrency) || lastSuccessfulMarketData;

    return {
      success: false,
      apiConnected: false,
      apiUrl: endpoint,
      errorMsg: err.name === 'AbortError' ? 'API Request Timed Out (Serving Cached Rate)' : (err.message || 'API Connection Error'),
      data: cachedData,
    };
  }
};

/**
 * Inspection info for API Modal
 */
export const getApiConfigInfo = () => ({
  endpoint: DEFAULT_API_URL,
  provider: 'api.gold-api.com',
  currency: 'GBP',
  symbol: '£',
  autoRefreshIntervalSeconds: 360,
  successfulCallsCount: successfulApiCallCount,
});
