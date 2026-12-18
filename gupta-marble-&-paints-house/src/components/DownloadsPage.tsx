import React, { useState } from 'react';
import { 
  Home, 
  ChevronRight, 
  MessageCircle, 
  X
} from 'lucide-react';
import { Footer } from './Footer';

interface DownloadsPageProps {
  onNavigateHome: () => void;
  onOpenColorStudio: () => void;
  onOpenEpoxyPage?: () => void;
  onOpenServicesPage?: () => void;
  onOpenApplySupplyPage?: () => void;
  onOpenSiteVisit: () => void;
  onOpenCatalog: (category?: string, brand?: string) => void;
  onOpenContactPage?: () => void;
}

export const DownloadsPage: React.FC<DownloadsPageProps> = ({
  onNavigateHome,
  onOpenColorStudio,
  onOpenEpoxyPage,
  onOpenServicesPage,
  onOpenApplySupplyPage,
  onOpenSiteVisit,
  onOpenCatalog,
  onOpenContactPage,
}) => {
  const [showChatBubble, setShowChatBubble] = useState(true);

  // Downloadable Catalog Links (Live Official PDFs)
  const downloadLinks = [
    {
      id: 'equipment-catalog',
      title: 'Equipment Catalog',
      url: 'https://paintshopmzn.com/wp-content/uploads/2025/10/2021-Equipment-Catalog-Final.pdf',
    },
    {
      id: 'jotun-color-chart',
      title: 'Jotun Color Chart',
      url: 'https://paintshopmzn.com/wp-content/uploads/2025/10/jotun-colour-chart-nuances.pdf',
    },
    {
      id: 'nippon-paint',
      title: 'Nippon Paint',
      url: 'https://paintshopmzn.com/wp-content/uploads/2025/10/Product_Catalogue_nippon_paint.pdf',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-[#0b2e23] selection:text-[#f3e5ab] flex flex-col justify-between">
      
      <div>
        {/* ============================================================== */}
        {/* 1. HERO HEADER BANNER & BREADCRUMBS                            */}
        {/* ============================================================== */}
        <section className="relative w-full h-[220px] sm:h-[280px] lg:h-[320px] overflow-hidden flex items-center justify-center text-center bg-black">
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
          >
            <source src="/videos/downloads_video.mp4" type="video/mp4" />
            <source src="/videos/color.mp4" type="video/mp4" />
            <source src="/paintvideo.mp4" type="video/mp4" />
          </video>

          {/* Cinematic Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/75 backdrop-blur-[0.5px]" />

          <div className="relative z-10 px-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-luxury text-white tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
              Downloads
            </h1>
            <nav aria-label="Breadcrumb" className="text-xs sm:text-[13px] font-semibold tracking-wider text-white uppercase mt-3 flex items-center justify-center gap-2 drop-shadow">
              <button 
                onClick={onNavigateHome}
                className="text-white/80 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>HOME</span>
              </button>
              <span className="text-white/50">/</span>
              <span className="text-[#e5c57a] font-bold tracking-widest">DOWNLOADS</span>
              {onOpenServicesPage && (
                <>
                  <span className="text-white/50">|</span>
                  <button
                    onClick={onOpenServicesPage}
                    className="text-white/80 hover:text-amber-300 flex items-center gap-1 transition-colors cursor-pointer"
                    title="View Services"
                  >
                    <span>SERVICES</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
              {onOpenContactPage && (
                <>
                  <span className="text-white/50">|</span>
                  <button
                    onClick={onOpenContactPage}
                    className="text-white/80 hover:text-amber-300 flex items-center gap-1 transition-colors cursor-pointer"
                    title="Contact Us"
                  >
                    <span>CONTACT US</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </nav>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 2. SIGNATURE VIBRANT DOWNLOADS BANNER (MATCHING SCREENSHOT)    */}
        {/* ============================================================== */}
        <section className="max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          
          {/* Vibrant Pastel Gradient Container */}
          <div className="w-full rounded-3xl p-8 sm:p-14 lg:p-20 shadow-xl border border-white/60 bg-gradient-to-r from-[#FF5E98] via-[#FFE29F] to-[#86B9FF] flex items-center justify-center relative overflow-hidden min-h-[240px]">
            {/* Subtle Glass Glow Overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px] pointer-events-none" />

            {/* 3 Core Action Buttons Grid (Frosted Liquid Acrylic Glass Style from Image 2) */}
            <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-center">
              {downloadLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-pill w-full cursor-pointer"
                  title={`View or Download ${item.title} PDF`}
                >
                  <span>{item.title}</span>
                </a>
              ))}
            </div>

          </div>

        </section>
      </div>

      {/* ============================================================== */}
      {/* 3. OFFICIAL ROYAL EMERALD & GOLD THEME FOOTER                 */}
      {/* ============================================================== */}
      <Footer
        onNavigateHome={onNavigateHome}
        onOpenSiteVisit={onOpenSiteVisit}
        onOpenColorStudio={onOpenColorStudio}
        onOpenServicesPage={onOpenServicesPage}
        onOpenApplySupplyPage={onOpenApplySupplyPage}
        onOpenCatalog={onOpenCatalog}
        onOpenDownloads={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onOpenContact={onOpenContactPage}
        onOpenContactPage={onOpenContactPage}
      />

      {/* ============================================================== */}
      {/* 4. FLOATING WHATSAPP & STORE ASSISTANT CHAT                   */}
      {/* ============================================================== */}
      <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {showChatBubble && (
          <div className="glass-panel-card rounded-3xl p-4 shadow-2xl flex flex-col gap-2.5 max-w-[230px] animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>👋 Need shade card assistance?</span>
              <button 
                onClick={() => setShowChatBubble(false)} 
                className="text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                aria-label="Dismiss chat prompt"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              <button 
                onClick={onOpenSiteVisit}
                className="text-[11px] font-medium text-slate-800 bg-white/70 hover:bg-white border border-white/80 rounded-full px-3 py-1 text-left transition-colors cursor-pointer shadow-xs"
              >
                Request fandeck visit &rarr;
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp Floating Action Button */}
        <a
          href="https://wa.me/918192032511?text=Hello%20Gupta%20Paints,%20I%20am%20looking%20for%20Downloadable%20Color%20Charts"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Chat on WhatsApp with Color Executive"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        </a>
      </div>

    </div>
  );
};
