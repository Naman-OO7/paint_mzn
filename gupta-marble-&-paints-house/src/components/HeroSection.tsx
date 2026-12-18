import React, { useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { POPULAR_SHADES } from '../data/mockData';
import { PaintShade } from '../types';

interface HeroSectionProps {
  onOpenColorStudio?: () => void;
  onOpenCatalog?: (category?: string) => void;
  onOpenSiteVisit?: () => void;
  selectedShade?: PaintShade;
  onSelectShade?: (shade: PaintShade) => void;
}

interface SceneItem {
  id: string;
  name: string;
  baseImage: string;
  maskImage: string;
  propsImage: string;
  multiplyOpacity?: number;
  colorOpacity?: number;
}

const SCENES: SceneItem[] = [
  {
    id: 'bed',
    name: 'Master Bedroom',
    baseImage: '/visualizer/bed_neutral.jpg',
    maskImage: '/visualizer/bed_wall_mask.png',
    propsImage: '/visualizer/bed_props.png',
    multiplyOpacity: 0.85,
    colorOpacity: 0.9,
  },
  {
    id: 'sofa',
    name: 'Modern Living Lounge',
    baseImage: '/visualizer/sofa_neutral.jpg',
    maskImage: '/visualizer/sofa_wall_mask.png',
    propsImage: '/visualizer/sofa_props.png',
    multiplyOpacity: 0.82,
    colorOpacity: 0.88,
  },
  {
    id: 'wardrobe',
    name: 'Walk-In Wardrobe',
    baseImage: '/visualizer/wardrobe_neutral.jpg',
    maskImage: '/visualizer/wardrobe_wall_mask.png',
    propsImage: '/visualizer/wardrobe_props.png',
    multiplyOpacity: 0.85,
    colorOpacity: 0.9,
  },
  {
    id: 'wall',
    name: 'Textured Wall Panels',
    baseImage: '/visualizer/wall.jpg',
    maskImage: '/visualizer/wall_wall_mask.png',
    propsImage: '/visualizer/wall_props.png',
    multiplyOpacity: 0.88,
    colorOpacity: 0.92,
  },
  {
    id: 'building',
    name: 'Architectural Facade',
    baseImage: '/visualizer/building_neutral.jpg',
    maskImage: '/visualizer/building_wall_mask.png',
    propsImage: '/visualizer/building_props.png',
    multiplyOpacity: 0.85,
    colorOpacity: 0.85,
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedShade: propSelectedShade,
  onSelectShade,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [localSelectedShade, setLocalSelectedShade] = useState<PaintShade>(
    POPULAR_SHADES.find((s) => s.code === '8248') || POPULAR_SHADES[1] // Default: Royale Purple
  );
  const activeShade = propSelectedShade || localSelectedShade;

  const handleSelectShade = (shade: PaintShade) => {
    if (onSelectShade) onSelectShade(shade);
    setLocalSelectedShade(shade);
  };

  // Touch swipe support for mobile
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SCENES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SCENES.length) % SCENES.length);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      nextSlide();
    } else if (distance < -50) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section 
      id="hero-visualizer"
      className="relative w-full h-screen min-h-[640px] sm:min-h-[720px] max-h-[1080px] bg-black font-nav select-none overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. Main Visualizer Carousel Viewport */}
      <div className="relative w-full h-full bg-black overflow-hidden">
        {/* Carousel Slide Track */}
        <div 
          className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {SCENES.map((scene) => (
            <div 
              key={scene.id}
              className="w-full h-full flex-shrink-0 relative overflow-hidden bg-black"
            >
              {/* Layer 1: Photorealistic Room Base (preserves all natural lighting, shadows & texture) */}
              <img
                src={scene.baseImage}
                alt={scene.name}
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />

              {/* Layer 2: Real-time Wall Paint Tint (Multiply blend preserves dark shadow gradients) */}
              <div
                className="absolute inset-0 w-full h-full pointer-events-none transition-colors duration-400 ease-out"
                style={{
                  backgroundColor: activeShade.hex,
                  mixBlendMode: 'multiply',
                  opacity: scene.multiplyOpacity ?? 0.85,
                  WebkitMaskImage: `url(${scene.maskImage})`,
                  maskImage: `url(${scene.maskImage})`,
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                }}
              />

              {/* Layer 3: Paint Pigment Color Normalizer (Color blend ensures genuine paint hue saturation) */}
              <div
                className="absolute inset-0 w-full h-full pointer-events-none transition-colors duration-400 ease-out"
                style={{
                  backgroundColor: activeShade.hex,
                  mixBlendMode: 'color',
                  opacity: scene.colorOpacity ?? 0.9,
                  WebkitMaskImage: `url(${scene.maskImage})`,
                  maskImage: `url(${scene.maskImage})`,
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                }}
              />

              {/* Layer 4: Foreground Props Layer (Bed, sofa, wardrobe, floor, lamps with transparent wall cutout) */}
              <img
                src={scene.propsImage}
                alt=""
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            </div>
          ))}
        </div>

        {/* 2. Transparent Carousel Navigation Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Previous scene"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/20 hover:bg-black/50 text-white/80 hover:text-white backdrop-blur-md border border-white/20 hover:border-white/40 flex items-center justify-center shadow-xl active:scale-95 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-7 h-7 sm:w-8 sm:h-8" />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next scene"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/20 hover:bg-black/50 text-white/80 hover:text-white backdrop-blur-md border border-white/20 hover:border-white/40 flex items-center justify-center shadow-xl active:scale-95 transition-all cursor-pointer"
        >
          <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8" />
        </button>

        {/* 3. Floating Clean Color Palette Box */}
        <div className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 w-[94%] max-w-4xl">
          <div className="bg-[#071e16]/85 hover:bg-[#071e16]/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 border border-[#c5a059]/40 shadow-2xl transition-all">
            {/* Active Color Info Header */}
            <div className="flex items-center justify-between gap-2 mb-3 px-1 text-xs">
              <div className="flex items-center gap-2">
                <span 
                  className="w-4 h-4 rounded-full border border-white/60 shadow-sm"
                  style={{ backgroundColor: activeShade.hex }}
                />
                <span className="font-bold text-[#f3e5ab] text-xs sm:text-sm tracking-wide">
                  {activeShade.name}
                </span>
                <span className="text-[#c5a059] font-mono text-[11px] opacity-80">
                  {activeShade.code}
                </span>
                <span className="text-[#f3e5ab]/50 hidden md:inline text-[11px]">
                  · {activeShade.brand}
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#d4af37] tracking-wider uppercase">
                Interactive Wall Palettes
              </span>
            </div>

            {/* 12 Swatches Grid */}
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 sm:gap-2.5 items-center justify-center">
              {POPULAR_SHADES.map((shade) => {
                const isSelected = activeShade.id === shade.id;
                return (
                  <button
                    key={shade.id}
                    onClick={() => handleSelectShade(shade)}
                    title={`${shade.name} (${shade.code}) - Click to preview on wall`}
                    className={`group relative flex flex-col items-center justify-center p-1 rounded-xl transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'scale-110 -translate-y-1'
                        : 'hover:scale-105 hover:-translate-y-0.5 opacity-90 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full shadow-md flex items-center justify-center transition-all ${
                        isSelected
                          ? 'ring-2 ring-[#d4af37] ring-offset-2 ring-offset-[#071e16] shadow-[0_0_12px_rgba(212,175,55,0.7)]'
                          : 'border border-white/20'
                      }`}
                      style={{ backgroundColor: shade.hex }}
                    >
                      {isSelected && (
                        <Check 
                          className={`w-4 h-4 ${
                            ['#EBE2D5', '#DFD3C3', '#DDB7AB', '#EAB308'].includes(shade.hex)
                              ? 'text-[#071e16]'
                              : 'text-white'
                          }`}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
