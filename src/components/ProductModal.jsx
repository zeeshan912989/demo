import React, { useState, useEffect } from 'react';
import { X, Save, Scale, Tag, Sparkles, Image as ImageIcon } from 'lucide-react';
import { calculateProductPrice } from '../services/goldPricingService';
import { DEFAULT_PRODUCT_IMAGES } from '../services/productService';
import { formatCurrency } from '../utils/formatters';

export const ProductModal = ({ isOpen, onClose, onSave, productToEdit, base24kGramRate, currency = 'GBP' }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Rings',
    purity: '22K',
    weight: '1',
    unit: 'gram',
    makingCharge: '10',
    makingChargeType: 'percentage',
    additionalCharge: '0',
    status: 'Active',
    image: '/images/ring.png',
  });

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        id: productToEdit.id,
        name: productToEdit.name || '',
        category: productToEdit.category || 'Rings',
        purity: productToEdit.purity || '22K',
        weight: productToEdit.weight !== undefined ? String(productToEdit.weight) : '1',
        unit: productToEdit.unit || 'gram',
        makingCharge: productToEdit.makingCharge !== undefined ? String(productToEdit.makingCharge) : '0',
        makingChargeType: productToEdit.makingChargeType || 'percentage',
        additionalCharge: productToEdit.additionalCharge !== undefined ? String(productToEdit.additionalCharge) : '0',
        status: productToEdit.status || 'Active',
        image: productToEdit.image || '/images/ring.png',
      });
    } else {
      setFormData({
        name: '',
        category: 'Rings',
        purity: '22K',
        weight: '1',
        unit: 'gram',
        makingCharge: '10',
        makingChargeType: 'percentage',
        additionalCharge: '0',
        status: 'Active',
        image: '/images/ring.png',
      });
    }
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    onSave({
      ...formData,
      weight: parseFloat(formData.weight) || 0,
      makingCharge: parseFloat(formData.makingCharge) || 0,
      additionalCharge: parseFloat(formData.additionalCharge) || 0,
    });
    onClose();
  };

  const priceCalc = calculateProductPrice(formData, base24kGramRate);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden relative text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-700 border border-amber-300">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-outfit">
                {productToEdit ? 'Edit Gold Product' : 'Add New Gold Product'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Priced automatically based on current live 24K rate
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          
          {/* Product Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Royal Bridal Gold Ring"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 font-medium text-xs focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
            />
          </div>

          {/* Product Image Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
              Select Product Photo
            </label>
            <div className="grid grid-cols-4 gap-2 mb-2">
              {DEFAULT_PRODUCT_IMAGES.map((img) => (
                <button
                  type="button"
                  key={img.id}
                  onClick={() => setFormData({ ...formData, image: img.url })}
                  className={`h-16 rounded-xl border overflow-hidden p-1 transition-all cursor-pointer ${
                    formData.image === img.url
                      ? 'border-amber-500 ring-2 ring-amber-500/20 bg-amber-50'
                      : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <img src={img.url} alt={img.label} className="w-full h-full object-cover rounded-lg" />
                </button>
              ))}
            </div>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="Or paste custom image URL"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-700 font-mono text-[11px] focus:outline-none focus:border-amber-500 focus:bg-white"
            />
          </div>

          {/* Category & Purity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 text-xs font-medium focus:outline-none focus:border-amber-500 focus:bg-white cursor-pointer"
              >
                <option value="Rings">Rings</option>
                <option value="Chains">Chains</option>
                <option value="Bracelets">Bracelets</option>
                <option value="Necklaces">Necklaces</option>
                <option value="Earrings">Earrings</option>
                <option value="Bullion">Bullion & Coins</option>
                <option value="Ornaments">Other Ornaments</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Gold Purity (Karat)
              </label>
              <select
                value={formData.purity}
                onChange={(e) => setFormData({ ...formData, purity: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 text-xs font-bold focus:outline-none focus:border-amber-500 focus:bg-white cursor-pointer"
              >
                <option value="24K">24K (99.9% Pure)</option>
                <option value="22K">22K (91.6% Pure)</option>
                <option value="21K">21K (87.5% Pure)</option>
                <option value="18K">18K (75.0% Pure)</option>
              </select>
            </div>
          </div>

          {/* Weight & Weight Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Weight
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="any"
                  min="0.01"
                  required
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 font-mono text-xs font-bold focus:outline-none focus:border-amber-500 focus:bg-white"
                  placeholder="e.g. 5"
                />
                <Scale className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Weight Unit
              </label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white cursor-pointer"
              >
                <option value="gram">Gram (g)</option>
                <option value="tenGram">10 Gram</option>
                <option value="tola">Tola (11.6638g)</option>
              </select>
            </div>
          </div>

          {/* Making Charge & Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Making Charge
              </label>
              <input
                type="number"
                step="any"
                min="0"
                value={formData.makingCharge}
                onChange={(e) => setFormData({ ...formData, makingCharge: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 font-mono text-xs font-bold focus:outline-none focus:border-amber-500 focus:bg-white"
                placeholder="e.g. 10"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Making Charge Type
              </label>
              <select
                value={formData.makingChargeType}
                onChange={(e) => setFormData({ ...formData, makingChargeType: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white cursor-pointer"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount ({currency})</option>
              </select>
            </div>
          </div>

          {/* Additional Charge & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Additional Charge ({currency})
              </label>
              <input
                type="number"
                step="any"
                min="0"
                value={formData.additionalCharge}
                onChange={(e) => setFormData({ ...formData, additionalCharge: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 font-mono text-xs font-bold focus:outline-none focus:border-amber-500 focus:bg-white"
                placeholder="e.g. 0"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Product Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 text-xs font-semibold focus:outline-none focus:border-amber-500 focus:bg-white cursor-pointer"
              >
                <option value="Active">Active (Live Prices)</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Live Price Calculation Preview */}
          <div className="bg-gradient-to-br from-amber-50 to-slate-50 border border-amber-300 rounded-2xl p-4 text-center mt-2">
            <div className="text-[11px] text-amber-800 font-bold uppercase tracking-wider flex items-center justify-center gap-1 mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Live Calculated Price Preview
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-outfit text-gold-gradient my-1">
              {formatCurrency(priceCalc.finalPrice, currency)}
            </div>
            <div className="text-[11px] text-slate-600 flex items-center justify-around pt-2 border-t border-slate-200">
              <span>Gold Val: <strong className="text-slate-900">{formatCurrency(priceCalc.goldValue, currency)}</strong></span>
              <span>Making: <strong className="text-slate-900">{formatCurrency(priceCalc.makingCharge, currency)}</strong></span>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Product</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
