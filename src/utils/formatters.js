/**
 * Format currency dynamically for GBP (£), PKR (Rs), USD ($), EUR (€)
 */
export const formatCurrency = (amount, currencyCode = 'GBP') => {
  if (amount === undefined || amount === null || isNaN(amount)) return '—';

  const code = (currencyCode || 'GBP').toUpperCase();

  if (code === 'GBP' || code === 'GBP (£)' || code === '£') {
    const formatted = amount < 10000 
      ? amount.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : Math.round(amount).toLocaleString('en-GB');
    return `£ ${formatted}`;
  }

  if (code === 'USD' || code === 'USD ($)' || code === '$') {
    const formatted = amount < 10000 
      ? amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : Math.round(amount).toLocaleString('en-US');
    return `$ ${formatted}`;
  }

  if (code === 'PKR' || code === 'PKR (RS)' || code === 'RS') {
    return `Rs ${Math.round(amount).toLocaleString('en-PK')}`;
  }

  return `${code} ${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

/**
 * Format percentage change with +/- sign, or '—' if no previous price
 */
export const formatPercentage = (value) => {
  if (value === undefined || value === null || isNaN(value)) return '—';
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
};

/**
 * Format time to HH:MM:SS AM/PM from actual API timestamp
 */
export const formatTime = (dateInput) => {
  if (!dateInput) return '—';
  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return '—';
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
};

/**
 * Format date and time
 */
export const formatDateTime = (dateInput) => {
  if (!dateInput) return '—';
  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }) + ' at ' + formatTime(date);
};

/**
 * Calculate weights for 1 Tola, 10 Grams, 1 Gram, and 1 Troy Ounce based on Tola base price
 * Standard mathematical conversion factor: 1 Tola = 11.6638 grams
 */
export const calculateWeights = (tolaPrice) => {
  if (!tolaPrice || isNaN(tolaPrice)) return { tola: 0, tenGram: 0, gram: 0, ounce: 0 };

  const GRAMS_PER_TOLA = 11.6638;
  const pricePerGram = tolaPrice / GRAMS_PER_TOLA;
  const pricePer10Gram = pricePerGram * 10;
  const pricePerOunce = pricePerGram * 31.1035;

  return {
    tola: tolaPrice,
    tenGram: pricePer10Gram,
    gram: pricePerGram,
    ounce: pricePerOunce
  };
};
