import React, { useState } from 'react';
import { X, Search, Check, Copy, Palette, Box, ArrowRight } from 'lucide-react';
import { POPULAR_SHADES } from '../data/mockData';
import { PaintShade } from '../types';

interface ColorStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectShadeFor3D: (shade: PaintShade) => void;
}

export const ColorStudioModal: React.FC<ColorStudioModalProps> = ({
  isOpen,
  onClose,
  onSelectShadeFor3D,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchCode, setSearchCode] = useState('');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = ['All', 'Pastel', 'Vibrant', 'Warm', 'Cool', 'Neutral', 'Dark & Moody'];

  const filteredShades = POPULAR_SHADES.filter((s) => {
    const matchesCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch =
      searchCode.trim() === '' ||
      s.name.toLowerCase().includes(searchCode.toLowerCase()) ||
      s.code.toLowerCase().includes(searchCode.toLowerCase()) ||
      s.brand.toLowerCase().includes(searchCode.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-nav animate-in fade-in duration-150">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-2 border-[#c5a059]/40 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header in Royal Green */}
        <div className="bg-[#071e16] text-[#e5c57a] p-6 flex items-center justify-between border-b border-[#c5a059]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0b2e23] border border-[#c5a059] text-[#d4af37] flex items-center justify-center">
              <Palette className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold font-luxury text-[#f3e5ab]">Color Studio &amp; Shade Fandeck</h3>
              <p className="text-xs text-[#c5a059]">
                Official Asian Paints, Berger, Jotun &amp; Nippon Digital Palette
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#f3e5ab] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 sm:p-6 border-b border-[#ece4d6] bg-[#faf7f2] flex flex-col sm:flex-row gap-4 items-center justify-between">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0f382c] text-[#f3e5ab] border border-[#c5a059] shadow-sm'
                    : 'bg-white text-gray-700 hover:bg-[#ece4d6] border border-[#ece4d6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search shade code or name..."
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-[#c5a059]/40 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0f382c]"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Shades Grid */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredShades.map((shade) => (
            <div
              key={shade.id}
              className="group bg-white rounded-2xl border border-[#ece4d6] overflow-hidden shadow-xs hover:shadow-md hover:border-[#c5a059] transition-all flex flex-col"
            >
              {/* Color Swatch Tile */}
              <div
                className="h-28 w-full relative flex items-center justify-center transition-transform group-hover:scale-102"
                style={{ backgroundColor: shade.hex }}
              >
                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 backdrop-blur-xs px-3 py-1.5 rounded-full text-white text-[11px] font-bold flex items-center gap-1.5">
                  <Box className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>3D View</span>
                </div>
              </div>

              {/* Info & Actions */}
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs font-bold text-[#0b2e23] group-hover:text-[#1b5e4b] font-luxury">{shade.name}</span>
                    <span className="text-[10px] font-mono font-bold text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">
                      {shade.code}
                    </span>
                  </div>
                  <div className="text-[10px] text-[#c5a059] font-medium">{shade.brand}</div>
                </div>

                <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleCopyHex(shade.hex)}
                    className="text-[10px] text-gray-600 hover:text-gray-900 font-mono flex items-center gap-1 cursor-pointer"
                    title="Copy Hex Code"
                  >
                    {copiedHex === shade.hex ? (
                      <span className="text-[#0f382c] font-bold flex items-center gap-0.5">
                        <Check className="w-3 h-3 text-[#c5a059]" /> Copied
                      </span>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{shade.hex}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      onSelectShadeFor3D(shade);
                      onClose();
                    }}
                    className="text-[11px] font-bold text-[#0f382c] hover:text-[#1b5e4b] flex items-center gap-0.5 hover:underline cursor-pointer"
                  >
                    <span>Visualize</span>
                    <ArrowRight className="w-3 h-3 text-[#c5a059]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#faf7f2] border-t border-[#ece4d6] flex items-center justify-between text-xs text-gray-500">
          <span>Colors shown are calibrated to sRGB standards. Actual paint sheen on wall may vary with ambient lighting.</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#0f382c] hover:bg-[#07261c] text-[#f3e5ab] text-xs font-bold rounded-full border border-[#c5a059] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
