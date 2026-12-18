/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { EverythingHomeNeeds } from './components/EverythingHomeNeeds';
import { FeaturedProducts } from './components/FeaturedProducts';
import { PaintingServiceForm } from './components/PaintingServiceForm';
import { WoodCoatingsSection } from './components/WoodCoatingsSection';
import { ExploreTexturesWallpapers } from './components/ExploreTexturesWallpapers';
import { ClientTestimonials } from './components/ClientTestimonials';
import { BrandPartners } from './components/BrandPartners';
import { Footer } from './components/Footer';
import { FloatingWidgets } from './components/FloatingWidgets';

// Modals
import { SiteVisitModal } from './components/SiteVisitModal';
import { ColorStudioModal } from './components/ColorStudioModal';
import { ProductCatalogModal } from './components/ProductCatalogModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { DownloadsModal } from './components/DownloadsModal';
import { ContactModal } from './components/ContactModal';
import { CartModal } from './components/CartModal';
import { ColorStudioPage } from './components/ColorStudioPage';
import { EpoxyPage } from './components/EpoxyPage';
import { ServicesPage } from './components/ServicesPage';
import { ApplySupplyPortalPage } from './components/ApplySupplyPortalPage';
import { ContactUsPage } from './components/ContactUsPage';
import { DownloadsPage } from './components/DownloadsPage';

import { Product, CartItem, PaintShade } from './types';
import { FEATURED_PRODUCTS, POPULAR_SHADES } from './data/mockData';

