import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

interface ExploreTexturesWallpapersProps {
  onOpenSiteVisit: () => void;
  onOpenCatalog?: (category?: string, brand?: string) => void;
}

type ShowcaseType = 'textures' | 'wallpapers' | null;

export const ExploreTexturesWallpapers: React.FC<ExploreTexturesWallpapersProps> = ({
  onOpenSiteVisit,
  onOpenCatalog,
}) => {
  const [activeModal, setActiveModal] = useState<ShowcaseType>(null);

  const handleOpenTextures = () => {
    setActiveModal('textures');
  };

  const handleOpenWallpapers = () => {
    setActiveModal('wallpapers');
  };

  return (
    <section className="py-10 sm:py-14 bg-white font-nav select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Single Unified Section: Both Pictures Separately Clickable */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          
          {/* 1. Textures Picture (Separately Clickable) */}
          <div
            onClick={handleOpenTextures}
            className="group relative cursor-pointer rounded-2xl sm:rounded-3xl bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            role="button"
            tabIndex={0}
            aria-label="Explore Luxury Wall Textures"
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleOpenTextures(); }}
          >
            <div className="relative w-full aspect-[1024/571] overflow-hidden bg-white">
              <img
                src="/textures_hq.jpg"
                alt="Textures - Royale Play, Stucco & Mineral Plaster"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                loading="lazy"
              />
              {/* Subtle hover feedback */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.03] transition-colors duration-300 pointer-events-none" />
            </div>
          </div>

          {/* 2. Wallpapers Picture (Separately Clickable) */}
          <div
            onClick={handleOpenWallpapers}
            className="group relative cursor-pointer rounded-2xl sm:rounded-3xl bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            role="button"
            tabIndex={0}
            aria-label="Explore Designer Imported Wallpapers"
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleOpenWallpapers(); }}
          >
            <div className="relative w-full aspect-[1024/571] overflow-hidden bg-white">
              <img
                src="/wallpapers_hq.jpg"
                alt="Wallpapers - Imported Vinyl, Non-Woven & Textured Murals"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                loading="lazy"
              />
              {/* Subtle hover feedback */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.03] transition-colors duration-300 pointer-events-none" />
            </div>
          </div>

        </div>

      </div>

      {/* Interactive Detail Modal for Textures */}
      {activeModal === 'textures' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-nav animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 max-h-[90vh] flex flex-col">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute right-4 top-4 z-20 w-9 h-9 rounded-full bg-white/90 text-gray-700 hover:text-black hover:bg-white flex items-center justify-center shadow-md transition-all cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full aspect-[1024/571] relative overflow-hidden bg-gray-50 flex-shrink-0">
              <img
                src="/textures_hq.jpg"
                alt="Luxury Wall Textures"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7d6f3b] bg-[#7d6f3b]/10 px-3 py-1 rounded-full">
                  Tactile Wall Finishes
                </span>
                <span className="text-xs text-gray-400">• Asian Paints Royale Play &amp; Stucco</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-gray-900 tracking-tight">
                Luxury Wall Textures Studio
              </h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Add architectural character and tactile depth to your living rooms, foyer, and master bedrooms with Royale Play Safari, Venetian polished marble stucco, raw concrete effects, and handcrafted mineral plasters.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4 text-xs text-gray-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7d6f3b] flex-shrink-0" />
                  <span>Certified master texture artists in Muzaffarnagar</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7d6f3b] flex-shrink-0" />
                  <span>100% Genuine batch materials &amp; warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7d6f3b] flex-shrink-0" />
                  <span>Physical swatch viewing at your home/site</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7d6f3b] flex-shrink-0" />
                  <span>Custom shade matching &amp; stencil patterns</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
                >
                  Close
                </button>
                {onOpenCatalog && (
                  <button
                    onClick={() => {
                      setActiveModal(null);
                      onOpenCatalog('texture');
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-gray-300 hover:border-gray-400 text-xs font-bold text-gray-800 transition-colors cursor-pointer"
                  >
                    View Catalog
                  </button>
                )}
                <button
                  onClick={() => {
                    setActiveModal(null);
                    onOpenSiteVisit();
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-[#70643d] via-[#857648] to-[#9c8b55] text-[#1a160c] text-xs font-extrabold uppercase tracking-wider rounded-full shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
                >
                  Book Free Site Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Detail Modal for Wallpapers */}
      {activeModal === 'wallpapers' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-nav animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 max-h-[90vh] flex flex-col">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute right-4 top-4 z-20 w-9 h-9 rounded-full bg-white/90 text-gray-700 hover:text-black hover:bg-white flex items-center justify-center shadow-md transition-all cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full aspect-[1024/571] relative overflow-hidden bg-gray-50 flex-shrink-0">
              <img
                src="/wallpapers_hq.jpg"
                alt="Designer Imported Wallpapers"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7d6f3b] bg-[#7d6f3b]/10 px-3 py-1 rounded-full">
                  Designer Wallpapers
                </span>
                <span className="text-xs text-gray-400">• Imported European Vinyl &amp; Non-Woven Murals</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-gray-900 tracking-tight">
                Designer Imported Wallpapers
              </h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Explore over 500+ premium wallpaper designs ranging from royal vintage damask and botanical flora to minimalist Scandinavian geometric patterns and textured grasscloth murals.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4 text-xs text-gray-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7d6f3b] flex-shrink-0" />
                  <span>Over 500+ roll patterns ready in stock</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7d6f3b] flex-shrink-0" />
                  <span>Damp-proof antifungal adhesive application</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7d6f3b] flex-shrink-0" />
                  <span>Washable vinyl &amp; eco-friendly non-woven materials</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7d6f3b] flex-shrink-0" />
                  <span>Free sample catalog viewing in Muzaffarnagar</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
                >
                  Close
                </button>
                {onOpenCatalog && (
                  <button
                    onClick={() => {
                      setActiveModal(null);
                      onOpenCatalog();
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-gray-300 hover:border-gray-400 text-xs font-bold text-gray-800 transition-colors cursor-pointer"
                  >
                    View Catalog
                  </button>
                )}
                <button
                  onClick={() => {
                    setActiveModal(null);
                    onOpenSiteVisit();
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-[#70643d] via-[#857648] to-[#9c8b55] text-[#1a160c] text-xs font-extrabold uppercase tracking-wider rounded-full shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
                >
                  Order Swatch / Book Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
