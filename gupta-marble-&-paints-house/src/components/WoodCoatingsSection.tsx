import React, { useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import paintVideo from '../assets/paintvideo.mp4';

interface WoodCoatingsSectionProps {
  onOpenCatalog?: (category?: string, brand?: string) => void;
  onOpenSiteVisit?: () => void;
}

export const WoodCoatingsSection: React.FC<WoodCoatingsSectionProps> = ({
  onOpenCatalog,
  onOpenSiteVisit,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch((err) => {
        // Autoplay may be deferred until user interaction on strict browser policies
        console.warn('Autoplay prevented:', err);
      });
    }
  }, []);

  return (
    <section className="py-14 sm:py-20 bg-white border-b border-gray-100 font-nav select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Matching theme, vibe, color palette, and font styling */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-bold tracking-[0.2em] uppercase text-[#7d6f3b]">
              <span className="w-5 h-[1.5px] bg-[#7d6f3b]" aria-hidden="true" />
              <span>Luxury Wood Protection &amp; Finishes</span>
            </div>
            <h2 className="text-3xl md:text-[42px] font-bold text-[#0b2e23] tracking-tight font-luxury leading-tight">
              Crafted Wood Elegance &amp; Timeless Finishes
            </h2>
            <p className="text-sm text-neutral-600 mt-2.5 max-w-xl leading-relaxed">
              Experience flawless grain clarity, UV-resistant protection, and deep natural sheen for your fine furniture, veneers, and wooden spaces with authentic Wembley and Italian PU formulations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenSiteVisit ? onOpenSiteVisit() : document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-xs font-bold text-neutral-800 hover:text-[#7d6f3b] flex items-center gap-1.5 transition-colors cursor-pointer group pb-1 border-b border-neutral-300 hover:border-[#7d6f3b]"
            >
              <span>Explore wood finish consultation</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#7d6f3b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Clean and Minimalistic Continuous Looping Video Container */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-[#c5a059]/40 bg-black aspect-video flex items-center justify-center">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            className="w-full h-full object-cover block"
          >
            <source src="/paintvideo/paintvideo.mp4" type="video/mp4" />
            <source src="/paintvideo.mp4" type="video/mp4" />
            <source src={paintVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};
