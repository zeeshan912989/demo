import React, { useState, useEffect } from 'react';
import { Package, Plus, Edit2, Trash2, Clock, Sparkles, ShoppingBag, Filter, AlertCircle, Check } from 'lucide-react';
import { getProducts, saveProduct, deleteProduct } from '../services/productService';
import { calculateProductPrice } from '../services/goldPricingService';
import { formatCurrency, formatTime } from '../utils/formatters';
import { ProductModal } from './ProductModal';

export const GoldProducts = ({ base24kGramRate, currency = 'GBP', lastUpdated, apiConnected }) => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [addedToCartId, setAddedToCartId] = useState(null);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const handleOpenAddModal = () => {
    setProductToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setProductToEdit(product);
    setIsModalOpen(true);
  };

  const handleSaveProduct = (formData) => {
    const updated = saveProduct(formData);
    setProducts(updated);
  };

  const handleDeleteConfirm = () => {
    if (productToDelete) {
      const updated = deleteProduct(productToDelete.id);
      setProducts(updated);
      setProductToDelete(null);
    }
  };

  const handleAddToCart = (id) => {
    setAddedToCartId(id);
    setTimeout(() => setAddedToCartId(null), 1800);
  };

  const categories = ['All', 'Rings', 'Chains', 'Bracelets', 'Bullion'];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter((p) => (p.category || '').toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl relative">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-700 border border-amber-300/60">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 font-outfit tracking-tight">
                Gold Products Catalog
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Products priced automatically according to the current live gold rate.
              </p>
            </div>
          </div>
        </div>

        {/* Category Filters + Add Product Button */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Pills */}
          <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200/80 text-xs font-semibold">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-slate-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Add Product Button */}
          <button
            onClick={handleOpenAddModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-all cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Selling Point Banner */}
      <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-3.5 mb-8 text-xs text-amber-950 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Dynamic E-Commerce Pricing:</strong> Update the gold market rate once, and all gold product prices automatically update in real-time.
          </span>
        </div>
        <span className="text-[11px] font-mono text-emerald-700 font-bold bg-emerald-100 border border-emerald-300 px-3 py-0.5 rounded-full">
          Live Recalculating
        </span>
      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50">
          <Package className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h4 className="text-base font-bold text-slate-800">No Products in this Category</h4>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Click "+ Add Product" above to create gold jewelry or bullion items with live calculated prices.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const priceCalc = calculateProductPrice(product, base24kGramRate);
            const isInactive = product.status === 'Inactive';
            const isAdded = addedToCartId === product.id;

            return (
              <div
                key={product.id}
                className={`relative bg-white rounded-3xl border transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between overflow-hidden group ${
                  isInactive
                    ? 'border-slate-200 opacity-60'
                    : 'border-slate-200 hover:border-amber-400'
                }`}
              >
                <div>
                  {/* Product Photography Thumbnail */}
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden flex items-center justify-center border-b border-slate-100">
                    <img
                      src={product.image || '/images/ring.png'}
                      alt={product.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = '/images/ring.png';
                      }}
                    />

                    {/* Top Floating Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-[11px] font-bold text-amber-900 shadow-xs">
                        {product.category || 'Jewelry'}
                      </span>

                      {isInactive ? (
                        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-800 text-white font-bold">
                          Inactive
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-emerald-300 text-emerald-700 text-[10px] font-bold shadow-xs">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-live-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600"></span>
                          </span>
                          LIVE PRICE
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5">
                    <h3 className="text-base font-bold text-slate-900 font-outfit tracking-tight group-hover:text-amber-700 transition-colors">
                      {product.name}
                    </h3>

                    {/* Purity & Weight Tags */}
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 mt-1.5 mb-3">
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                        {product.purity}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-700 font-mono">
                        {product.weight} {product.unit === 'tola' ? 'Tola' : product.unit === 'tenGram' ? '10G' : 'g'} ({priceCalc.weightInGrams.toFixed(2)}g net)
                      </span>
                    </div>

                    {/* Price Calculation Box */}
                    <div className="py-3 px-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">
                        FINAL CALCULATED PRICE
                      </div>
                      <div className="text-2xl font-extrabold text-slate-900 font-outfit tracking-tight text-gold-gradient">
                        {formatCurrency(priceCalc.finalPrice, currency)}
                      </div>

                      <div className="mt-2 pt-2 border-t border-slate-200/80 grid grid-cols-2 gap-1 text-[10px] text-slate-500">
                        <div>
                          Gold Val: <strong className="text-slate-800 font-mono">{formatCurrency(priceCalc.goldValue, currency)}</strong>
                        </div>
                        <div className="text-right">
                          Making: <strong className="text-slate-800 font-mono">{formatCurrency(priceCalc.makingCharge, currency)}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="px-5 pb-5 pt-2 flex flex-col gap-2">
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 text-amber-400" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <div className="flex items-center gap-1" title="Timestamp from Gold API tick">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Updated: <strong className="font-mono text-slate-700">{lastUpdated ? formatTime(lastUpdated) : '—'}</strong></span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEditModal(product)}
                        className="p-1 rounded-lg text-slate-500 hover:text-amber-700 hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Edit Product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setProductToDelete(product)}
                        className="p-1 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Product Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProduct}
        productToEdit={productToEdit}
        base24kGramRate={base24kGramRate}
        currency={currency}
      />

      {/* Delete Confirmation Modal */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-sm w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-rose-600 mb-3">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-base font-bold text-slate-900 font-outfit">Delete Product?</h3>
            </div>
            <p className="text-xs text-slate-600 mb-5">
              Are you sure you want to delete <strong className="text-slate-900">"{productToDelete.name}"</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setProductToDelete(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-500 cursor-pointer shadow-md shadow-rose-600/20"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
