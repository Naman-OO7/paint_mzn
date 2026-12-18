import React, { useState } from 'react';
import { 
  X, 
  ChevronRight, 
  MessageCircle, 
  Home,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { Footer } from './Footer';

interface ColorStudioPageProps {
  onNavigateHome: () => void;
  onOpenSiteVisit: () => void;
  onOpenCatalog: (category?: string, brand?: string) => void;
  onOpenEpoxyPage?: () => void;
  onOpenServicesPage?: () => void;
  onOpenContact: () => void;
  onOpenApplySupplyPage?: () => void;
}

interface PdfShadeCard {
  name: string;
  pdfUrl: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// OFFICIAL SHADE CARDS & BROCHURE PDF CATALOGS (paintshopmzn.com)
// Aligned strictly in sequence from top to bottom
// ─────────────────────────────────────────────────────────────────────────────

// Section 2: Asian Paints Subsections
const ASIAN_PREMIUM_TEXTURES: PdfShadeCard[] = [
  { name: 'Apex Ultima Allura', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/Allura-1080X1920-Allura_1080X19201_compressed.pdf' },
  { name: 'Materials Special', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/AP-RP-Material-Inner-V4.pdf' },
  { name: 'Material Finishes', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/concrete.pdf' },
];

const ASIAN_TEXTURES: PdfShadeCard[] = [
  { name: 'Apex Createx', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/AP_Cretex_SandStone.pdf' },
  { name: 'Royale Neu', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/royale-neu-2017_Final-Artworks.pdf' },
  { name: 'Royale Play', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/toaz.info-royale-play-neupdf-pr_acdf5403f59e6ef00052130f04861951.pdf' },
];

const DOORS_ENAMELS: PdfShadeCard[] = [
  { name: 'Doors Enamels', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/enaml.pdf' },
];

const INTERIOR_EXTERIOR: PdfShadeCard[] = [
  { name: 'AP Colours Books', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/ap-book-of-colours.pdf' },
  { name: 'Exterior Books Of Colours', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/exterior-book-of-colours-ASIAN.pdf' },
];

const NILAYA_WALLCOVERINGS: PdfShadeCard[] = [
  { name: 'Nilaya Arc', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/NALAYA_AP_Pearlscent_Final.pdf' },
  { name: 'AP Matt', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/NALAYA_AP_SC_Matt.pdf' },
];

const SHADE_CARDS_FANDECK: PdfShadeCard[] = [
  { name: 'ACE Apex', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/ACE-APEX-SHADE-CARD.pdf' },
  { name: 'Asian Paints', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/Asian-Paints-Color-Shade.pdf' },
  { name: 'Royal', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/royal.pdf' },
  { name: 'Royale Book Of Colours', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/Royale-Book-of-Colours.pdf' },
  { name: 'Ultima Book Of Colours', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/ultima-book-of-colours.pdf' },
];

// Section 3: Catalog Groups
const WOODTECH_SHADES: PdfShadeCard[] = [
  { name: 'Woodtech Spectra Shades', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/WOODTECH-SPECTRA-SHADES_FINAL-1.pdf' },
];

const BERGER_SHADES: PdfShadeCard[] = [
  { name: 'Berger Industrial', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/berger-industrial-.pdf' },
];

const ESDEE_SHADES: PdfShadeCard[] = [
  { name: 'Esdee Paints', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/esdee-n.c.-other-colours.pdf' },
];

const JOTUN_VELVET: PdfShadeCard[] = [
  { name: 'Lady Design Velvet', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/29449_Jotun_LadyDesignVelvet_Brochure_A4_with_chips1.pdf' },
  { name: 'Shade Cards', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/128-Colour-Card1.pdf' },
];

const JOTUN_TEXTURES: PdfShadeCard[] = [
  { name: 'Romano', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/romano1.pdf' },
  { name: 'Stucco', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/stuco.pdf' },
  { name: 'Touch Of Suede', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/Touch-of-Suede-E-Catalog-4-compressed1.pdf' },
];

const NIPPON_PREMIUM: PdfShadeCard[] = [
  { name: 'Interior & Exterior', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/np-colour-card-interior-exterior.pdf' },
  { name: 'Textures', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/momento-enhancer-colour-book.pdf' },
];

const NIPPON_SHADE_CARDS: PdfShadeCard[] = [
  { name: 'Economy Product', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/ECONOMY-PRODUCT-SHADE-CARD-DIGITAL.pdf' },
  { name: 'Exterior', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/Exterior-Shade-Card-2024-FINAL.pdf' },
  { name: 'Interior', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/Interior-Shade-Card-2025-Final-PDF.pdf' },
];

const SAMOSAM_SHADES: PdfShadeCard[] = [
  { name: 'Samosam Paints', pdfUrl: 'https://paintshopmzn.com/wp-content/uploads/2025/10/snosem.pdf' },
];

export const ColorStudioPage: React.FC<ColorStudioPageProps> = ({
  onNavigateHome,
  onOpenSiteVisit,
  onOpenCatalog,
  onOpenEpoxyPage,
  onOpenServicesPage,
  onOpenContact,
  onOpenApplySupplyPage,
}) => {
  const [showChatBubble, setShowChatBubble] = useState(true);

  // Reusable component to render glass pill PDF button
  const renderPdfButton = (item: PdfShadeCard) => (
    <a
      key={item.name}
      href={item.pdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-pill-btn no-underline group flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
      title={`Open & Download ${item.name} PDF Shade Card`}
    >
      <FileText className="w-4 h-4 text-[#4A7BB0] opacity-75 group-hover:opacity-100 transition-opacity flex-shrink-0" />
      <span>{item.name}</span>
    </a>
  );

  return (
    <div className="w-full min-h-screen bg-[#EAEFF4] font-nav text-slate-900 selection:bg-[#B8D2EE] selection:text-[#0F172A] relative">

      {/* 1. Hero Header Banner with Dynamic Looping Paint Video */}
      <section className="relative w-full h-[280px] sm:h-[320px] lg:h-[360px] pt-20 sm:pt-24 bg-black flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Dynamic Continuous Looping Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          className="absolute inset-0 w-full h-full object-cover opacity-85"
        >
          <source src="/videos/color.mp4" type="video/mp4" />
          <source src="/videos/colors.mp4" type="video/mp4" />
          <source src="/paintvideo.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/70 backdrop-blur-[0.5px]" />

        <div className="relative z-10 px-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-sans text-white tracking-[-0.03em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
            Color Studio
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
            <span className="text-[#8FB3DE] font-bold tracking-widest">COLOR STUDIO</span>
            {onOpenEpoxyPage && (
              <>
                <span className="text-white/50">|</span>
                <button
                  onClick={onOpenEpoxyPage}
                  className="text-white/80 hover:text-[#8FB3DE] flex items-center gap-1 transition-colors cursor-pointer"
                  title="View Epoxy Page"
                >
                  <span>EPOXY</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </nav>
        </div>
      </section>

      {/* 2. Asian Paints Section (Frosted Liquid Glass Studio Canvas) */}
      <section 
        id="asian"
        className="w-full py-12 sm:py-16 px-4 sm:px-8 lg:px-12 transition-all duration-300 relative"
        style={{
          background: 'radial-gradient(circle at 15% 15%, rgba(255, 255, 255, 0.85) 0%, rgba(234, 240, 248, 0.5) 50%, transparent 100%), linear-gradient(180deg, #EAEFF5 0%, #E3E9F1 100%)',
        }}
      >
        <div className="max-w-[1240px] mx-auto">
          
          {/* Main Brand Title Header with Theme-Worthy Glass Display Styling */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-8 sm:mb-10 pb-4 border-b border-slate-300/60">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/90 shadow-[0_2px_8px_rgba(0,0,0,0.03)] text-[11px] font-semibold uppercase tracking-widest text-slate-600 mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A7BB0]" />
                <span>Architectural Surface &amp; Color Studio</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F172A] tracking-[-0.03em] font-sans">
                Asian Paints
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2 sm:mt-0 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#4A7BB0]" />
              <span>Authorized Computerized Tinting Depot</span>
            </p>
          </div>

          {/* Subsection 1: Asian Premium Textures */}
          <div className="mb-8 sm:mb-10">
            <h3 className="text-base sm:text-lg font-semibold text-[#1E293B] mb-3.5 tracking-[-0.01em] flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7CA8D8] shadow-[0_0_8px_rgba(124,168,216,0.6)]" />
              <span>Asian Premium Textures</span>
            </h3>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {ASIAN_PREMIUM_TEXTURES.map(renderPdfButton)}
            </div>
          </div>

          {/* Subsection 2: Asian Textures */}
          <div className="mb-8 sm:mb-10">
            <h3 className="text-base sm:text-lg font-semibold text-[#1E293B] mb-3.5 tracking-[-0.01em] flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7CA8D8] shadow-[0_0_8px_rgba(124,168,216,0.6)]" />
              <span>Asian Textures</span>
            </h3>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {ASIAN_TEXTURES.map(renderPdfButton)}
            </div>
          </div>

          {/* Subsection 3: Doors Enamels */}
          <div className="mb-8 sm:mb-10">
            <h3 className="text-base sm:text-lg font-semibold text-[#1E293B] mb-3.5 tracking-[-0.01em] flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7CA8D8] shadow-[0_0_8px_rgba(124,168,216,0.6)]" />
              <span>Doors Enamels</span>
            </h3>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {DOORS_ENAMELS.map(renderPdfButton)}
            </div>
          </div>

          {/* Subsection 4: Interior & Exterior */}
          <div className="mb-8 sm:mb-10">
            <h3 className="text-base sm:text-lg font-semibold text-[#1E293B] mb-3.5 tracking-[-0.01em] flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7CA8D8] shadow-[0_0_8px_rgba(124,168,216,0.6)]" />
              <span>Interior &amp; Exterior</span>
            </h3>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {INTERIOR_EXTERIOR.map(renderPdfButton)}
            </div>
          </div>

          {/* Subsection 5: Nilaya */}
          <div className="mb-8 sm:mb-10">
            <h3 className="text-base sm:text-lg font-semibold text-[#1E293B] mb-3.5 tracking-[-0.01em] flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7CA8D8] shadow-[0_0_8px_rgba(124,168,216,0.6)]" />
              <span>Nilaya Wallcoverings</span>
            </h3>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {NILAYA_WALLCOVERINGS.map(renderPdfButton)}
            </div>
          </div>

          {/* Subsection 6: Shade Card */}
          <div className="mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-[#1E293B] mb-3.5 tracking-[-0.01em] flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7CA8D8] shadow-[0_0_8px_rgba(124,168,216,0.6)]" />
              <span>Shade Card &amp; Fandecks</span>
            </h3>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {SHADE_CARDS_FANDECK.map(renderPdfButton)}
            </div>
          </div>

        </div>
      </section>

      {/* 3. Catalog Groups (Woodtech, Berger, Esdee, Jotun, Nippon, Samosam) */}
      <section 
        className="w-full py-12 sm:py-16 px-4 sm:px-8 lg:px-12 relative border-t border-slate-300/60"
        style={{
          background: 'radial-gradient(circle at 85% 25%, rgba(255, 255, 255, 0.8) 0%, rgba(230, 238, 247, 0.45) 50%, transparent 100%), linear-gradient(180deg, #E3E9F1 0%, #DCE3EC 100%)',
        }}
      >
        <div className="max-w-[1240px] mx-auto space-y-12 sm:space-y-14">
          
          {/* Group 1: Woodtech Spectra Shades */}
          <div className="pb-8 border-b border-slate-300/50">
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A7BB0]" />
                <span>Wood Finishing &amp; PU Polish</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-[-0.025em] font-sans">
                Woodtech Spectra Shades
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {WOODTECH_SHADES.map(renderPdfButton)}
            </div>
          </div>

          {/* Group 2: Berger Paints */}
          <div id="berger" className="pb-8 border-b border-slate-300/50">
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A7BB0]" />
                <span>Industrial &amp; Protective Coatings</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-[-0.025em] font-sans">
                Berger Paints
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {BERGER_SHADES.map(renderPdfButton)}
            </div>
          </div>

          {/* Group 3: Esdee Paints */}
          <div id="esdee" className="pb-8 border-b border-slate-300/50">
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A7BB0]" />
                <span>Automotive &amp; High-Durability Metals</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-[-0.025em] font-sans">
                Esdee Paints
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {ESDEE_SHADES.map(renderPdfButton)}
            </div>
          </div>

          {/* Group 4: Jotun Paints */}
          <div id="jotun" className="pb-8 border-b border-slate-300/50">
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A7BB0]" />
                <span>Scandinavian Luxury Finishes</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-[-0.025em] font-sans">
                Jotun Paints
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
              {JOTUN_VELVET.map(renderPdfButton)}
            </div>

            {/* Jotun Textures Subhead */}
            <h4 className="text-base sm:text-lg font-semibold text-[#1E293B] mb-3.5 tracking-[-0.01em] flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7CA8D8] shadow-[0_0_8px_rgba(124,168,216,0.6)]" />
              <span>Textures &amp; Stucco</span>
            </h4>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {JOTUN_TEXTURES.map(renderPdfButton)}
            </div>
          </div>

          {/* Group 5: Nippon Paints */}
          <div id="nippon" className="pb-8 border-b border-slate-300/50">
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A7BB0]" />
                <span>Japanese High-Tech Coatings</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-[-0.025em] font-sans">
                Nippon Paints
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
              {NIPPON_PREMIUM.map(renderPdfButton)}
            </div>

            {/* Nippon Shade Cards Subhead */}
            <h4 className="text-base sm:text-lg font-semibold text-[#1E293B] mb-3.5 tracking-[-0.01em] flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#7CA8D8] shadow-[0_0_8px_rgba(124,168,216,0.6)]" />
              <span>Shade Cards</span>
            </h4>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {NIPPON_SHADE_CARDS.map(renderPdfButton)}
            </div>
          </div>

          {/* Group 6: Samosam */}
          <div id="sam">
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A7BB0]" />
                <span>Wall Distempers &amp; Minerals</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-[-0.025em] font-sans">
                Samosam
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {SAMOSAM_SHADES.map(renderPdfButton)}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Official Royal Emerald & Gold Theme Footer (Matching Homepage) */}
      <Footer
        onNavigateHome={onNavigateHome}
        onOpenSiteVisit={onOpenSiteVisit}
        onOpenColorStudio={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onOpenServicesPage={onOpenServicesPage}
        onOpenApplySupplyPage={onOpenApplySupplyPage}
        onOpenCatalog={onOpenCatalog}
        onOpenContact={onOpenContact}
      />

      {/* 5. Floating WhatsApp & Chat Prompts */}
      <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Chat Bubble Prompt */}
        {showChatBubble && (
          <div className="glass-panel-card rounded-3xl p-4 shadow-2xl flex flex-col gap-2.5 max-w-[230px] animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>👋 Hi! How can we help?</span>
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
                onClick={onOpenContact}
                className="text-[11px] font-medium text-slate-800 bg-white/70 hover:bg-white border border-white/80 rounded-full px-3 py-1 text-left transition-colors cursor-pointer shadow-xs"
              >
                I have a question &rarr;
              </button>
              <button 
                onClick={onOpenSiteVisit}
                className="text-[11px] font-medium text-slate-800 bg-white/70 hover:bg-white border border-white/80 rounded-full px-3 py-1 text-left transition-colors cursor-pointer shadow-xs"
              >
                Tell me more &rarr;
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp Floating Action Button */}
        <a
          href="https://wa.me/919837055555?text=Hello%20Gupta%20Paints,%20I%20am%20looking%20for%20Color%20Studio%20shade%20cards"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        </a>
      </div>

    </div>
  );
};