export default function App() {
  // Page Routing State: 'home' | 'color-studio' | 'epoxy' | 'services' | 'apply-supply' | 'contact' | 'downloads'
  const [currentPage, setCurrentPage] = useState<'home' | 'color-studio' | 'epoxy' | 'services' | 'apply-supply' | 'contact' | 'downloads'>('home');

  // Active Hero Wall Shade State
  const [selectedShade, setSelectedShade] = useState<PaintShade>(
    POPULAR_SHADES.find((s) => s.code === '8248') || POPULAR_SHADES[1]
  );

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: FEATURED_PRODUCTS[0], // Apcolite All Protek
      size: '4 Litre',
      quantity: 1,
    },
  ]);

  // Modal State Controls
  const [isSiteVisitOpen, setIsSiteVisitOpen] = useState(false);
  const [isColorStudioOpen, setIsColorStudioOpen] = useState(false);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [catalogCategory, setCatalogCategory] = useState<string | undefined>(undefined);
  const [catalogBrand, setCatalogBrand] = useState<string | undefined>(undefined);
  const [isDownloadsOpen, setIsDownloadsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);

  // Cart Handlers
  const handleAddToCart = (product: Product, size: string, quantity: number) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.product.id === product.id && i.size === size
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += quantity;
        return next;
      }
      return [...prev, { product, size, quantity }];
    });
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.size === size) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.size === size))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const getSizeMultiplier = (size: string) => {
    if (size.includes('20')) return 19;
    if (size.includes('10')) return 9.7;
    if (size.includes('4')) return 3.9;
    if (size.includes('500')) return 0.55;
    return 1;
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + Math.round(item.product.pricePerLiter * getSizeMultiplier(item.size) * item.quantity),
    0
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleOpenCatalog = (category?: string, brand?: string) => {
    setCatalogCategory(category);
    setCatalogBrand(brand);
    setIsCatalogOpen(true);
  };

  const handleOpenColorStudio = () => {
    setCurrentPage('color-studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEpoxyPage = () => {
    setCurrentPage('epoxy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenServicesPage = () => {
    setCurrentPage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenApplySupplyPage = () => {
    setCurrentPage('apply-supply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenContactPage = () => {
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDownloadsPage = () => {
    setCurrentPage('downloads');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col font-nav antialiased selection:bg-slate-900 selection:text-white">
      {/* 1. Header & Primary Navigation: Luxury Floating Glass Pill Navbar across all pages */}
      <Header
        onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenColorStudio={handleOpenColorStudio}
        onOpenEpoxyPage={handleOpenEpoxyPage}
        onOpenServicesPage={handleOpenServicesPage}
        onOpenApplySupplyPage={handleOpenApplySupplyPage}
        onOpenContactPage={handleOpenContactPage}
        onOpenCatalog={handleOpenCatalog}
        onOpenDownloads={handleOpenDownloadsPage}
        onOpenDownloadsPage={handleOpenDownloadsPage}
        onOpenContact={handleOpenContactPage}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onNavigateHome={handleNavigateHome}
        currentPage={currentPage}
        activeShadeHex={selectedShade.hex}
      />

      {/* 2. Main Page Content: Epoxy Page vs Color Studio Page vs Services Page vs Full Home Page */}
      {currentPage === 'epoxy' ? (
        <main className="flex-1">
          <EpoxyPage
            onNavigateHome={handleNavigateHome}
            onOpenColorStudio={handleOpenColorStudio}
            onOpenServicesPage={handleOpenServicesPage}
            onOpenApplySupplyPage={handleOpenApplySupplyPage}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            onOpenCatalog={handleOpenCatalog}
            onOpenDownloads={handleOpenDownloadsPage}
            onOpenContactPage={handleOpenContactPage}
          />
        </main>
      ) : currentPage === 'color-studio' ? (
        <main className="flex-1">
          <ColorStudioPage
            onNavigateHome={handleNavigateHome}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            onOpenCatalog={handleOpenCatalog}
            onOpenEpoxyPage={handleOpenEpoxyPage}
            onOpenServicesPage={handleOpenServicesPage}
            onOpenApplySupplyPage={handleOpenApplySupplyPage}
            onOpenContact={handleOpenContactPage}
          />
        </main>
      ) : currentPage === 'services' ? (
        <main className="flex-1">
          <ServicesPage
            onNavigateHome={handleNavigateHome}
            onOpenColorStudio={handleOpenColorStudio}
            onOpenEpoxyPage={handleOpenEpoxyPage}
            onOpenApplySupplyPage={handleOpenApplySupplyPage}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            onOpenCatalog={handleOpenCatalog}
            onOpenDownloads={() => setIsDownloadsOpen(true)}
            onOpenContact={handleOpenContactPage}
          />
        </main>
      ) : currentPage === 'apply-supply' ? (
        <main className="flex-1">
          <ApplySupplyPortalPage
            onNavigateHome={handleNavigateHome}
            onOpenColorStudio={handleOpenColorStudio}
            onOpenEpoxyPage={handleOpenEpoxyPage}
            onOpenServicesPage={handleOpenServicesPage}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            onOpenCatalog={handleOpenCatalog}
            onOpenDownloads={() => setIsDownloadsOpen(true)}
            onOpenContact={handleOpenContactPage}
          />
        </main>
      ) : currentPage === 'contact' ? (
        <main className="flex-1">
          <ContactUsPage
            onNavigateHome={handleNavigateHome}
            onOpenColorStudio={handleOpenColorStudio}
            onOpenEpoxyPage={handleOpenEpoxyPage}
            onOpenServicesPage={handleOpenServicesPage}
            onOpenApplySupplyPage={handleOpenApplySupplyPage}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            onOpenCatalog={handleOpenCatalog}
            onOpenDownloads={handleOpenDownloadsPage}
          />
        </main>
      ) : currentPage === 'downloads' ? (
        <main className="flex-1">
          <DownloadsPage
            onNavigateHome={handleNavigateHome}
            onOpenColorStudio={handleOpenColorStudio}
            onOpenEpoxyPage={handleOpenEpoxyPage}
            onOpenServicesPage={handleOpenServicesPage}
            onOpenApplySupplyPage={handleOpenApplySupplyPage}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            onOpenCatalog={handleOpenCatalog}
            onOpenContactPage={handleOpenContactPage}
          />
        </main>
      ) : (
        <main className="flex-1">
          {/* Hero Section: Full-width Right-to-Left Auto-Moving Carousel */}
          <HeroSection
            onOpenColorStudio={handleOpenColorStudio}
            onOpenCatalog={handleOpenCatalog}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            selectedShade={selectedShade}
            onSelectShade={setSelectedShade}
          />

          {/* Everything a home needs (4 Feature Cards) */}
          <EverythingHomeNeeds
            onSelectCategory={(category) => handleOpenCatalog(category)}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
          />

          {/* Featured Products & Innovations Showcase - Right-to-Left Auto-Running Carousel */}
          <FeaturedProducts
            onAddToCart={handleAddToCart}
            onOpenProductModal={(p) => setSelectedProductForDetail(p)}
            onOpenCatalog={handleOpenCatalog}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            onOpenColorStudio={handleOpenColorStudio}
          />

          {/* Painting Service Beautifulhomes Form */}
          <PaintingServiceForm onSuccess={() => {}} />

          {/* Continuous Looping Minimalist Paint Video Showcase */}
          <WoodCoatingsSection
            onOpenCatalog={handleOpenCatalog}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
          />

          {/* Explore beyond colours: Textures & Wallpapers */}
          <ExploreTexturesWallpapers
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            onOpenCatalog={handleOpenCatalog}
          />

          {/* Real Customer Videos & Verified Testimonials */}
          <ClientTestimonials />

          {/* We Deals With / Brand Partners */}
          <BrandPartners
            onSelectBrand={(brandName) => handleOpenCatalog(undefined, brandName)}
          />
        </main>
      )}

      {/* 3. Value Props & Footer (on Homepage) */}
      {currentPage === 'home' && (
        <>
          <Footer
            onNavigateHome={handleNavigateHome}
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
            onOpenColorStudio={handleOpenColorStudio}
            onOpenServicesPage={handleOpenServicesPage}
            onOpenApplySupplyPage={handleOpenApplySupplyPage}
            onOpenContactPage={handleOpenContactPage}
            onOpenCatalog={handleOpenCatalog}
            onOpenDownloads={handleOpenDownloadsPage}
            onOpenDownloadsPage={handleOpenDownloadsPage}
            onOpenContact={handleOpenContactPage}
          />

          {/* 4. Floating Action Widgets: WhatsApp & Store Assistant */}
          <FloatingWidgets
            onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
          />
        </>
      )}

      {/* 5. Modals & Portals */}
      <SiteVisitModal
        isOpen={isSiteVisitOpen}
        onClose={() => setIsSiteVisitOpen(false)}
      />

      <ColorStudioModal
        isOpen={isColorStudioOpen}
        onClose={() => setIsColorStudioOpen(false)}
        onSelectShadeFor3D={(shade: PaintShade) => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <ProductCatalogModal
        isOpen={isCatalogOpen}
        onClose={() => setIsCatalogOpen(false)}
        initialCategory={catalogCategory}
        initialBrand={catalogBrand}
        onAddToCart={handleAddToCart}
        onOpenProductDetail={(prod) => setSelectedProductForDetail(prod)}
      />

      <ProductDetailModal
        product={selectedProductForDetail}
        onClose={() => setSelectedProductForDetail(null)}
        onAddToCart={handleAddToCart}
        onBookSiteVisit={() => {
          setSelectedProductForDetail(null);
          setIsSiteVisitOpen(true);
        }}
      />

      <DownloadsModal
        isOpen={isDownloadsOpen}
        onClose={() => setIsDownloadsOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onBookSiteVisit={() => {
          setIsCartOpen(false);
          setIsSiteVisitOpen(true);
        }}
      />
    </div>
  );
}
