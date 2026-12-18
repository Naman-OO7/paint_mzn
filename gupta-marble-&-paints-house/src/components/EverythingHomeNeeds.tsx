import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface EverythingHomeNeedsProps {
  onSelectCategory?: (category: string) => void;
  onOpenSiteVisit?: () => void;
}

interface ServiceCardItem {
  id: string;
  title: string;
  category: string;
  videoLocal: string;
  videoRemote: string;
  desc: string;
}

const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: 'interior-paint',
    title: 'INTERIOR WALL PAINT',
    category: 'interior',
    videoLocal: '/videos/interior_paint.mp4',
    videoRemote: 'https://file.garden/aqpuSRZZW6ZbIllx/inerior%20paint.mp4',
    desc: 'Elevate your living spaces with ultra-washable, stain-resistant luxury emulsions. Choose from velvety mattes, silky sheens, and odorless anti-bacterial formulations crafted for long-lasting indoor brilliance and flawless aesthetic finish.',
  },
  {
    id: 'exterior-paint',
    title: 'EXTERIOR WALL PAINT',
    category: 'exterior',
    videoLocal: '/videos/exterior_paint.mp4',
    videoRemote: 'https://file.garden/aqpuSRZZW6ZbIllx/exterior_paint.mp4',
    desc: 'Defend your architecture against harsh weather, heavy monsoon rain, and UV fading. Our advanced dirt-pick-up resistant, elastomeric weather shields provide unmatched exterior protection with up to ten years warranty.',
  },
  {
    id: 'waterproofing-service',
    title: 'WATERPROOFING SERVICE',
    category: 'waterproofing',
    videoLocal: '/videos/waterproofing_services.mp4',
    videoRemote: 'https://file.garden/aqpuSRZZW6ZbIllx/waterproofing_services.mp4',
    desc: 'Protect your structure from foundational moisture, roof seepage, and damp walls. Comprehensive scientific waterproofing solutions featuring specialized polymer membranes, crack-bridging coatings, and certified leakage-free guarantees for enduring structural peace of mind.',
  },
  {
    id: 'wood-solution',
    title: 'WOOD SOLUTION',
    category: 'wood',
    videoLocal: '/videos/wood_pattern.mp4',
    videoRemote: 'https://file.garden/aqpuSRZZW6ZbIllx/wood_pattern.mp4',
    desc: 'Preserve and accentuate the natural grain of your wooden furniture and fixtures. Premium Italian PU polishes, crystal-clear lacquers, and hard-wearing melamine coats offering superior scratch protection and timeless elegance.',
  },
];

export const EverythingHomeNeeds: React.FC<EverythingHomeNeedsProps> = ({
  onSelectCategory,
  onOpenSiteVisit,
}) => {
  const handleServiceClick = (category: string) => {
    if (onOpenSiteVisit) {
      onOpenSiteVisit();
    } else if (onSelectCategory) {
      onSelectCategory(category);
    } else {
      const servicesEl = document.getElementById('services');
      if (servicesEl) {
        servicesEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="py-16 md:py-20 bg-white font-nav border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* Subtle, Elegant Header matching theme & color palette */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-bold tracking-[0.2em] uppercase text-[#7d6f3b]">
              <span className="w-5 h-[1.5px] bg-[#7d6f3b]" aria-hidden="true" />
              <span>Everything a Home Needs</span>
            </div>
            <h2 className="text-3xl md:text-[42px] font-bold text-[#0b2e23] tracking-tight font-luxury leading-tight">
              Architectural Services &amp; Surface Execution
            </h2>
            <p className="text-sm text-neutral-600 mt-2.5 max-w-xl leading-relaxed">
              Precision surface solutions for residences, villas, and commercial spaces. High-durability finishes, moisture-defense engineering, and wood perfection.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenSiteVisit ? onOpenSiteVisit() : document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-xs font-bold text-neutral-800 hover:text-[#7d6f3b] flex items-center gap-1.5 transition-colors cursor-pointer group pb-1 border-b border-neutral-300 hover:border-[#7d6f3b]"
            >
              <span>Need consultation on-site? Book free visit</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#7d6f3b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* 4 Cards Grid - Matching Image 1 with Video, Title & 30-word Description */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {SERVICE_CARDS.map((card) => (
            <article
              key={card.id}
              onClick={() => handleServiceClick(card.category)}
              className="group cursor-pointer flex flex-col transition-all duration-300 ease-out hover:-translate-y-2.5 select-none"
              title={`View ${card.title} Services`}
            >
              {/* 1. Tall Media Card Frame with Continuous Looping Video */}
              <div className="relative w-full aspect-[9/14] sm:aspect-[9/15] rounded-2xl lg:rounded-3xl overflow-hidden bg-neutral-950 shadow-md group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] transition-all duration-300 border border-neutral-200/80">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls={false}
                  disablePictureInPicture
                  disableRemotePlayback
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                >
                  <source src={card.videoLocal} type="video/mp4" />
                  <source src={card.videoRemote} type="video/mp4" />
                </video>

                {/* Subtle vignette for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />
              </div>

              {/* 2. Text Section Below Video: All-Caps Title & ~30-Word Description */}
              <div className="pt-5 sm:pt-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-[15px] font-bold tracking-wide uppercase text-neutral-900 group-hover:text-[#7d6f3b] transition-colors leading-snug">
                    {card.title}
                  </h3>
                  <div className="w-6 h-6 rounded-full bg-neutral-100 group-hover:bg-neutral-900 group-hover:text-white text-neutral-600 flex items-center justify-center transition-all flex-shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <p className="mt-3 text-xs sm:text-[13px] text-neutral-500 group-hover:text-neutral-700 leading-relaxed font-sans transition-colors">
                  {card.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
