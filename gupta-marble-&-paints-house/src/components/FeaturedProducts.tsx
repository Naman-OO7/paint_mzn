import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FEATURED_PRODUCTS } from '../data/mockData';
import { Product } from '../types';

import apcoliteImg from '../assets/banners/apcolite-all-protek-shyne.jpg';
import wembleyImg from '../assets/banners/wembley-wood-coatings.jpg';
import nanoblockImg from '../assets/banners/nanoblock-dust-proof.jpg';
import royaleGlitzImg from '../assets/banners/royale-glitz-luxury.jpg';

interface FeaturedProductsProps {
  onAddToCart?: (product: Product, size: string, quantity: number) => void;
  onOpenProductModal?: (product: Product) => void;
  onOpenCatalog?: (category?: string) => void;
  onOpenSiteVisit?: () => void;
  onOpenColorStudio?: () => void;
}

interface BannerSlide {
  id: string;
  image: string;
  alt: string;
  productId: string;
  catalogCategory?: string;
  actionType: 'product' | 'catalog' | 'siteVisit' | 'colorStudio';
}

const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'apcolite-shyne',
    image: apcoliteImg,
    alt: 'Asian Paints Apcolite All Protek Shyne with Lotus Effect Technology',
    productId: 'prod-1',
    catalogCategory: 'interior',
    actionType: 'product',
  },
  {
    id: 'wembley-wood',
    image: wembleyImg,
    alt: 'Wembley Hi-Gloss Finish Wood Coatings Italian PU & Polyester',
    productId: 'prod-4',
    catalogCategory: 'wood',
    actionType: 'product',
  },
  {
    id: 'nanoblock-dust-proof',
    image: nanoblockImg,
    alt: 'Dust Proof, Long-Lasting Sheen with Nano Block Technology',
    productId: 'prod-3',
    catalogCategory: 'exterior',
    actionType: 'product',
  },
  {
    id: 'royale-glitz',
    image: royaleGlitzImg,
    alt: 'Asian Paints Royale Glitz Luxurious Finish For Interior Walls',
    productId: 'prod-2',
    catalogCategory: 'interior',
    actionType: 'product',
  },
];

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  onOpenProductModal,
  onOpenCatalog,
  onOpenColorStudio,
}) => {
  // Infinite seamless right-to-left loop:
  // Extended track has [Last, 0, 1, 2, 3, First]
  // Indices: 0 = clone(3), 1 = real 0, 2 = real 1, 3 = real 2, 4 = real 3, 5 = clone(0)
  const [trackIndex, setTrackIndex] = useState(1);
  const [withTransition, setWithTransition] = useState(true);

  const SLIDE_DURATION_MS = 3500;

  // Touch tracking for mobile swipe
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);

  // Move forward (Right to Left)
  const nextSlide = useCallback(() => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setWithTransition(true);
    setTrackIndex((prev) => prev + 1);
  }, []);

  // Move backward (Left to Right)
  const prevSlide = useCallback(() => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setWithTransition(true);
    setTrackIndex((prev) => prev - 1);
  }, []);

  // Handle seamless infinite wrap when transition ends
  const handleTransitionEnd = () => {
    isTransitioningRef.current = false;
    if (trackIndex === BANNER_SLIDES.length + 1) {
      // Reached the clone of the first slide -> snap back to real first slide without animation
      setWithTransition(false);
      setTrackIndex(1);
    } else if (trackIndex === 0) {
      // Reached the clone of the last slide -> snap to real last slide without animation
      setWithTransition(false);
      setTrackIndex(BANNER_SLIDES.length);
    }
  };

  // Continuous auto-run moving from right to left
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION_MS);

    return () => clearInterval(timer);
  }, [nextSlide, SLIDE_DURATION_MS]);

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 40) {
      // Swiped left -> move right to left
      nextSlide();
    } else if (diff < -40) {
      // Swiped right -> move left to right
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Action Click Handler for slide
  const handleSlideAction = (slide: BannerSlide) => {
    const matchedProduct = FEATURED_PRODUCTS.find((p) => p.id === slide.productId);
    if (slide.actionType === 'product' && matchedProduct && onOpenProductModal) {
      onOpenProductModal(matchedProduct);
    } else if (slide.actionType === 'catalog' && onOpenCatalog) {
      onOpenCatalog(slide.catalogCategory);
    } else if (slide.actionType === 'colorStudio' && onOpenColorStudio) {
      onOpenColorStudio();
    } else if (matchedProduct && onOpenProductModal) {
      onOpenProductModal(matchedProduct);
    } else if (onOpenCatalog) {
      onOpenCatalog();
    }
  };

  // Extended slides for infinite seamless sliding
  const extendedSlides: BannerSlide[] = [
    BANNER_SLIDES[BANNER_SLIDES.length - 1], // clone of last
    ...BANNER_SLIDES,
    BANNER_SLIDES[0], // clone of first
  ];

  return (
    <section className="py-8 sm:py-12 bg-[#faf7f2] font-nav border-b border-gray-100 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center gap-2 mb-1.5 text-xs font-bold tracking-widest uppercase text-[#c5a059]">
            <span className="w-5 h-[1.5px] bg-[#c5a059]" aria-hidden="true" />
            <span>AUTHENTIC FACTORY FORMULATIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0b2e23] tracking-tight font-luxury">
            FEATURED INNOVATIONS &amp; SHOWCASE
          </h2>
        </div>

        {/* Pure Running Carousel Container */}
        <div 
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-[#c5a059]/40 bg-[#051a13]"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Carousel Track: Slides seamlessly from Right to Left */}
          <div 
            className={`flex w-full ${withTransition ? 'transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]' : ''}`}
            style={{ transform: `translateX(-${trackIndex * 100}%)` }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedSlides.map((slide, idx) => (
              <div 
                key={`${slide.id}-${idx}`}
                className="w-full flex-shrink-0 relative aspect-[1024/571] max-h-[580px] bg-black flex items-center justify-center overflow-hidden cursor-pointer"
                onClick={() => handleSlideAction(slide)}
              >
                {/* High Resolution Pure Banner Image */}
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading={idx === 1 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
