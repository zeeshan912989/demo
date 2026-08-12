/**
 * Gold Purity Metadata Definitions
 */
export const GOLD_PURITIES_META = [
  {
    id: '24k',
    karat: '24K Gold',
    purity: '99.9% Pure Fine Gold',
    purityFactor: 1.0,
    tag: 'Bullion Grade',
  },
  {
    id: '22k',
    karat: '22K Gold',
    purity: '91.6% Pure Jewelry Gold',
    purityFactor: 22 / 24,
    tag: 'Standard Jewelry',
  },
  {
    id: '21k',
    karat: '21K Gold',
    purity: '87.5% Pure Traditional Gold',
    purityFactor: 21 / 24,
    tag: 'Traditional Wear',
  },
  {
    id: '18k',
    karat: '18K Gold',
    purity: '75.0% Pure Modern Gold',
    purityFactor: 18 / 24,
    tag: 'Ornamental / Stones',
  },
];

export const STORAGE_KEYS = {
  PREVIOUS_PRICE: 'gold_api_previous_price',
  OBSERVATIONS: 'gold_api_todays_observations',
  HISTORY: 'gold_api_price_history',
};
