import React from 'react';
import { BRAND_PARTNERS } from '../data/mockData';

interface BrandPartnersProps {
  onSelectBrand: (brandName: string) => void;
}

export const BrandPartners: React.FC<BrandPartnersProps> = ({ onSelectBrand }) => {
  return (
    <section id="brand-partners" className="py-16 sm:py-20 bg-white border-b border-gray-100 font-nav select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-14">
          <div className="flex items-center justify-center gap-2 mb-2.5 text-xs sm:text-sm font-bold tracking-widest uppercase text-[#c5a059]">
            <span className="w-6 h-[1.5px] bg-[#c5a059]" aria-hidden="true" />
            <span>AUTHENTIC DEPOT INVENTORY</span>
            <span className="w-6 h-[1.5px] bg-[#c5a059]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0b2e23] tracking-tight font-luxury">
            Authorized Brand Partners
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-2xl mx-auto">
            100% Original Authorized Depot Stock with Direct Manufacturer Sealed Warranty
          </p>
        </div>

        {/* Brand Grid: Enclosed boxes with larger logos and larger fonts that glow with gold luminescence */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6 items-stretch justify-center">
          {BRAND_PARTNERS.map((brand, i) => (
            <button
              key={i}
              onClick={() => onSelectBrand(brand.name)}
              className="group relative p-5 sm:p-6 bg-[#faf7f2] hover:bg-white rounded-2xl sm:rounded-3xl border border-[#ece4d6] hover:border-[#c5a059] flex flex-col items-center justify-between text-center min-h-[190px] sm:min-h-[210px] lg:min-h-[230px] cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] hover:ring-2 hover:ring-[#c5a059]/60"
              title={`View ${brand.name} products`}
            >
              {/* Radial glow background effect on hover */}
              <div 
                className="absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-tr from-[#c5a059]/20 via-white/50 to-[#d4af37]/25" 
                aria-hidden="true"
              />

              {/* Brand Logo - Enlarged Size */}
              <div className="h-24 sm:h-28 lg:h-32 w-full flex items-center justify-center p-2 relative z-10">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-20 sm:max-h-24 lg:max-h-26 max-w-[170px] sm:max-w-[200px] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-108 filter drop-shadow-xs"
                />
              </div>

              {/* Original Tagline - Enlarged Font */}
              <div className="w-full pt-3 sm:pt-3.5 border-t border-[#ece4d6]/80 group-hover:border-[#c5a059]/60 transition-colors relative z-10 flex-1 flex items-center justify-center">
                <span className="text-[13px] sm:text-[14px] lg:text-[15px] text-gray-700 group-hover:text-[#0b2e23] font-semibold leading-snug line-clamp-2 block transition-colors">
                  {brand.tagline}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
