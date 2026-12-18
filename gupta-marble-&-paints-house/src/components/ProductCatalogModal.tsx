import React, { useState } from 'react';
import { X, Search, ShoppingCart, Check } from 'lucide-react';
import { FEATURED_PRODUCTS } from '../data/mockData';
import { Product } from '../types';

interface ProductCatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
  initialBrand?: string;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
  onOpenProductDetail: (product: Product) => void;
}

export const ProductCatalogModal: React.FC<ProductCatalogModalProps> = ({
  isOpen,
  onClose,
  initialCategory,
  initialBrand,
  onAddToCart,
  onOpenProductDetail,
}) => {
  const [selectedCat, setSelectedCat] = useState<string>(initialCategory || 'all');
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand || 'all');
  const [search, setSearch] = useState('');
  const [addedId, setAddedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'interior', label: 'Interior Emulsions' },
    { id: 'exterior', label: 'Exterior Weatherproof' },
    { id: 'waterproofing', label: 'Waterproofing' },
    { id: 'wood', label: 'Wood Finishes & PU' },
    { id: 'texture', label: 'Textures & Stucco' },
  ];

  const brands = ['all', 'Asian Paints', 'Berger', 'Jotun', 'Nippon', 'Wembley', 'Dr. Fixit'];

  const filtered = FEATURED_PRODUCTS.filter((p) => {
    const matchesCat = selectedCat === 'all' || p.category === selectedCat;
    const matchesBrand = selectedBrand === 'all' || p.brand === selectedBrand;
    const matchesSearch =
      search.trim() === '' ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.tagline.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesBrand && matchesSearch;
  });

  const handleAdd = (product: Product) => {
    onAddToCart(product, product.sizes[0] || '1 Litre', 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-nav animate-in fade-in duration-150">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border-2 border-[#c5a059]/40 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header in Royal Green */}
        <div className="bg-[#071e16] text-[#e5c57a] p-5 sm:p-6 flex items-center justify-between border-b border-[#c5a059]/30">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold font-luxury text-[#f3e5ab]">
              Muzaffarnagar Paint &amp; Chemical Depot
            </h3>
            <p className="text-xs text-[#c5a059]">
              Showing 100% genuine factory-batched paints with company seal
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#f3e5ab] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 bg-[#faf7f2] border-b border-[#ece4d6] flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 no-scrollbar">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCat(c.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCat === c.id
                    ? 'bg-[#0f382c] text-[#f3e5ab] border border-[#c5a059] shadow-sm'
                    : 'bg-white text-gray-700 hover:bg-[#ece4d6] border border-[#ece4d6]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Brand Filter & Search */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="text-xs bg-white border border-[#c5a059]/40 rounded-lg px-2.5 py-2 font-medium text-gray-800 focus:outline-none focus:ring-1 focus:ring-[#0f382c]"
            >
              <option value="all">All Brands</option>
              {brands.filter((b) => b !== 'all').map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <div className="relative flex-1 md:w-48">
              <input
                type="text"
                placeholder="Search catalog..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-7 pr-3 py-1.5 text-xs bg-white border border-[#c5a059]/40 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0f382c]"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2 top-2" />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-2xl border border-[#ece4d6] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#c5a059] transition-all flex flex-col justify-between"
            >
              <div>
                {/* Product Image */}
                <div 
                  onClick={() => onOpenProductDetail(prod)}
                  className="h-44 bg-[#faf7f2] p-4 relative flex items-center justify-center cursor-pointer group"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = prod.fallbackImage;
                    }}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                  />
                  {prod.badge && (
                    <span className="absolute top-2 left-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#071e16] text-[#e5c57a] border border-[#c5a059]/40 shadow-xs">
                      {prod.badge}
                    </span>
                  )}
                </div>

                {/* Body Details */}
                <div className="p-4">
                  <div className="text-[10px] font-bold text-[#c5a059] uppercase tracking-wider mb-1">
                    {prod.brand} • {prod.category}
                  </div>
                  <h4 
                    onClick={() => onOpenProductDetail(prod)}
                    className="text-base font-bold text-[#0b2e23] leading-snug cursor-pointer hover:text-[#1b5e4b] transition-colors font-luxury"
                  >
                    {prod.name}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{prod.tagline}</p>

                  <div className="mt-3 flex items-center gap-3 text-xs text-gray-600 bg-[#faf7f2] p-2 rounded-lg border border-[#ece4d6]">
                    <div>
                      <span className="text-[10px] text-gray-400 block">Sheen</span>
                      <strong className="text-gray-800">{prod.sheen}</strong>
                    </div>
                    <div className="border-l border-gray-200 pl-3">
                      <span className="text-[10px] text-gray-400 block">Warranty</span>
                      <strong className="text-gray-800">{prod.warranty}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price & Add to Cart */}
              <div className="p-4 pt-0">
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 block">Starts from</span>
                    <span className="text-sm font-black text-[#0b2e23] font-mono">
                      ₹{prod.pricePerLiter}/Litre
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenProductDetail(prod)}
                      className="px-3 py-1.5 text-xs font-semibold text-gray-700 hover:text-[#0b2e23] bg-gray-100 rounded-lg hover:bg-[#ece4d6] transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => handleAdd(prod)}
                      className="px-3.5 py-1.5 bg-[#0f382c] hover:bg-[#07261c] border border-[#c5a059] active:scale-95 text-[#f3e5ab] text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      {addedId === prod.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#d4af37]" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-3.5 h-3.5 text-[#d4af37]" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
