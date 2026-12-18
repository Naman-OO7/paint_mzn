import React, { useState } from 'react';
import { X, Check, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
  onBookSiteVisit: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBookSiteVisit,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('4 Litre');
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  if (!product) return null;

  const getSizeMultiplier = (size: string) => {
    if (size.includes('20')) return 19;
    if (size.includes('10')) return 9.7;
    if (size.includes('4')) return 3.9;
    if (size.includes('500')) return 0.55;
    return 1;
  };

  const totalPrice = Math.round(product.pricePerLiter * getSizeMultiplier(selectedSize) * qty);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-nav animate-in fade-in duration-150">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border-2 border-[#c5a059]/40 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header in Royal Green */}
        <div className="bg-[#071e16] text-[#e5c57a] p-5 flex items-center justify-between border-b border-[#c5a059]/30">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="font-bold text-[#d4af37] uppercase tracking-widest">{product.brand}</span>
            <span className="text-[#c5a059]/40">•</span>
            <span className="text-[#f3e5ab]/80 uppercase">{product.category}</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#f3e5ab] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Image */}
            <div className="md:col-span-5 bg-[#faf7f2] rounded-2xl p-6 border border-[#ece4d6] flex items-center justify-center h-64">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = product.fallbackImage;
                }}
                className="max-h-full max-w-full object-contain drop-shadow-lg"
              />
            </div>

            {/* Title & Key Specs */}
            <div className="md:col-span-7">
              <h3 className="text-2xl font-bold text-[#0b2e23] font-luxury leading-tight mb-1">
                {product.name}
              </h3>
              <p className="text-xs font-semibold text-[#c5a059] mb-3">{product.tagline}</p>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">{product.description}</p>

              {/* Spec Badges */}
              <div className="grid grid-cols-3 gap-2 bg-[#faf7f2] p-3 rounded-xl border border-[#ece4d6] text-center mb-4 text-xs">
                <div>
                  <span className="text-[10px] text-gray-400 block">Sheen Finish</span>
                  <span className="font-bold text-gray-800">{product.sheen}</span>
                </div>
                <div className="border-x border-gray-200">
                  <span className="text-[10px] text-gray-400 block">Washability</span>
                  <span className="font-bold text-[#0f382c]">{product.washability}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block">Warranty</span>
                  <span className="font-bold text-gray-800">{product.warranty}</span>
                </div>
              </div>

              {/* Size Select */}
              <div className="mb-4">
                <label className="block text-xs font-bold text-[#0b2e23] mb-1.5">
                  Available Packaging Sizes:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        selectedSize === s
                          ? 'bg-[#0f382c] text-[#f3e5ab] border border-[#c5a059] shadow-xs'
                          : 'bg-[#faf7f2] text-gray-700 hover:bg-[#ece4d6] border border-[#ece4d6]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity and Price */}
              <div className="flex items-center justify-between p-3 bg-[#faf7f2] rounded-xl border border-[#c5a059]/40">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-700">Quantity:</span>
                  <div className="flex items-center border border-[#ece4d6] rounded-lg bg-white">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 text-xs font-bold cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-bold font-mono">{qty}</span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 text-xs font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-gray-500 block">Total Est. Price</span>
                  <span className="text-base font-black text-[#0b2e23] font-mono">
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Formulations & Laboratory Highlights */}
          <div>
            <h4 className="text-xs font-bold text-[#0b2e23] uppercase tracking-wider mb-2">
              Key Formulation Benefits:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {product.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2.5 p-2 bg-[#faf7f2] rounded-lg border border-[#ece4d6]">
                  <Check className="w-3.5 h-3.5 text-[#0f382c] flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="p-4 bg-[#faf7f2] border-t border-[#ece4d6] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              onBookSiteVisit();
            }}
            className="text-xs text-[#0f382c] font-bold hover:underline cursor-pointer"
          >
            Want a supervisor to inspect your walls? Book site visit &rarr;
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleAdd}
              className="flex-1 sm:flex-none px-6 py-2.5 bg-[#0f382c] hover:bg-[#07261c] border border-[#c5a059] active:scale-95 text-[#f3e5ab] text-xs font-bold rounded-full shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 text-[#d4af37]" />
                  <span>Added to Quote Cart</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4 text-[#d4af37]" />
                  <span>Add to Cart (₹{totalPrice.toLocaleString()})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
