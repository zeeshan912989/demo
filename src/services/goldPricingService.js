const GRAMS_PER_TOLA = 11.6638;

/**
 * Convert weight in any unit (Gram, 10 Gram, Tola) into grams
 */
export const convertWeightToGrams = (weight, unit = 'gram') => {
  const numWeight = parseFloat(weight) || 0;
  const normalizedUnit = (unit || 'gram').toLowerCase();

  if (normalizedUnit === 'tola') return numWeight * GRAMS_PER_TOLA;
  if (normalizedUnit === 'tengram' || normalizedUnit === '10gram' || normalizedUnit === '10g') return numWeight * 10;
  return numWeight; // Grams
};

/**
 * Convert Karat string (e.g. '24k', '22k', '21k', '18k') to numeric factor (e.g. 24/24, 22/24)
 */
export const getPurityFactor = (purityStr) => {
  const clean = (purityStr || '24k').toLowerCase().replace('k', '').trim();
  const karat = parseInt(clean, 10) || 24;
  return karat / 24;
};

/**
 * Centralized Pricing Service: Calculates exact Gold Value, Making Charges, and Final Price
 * based on current live 24K per-gram rate.
 */
export const calculateProductPrice = (product, base24kGramRate) => {
  if (!product || !base24kGramRate || isNaN(base24kGramRate)) {
    return {
      goldValue: 0,
      makingCharge: 0,
      additionalCharge: 0,
      finalPrice: 0,
      weightInGrams: 0,
      purityGramRate: 0,
    };
  }

  const weightInGrams = convertWeightToGrams(product.weight, product.unit);
  const purityFactor = getPurityFactor(product.purity);
  const purityGramRate = base24kGramRate * purityFactor;

  const goldValue = purityGramRate * weightInGrams;

  // Calculate Making Charge (Fixed vs Percentage)
  const makingValue = parseFloat(product.makingCharge) || 0;
  const makingType = (product.makingChargeType || 'percentage').toLowerCase();
  
  const makingCharge = makingType === 'percentage'
    ? (goldValue * (makingValue / 100))
    : makingValue;

  const additionalCharge = parseFloat(product.additionalCharge) || 0;

  const finalPrice = goldValue + makingCharge + additionalCharge;

  return {
    goldValue,
    makingCharge,
    additionalCharge,
    finalPrice,
    weightInGrams,
    purityGramRate,
  };
};
