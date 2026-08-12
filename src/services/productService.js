const PRODUCTS_STORAGE_KEY = 'gold_demo_products';

export const DEFAULT_PRODUCT_IMAGES = [
  { id: 'ring', label: '18K Diamond Ring', url: '/images/ring.png' },
  { id: 'chain', label: '22K Gold Chain', url: '/images/chain.png' },
  { id: 'bracelet', label: '21K Gold Bracelet', url: '/images/bracelet.png' },
  { id: 'bar', label: '24K Gold Bar', url: '/images/bar.png' },
];

const INITIAL_DEMO_PRODUCTS = [
  {
    id: 'prod_1',
    name: 'Royal Bridal Gold Ring',
    category: 'Rings',
    purity: '18K',
    weight: 5,
    unit: 'gram',
    makingCharge: 10,
    makingChargeType: 'percentage',
    additionalCharge: 15,
    status: 'Active',
    image: '/images/ring.png',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_2',
    name: 'Classic Cuban Gold Chain',
    category: 'Chains',
    purity: '22K',
    weight: 10,
    unit: 'gram',
    makingCharge: 25,
    makingChargeType: 'fixed',
    additionalCharge: 10,
    status: 'Active',
    image: '/images/chain.png',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_3',
    name: 'Handcrafted Heritage Bracelet',
    category: 'Bracelets',
    purity: '21K',
    weight: 8,
    unit: 'gram',
    makingCharge: 12,
    makingChargeType: 'percentage',
    additionalCharge: 0,
    status: 'Active',
    image: '/images/bracelet.png',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_4',
    name: '24K 999.9 Fine Gold Bullion Bar',
    category: 'Bullion',
    purity: '24K',
    weight: 1,
    unit: 'tola',
    makingCharge: 5,
    makingChargeType: 'fixed',
    additionalCharge: 0,
    status: 'Active',
    image: '/images/bar.png',
    createdAt: new Date().toISOString(),
  },
];

/**
 * Fetch all products from localStorage (or return defaults on first load)
 */
export const getProducts = () => {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_PRODUCTS));
      return INITIAL_DEMO_PRODUCTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_DEMO_PRODUCTS;
  } catch (e) {
    return INITIAL_DEMO_PRODUCTS;
  }
};

/**
 * Save product (Add new or Update existing)
 */
export const saveProduct = (productData) => {
  try {
    const currentProducts = getProducts();
    let updatedList = [];

    if (productData.id) {
      // Update existing
      updatedList = currentProducts.map((item) =>
        item.id === productData.id ? { ...item, ...productData, updatedAt: new Date().toISOString() } : item
      );
    } else {
      // Create new
      const newProduct = {
        ...productData,
        id: `prod_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        createdAt: new Date().toISOString(),
      };
      updatedList = [newProduct, ...currentProducts];
    }

    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(updatedList));
    return updatedList;
  } catch (e) {
    console.error('Error saving product:', e);
    return getProducts();
  }
};

/**
 * Delete product by ID
 */
export const deleteProduct = (productId) => {
  try {
    const currentProducts = getProducts();
    const filtered = currentProducts.filter((item) => item.id !== productId);
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(filtered));
    return filtered;
  } catch (e) {
    console.error('Error deleting product:', e);
    return getProducts();
  }
};
