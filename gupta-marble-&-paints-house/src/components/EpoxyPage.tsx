import React, { useState, useRef } from 'react';
import { 
  Home, 
  ChevronRight, 
  ArrowUpRight, 
  Play, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  MessageCircle, 
  X
} from 'lucide-react';
import { Footer } from './Footer';

interface EpoxyPageProps {
  onNavigateHome: () => void;
  onOpenColorStudio: () => void;
  onOpenServicesPage?: () => void;
  onOpenApplySupplyPage?: () => void;
  onOpenSiteVisit: () => void;
  onOpenCatalog: (category?: string, brand?: string) => void;
  onOpenDownloads?: () => void;
  onOpenContactPage?: () => void;
}

interface EpoxyVideoItem {
  id: string;
  title: string;
  videoSrc: string;
  description: string;
}

const EPOXY_VIDEOS: EpoxyVideoItem[] = [
  {
    id: 'epoxy-1',
    title: 'METALLIC DESIGNER EPOXY',
    videoSrc: '/videos/epoxy1.mp4',
    description: 'Transform residential floors with seamless metallic marble veins and mirror sheens. Premium self-leveling resins deliver ultra-durable, bespoke luxury aesthetics resistant to stains, impacts, and daily wear.',
  },
  {
    id: 'epoxy-2',
    title: 'INDUSTRIAL SELF-LEVELING EPOXY',
    videoSrc: '/videos/epoxy2.mp4',
    description: 'Engineered for high-traffic manufacturing units, warehouses, and heavy machinery bays. Provides jointless compressive strength, chemical resistance, dust-free hygiene, and seamless slip-resistant surfaces built to endure severe industrial loads.',
  },
  {
    id: 'epoxy-3',
    title: 'QUARTZ FLAKE & TERRAZZO COATING',
    videoSrc: '/videos/epoxy3.mp4',
    description: 'Durable multi-colored decorative broadcast flakes embedded in UV-stable epoxy binder. Ideal for showrooms, garages, and commercial corridors seeking high-friction textured safety alongside contemporary designer appeal.',
  },
  {
    id: 'epoxy-4',
    title: 'HEAVY TRAFFIC PARKING BAY EPOXY',
    videoSrc: '/videos/epoxy4.mp4',
    description: 'High-build polyurethane and epoxy floor screed designed for multi-tier parking decks and basements. Prevents tire squeal, resists automotive fluids, oil stains, and hydrostatic moisture transmission.',
  },
  {
    id: 'epoxy-5',
    title: 'ANTI-STATIC ESD FLOORING',
    videoSrc: '/videos/epoxy5.mp4',
    description: 'Precision conductive and dissipative epoxy systems for electronics laboratories, pharmaceutical cleanrooms, and data centers. Dissipates electrostatic charges safely to protect sensitive microchips and critical hospital equipment.',
  },
  {
    id: 'epoxy-6',
    title: 'CHEMICAL & ACID RESISTANT COATING',
    videoSrc: '/videos/epoxy6.mp4',
    description: 'Specialized novolac epoxy formulation providing relentless protection against corrosive acids, industrial alkalis, and solvent spills. Formulated specifically for chemical processing plants, battery rooms, and testing laboratories.',
  },
  {
    id: 'epoxy-7',
    title: 'COMMERCIAL KITCHEN HYGIENIC EPOXY',
    videoSrc: '/videos/epoxy7.mp4',
    description: 'Seamless food-grade antibacterial epoxy resin with integrated thermal shock resistance. Easily sanitized with high-pressure steam, completely impervious to grease, organic oils, and bacterial microbial accumulation.',
  },
  {
    id: 'epoxy-8',
    title: 'MOISTURE BARRIER EPOXY PRIMER',
    videoSrc: '/videos/epoxy8.mp4',
    description: 'Deep-penetrating 100% solids epoxy damp-proof primer designed to suppress rising subterranean moisture in concrete slabs. Creates an unbreakable mechanical bond preventing blistering and premature floor delamination.',
  },
  {
    id: 'epoxy-9',
    title: 'CRYSTAL CLEAR RESIN CASTING',
    videoSrc: '/videos/epoxy9.mp4',
    description: 'Ultra-pure optical clarity casting resin formulated for live-edge river tables, countertop encapsulation, and artistic flooring. Offers extreme bubble release, zero VOCs, and non-yellowing UV-inhibited durability.',
  },
];

// Single Video Card Component without any overlay heading badges
const EpoxyVideoCard: React.FC<{
  item: EpoxyVideoItem;
  onOpenSiteVisit: () => void;
}> = ({ item, onOpenSiteVisit }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const handleWhatsAppConsult = () => {
    const text = encodeURIComponent(
      `Hello Gupta Marble & Paints House, I am interested in your ${item.title} service shown on your website.`
    );
    window.open(`https://wa.me/918192032511?text=${text}`, '_blank');
  };

  return (
    <div className="flex flex-col group">
      {/* Video Container (Vertical Portrait Card matching Reference Image) */}
      <div 
        onClick={togglePlay}
        className="relative w-full aspect-[9/15] sm:aspect-[9/14] bg-neutral-950 rounded-[28px] overflow-hidden shadow-md border border-neutral-200/80 cursor-pointer transition-all duration-300 group-hover:shadow-2xl group-hover:border-[#c5a059]/60"
      >
        <video
          ref={videoRef}
          src={item.videoSrc}
          loop
          muted={isMuted}
          autoPlay
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Subtle Vignette Gradient for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25 pointer-events-none" />

        {/* Top-Right Audio & Fullscreen Controls (Overlay heading/badge removed) */}
        <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
          <button
            onClick={toggleMute}
            className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white hover:text-[#f3e5ab] hover:bg-black/75 flex items-center justify-center transition-all cursor-pointer border border-white/20 shadow-sm"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={handleFullscreen}
            className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white hover:text-[#f3e5ab] hover:bg-black/75 flex items-center justify-center transition-all cursor-pointer border border-white/20 shadow-sm"
            title="Fullscreen View"
            aria-label="Fullscreen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Play / Pause Indicator in Center (Visible when paused) */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/30 backdrop-blur-[1px]">
            <div className="w-14 h-14 rounded-full bg-white/90 text-[#0b2e23] flex items-center justify-center shadow-2xl pl-0.5">
              <Play className="w-6 h-6 fill-[#0b2e23]" />
            </div>
          </div>
        )}
      </div>

      {/* Content Details Below Video (Theme Green #0b2e23 & Gold Accents) */}
      <div className="pt-4 pb-2 px-1 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 
            onClick={handleWhatsAppConsult}
            className="text-sm sm:text-base font-bold uppercase tracking-wide text-[#0b2e23] group-hover:text-[#7d6f3b] transition-colors cursor-pointer leading-tight font-nav"
          >
            {item.title}
          </h3>
          <button
            onClick={handleWhatsAppConsult}
            className="w-6 h-6 rounded-full bg-neutral-100 group-hover:bg-[#0b2e23] text-neutral-500 group-hover:text-[#f3e5ab] flex items-center justify-center transition-all flex-shrink-0 cursor-pointer shadow-xs"
            title="Inquire about this finish"
            aria-label="Inquire finish"
          >
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>

        {/* 25-Word Paragraph */}
        <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed font-normal">
          {item.description}
        </p>

        {/* Quick Consultation Triggers */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-semibold">
          <button
            onClick={onOpenSiteVisit}
            className="text-[#7d6f3b] hover:text-[#0b2e23] transition-colors cursor-pointer flex items-center gap-1 font-nav"
          >
            <span>Book Site Laser Test</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
          <button
            onClick={handleWhatsAppConsult}
            className="text-[#1b5e4b] hover:text-[#0b2e23] transition-colors cursor-pointer flex items-center gap-1 font-nav"
          >
            <MessageCircle className="w-3 h-3 fill-[#1b5e4b] text-white" />
            <span>WhatsApp Estimate</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const EpoxyPage: React.FC<EpoxyPageProps> = ({
  onNavigateHome,
  onOpenColorStudio,
  onOpenServicesPage,
  onOpenApplySupplyPage,
  onOpenSiteVisit,
  onOpenCatalog,
  onOpenDownloads,
  onOpenContactPage,
}) => {
  const [showChatBubble, setShowChatBubble] = useState(true);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-[#0b2e23] selection:text-[#f3e5ab] flex flex-col justify-between">
      
      <div>
        {/* ============================================================== */}
        {/* 1. HERO HEADER BANNER & BREADCRUMBS (100% Theme Matched)       */}
        {/* ============================================================== */}
        <section className="relative w-full h-[220px] sm:h-[280px] lg:h-[320px] overflow-hidden flex items-center justify-center text-center bg-black">
          {/* Looping Hero Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            className="absolute inset-0 w-full h-full object-cover opacity-65 scale-105"
          >
            <source src="/videos/epoxy3.mp4" type="video/mp4" />
            <source src="/videos/epoxy1.mp4" type="video/mp4" />
          </video>

          {/* Cinematic Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/75 backdrop-blur-[0.5px]" />

          <div className="relative z-10 px-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-luxury text-white tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
              Epoxy
            </h1>

            {/* Breadcrumb Bar */}
            <nav aria-label="Breadcrumb" className="text-xs sm:text-[13px] font-semibold tracking-wider text-white uppercase mt-3 flex items-center justify-center gap-2 drop-shadow">
              <button 
                onClick={onNavigateHome}
                className="text-white/80 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>HOME</span>
              </button>
              <span className="text-white/50">/</span>
              <span className="text-[#e5c57a] font-bold tracking-widest">EPOXY</span>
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
        {/* 2. SECTION INTRODUCTION & 3-COLUMN VIDEO SHOWCASE              */}
        {/* ============================================================== */}
        <section className="max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 bg-white">
          
          {/* Section Introduction (100% Theme Matched with font-luxury and #0b2e23) */}
          <div className="max-w-[1192px] mx-auto text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-2 text-xs font-bold tracking-[0.2em] uppercase text-[#7d6f3b]">
              <span className="w-6 h-[1.5px] bg-[#7d6f3b]" aria-hidden="true" />
              <span>Precision Surface Engineering</span>
              <span className="w-6 h-[1.5px] bg-[#7d6f3b]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-luxury text-[#0b2e23] tracking-tight leading-tight mb-4">
              Turnkey Surface Protection &amp; Precision Execution
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl mx-auto">
              Explore our complete suite of 9 specialized epoxy video demonstrations, engineered with German substrate moisture barriers, laser-leveled self-smoothing coats, and certified chemical resistance.
            </p>
          </div>

          {/* 3 Videos Per Row Grid Layout (3x3 = 9 Videos) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 xl:gap-12">
            {EPOXY_VIDEOS.map((item) => (
              <EpoxyVideoCard
                key={item.id}
                item={item}
                onOpenSiteVisit={onOpenSiteVisit}
              />
            ))}
          </div>

        </section>

      </div>

      {/* ============================================================== */}
      {/* 4. OFFICIAL ROYAL EMERALD & GOLD THEME FOOTER                 */}
      {/* ============================================================== */}
      <Footer
        onNavigateHome={onNavigateHome}
        onOpenSiteVisit={onOpenSiteVisit}
        onOpenColorStudio={onOpenColorStudio}
        onOpenServicesPage={onOpenServicesPage}
        onOpenApplySupplyPage={onOpenApplySupplyPage}
        onOpenCatalog={onOpenCatalog}
        onOpenDownloads={onOpenDownloads || (() => {})}
        onOpenContact={onOpenContactPage}
        onOpenContactPage={onOpenContactPage}
      />

      {/* ============================================================== */}
      {/* 5. FLOATING WHATSAPP & STORE ASSISTANT CHAT                   */}
      {/* ============================================================== */}
      <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {showChatBubble && (
          <div className="glass-panel-card rounded-3xl p-4 shadow-2xl flex flex-col gap-2.5 max-w-[230px] animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>👋 Inquiring about Epoxy?</span>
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
                Book laser inspection &rarr;
              </button>
              <a
                href="https://wa.me/918192032511?text=Hello%20Gupta%20Paints,%20I%20have%20an%20Epoxy%20flooring%20query"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-medium text-slate-800 bg-white/70 hover:bg-white border border-white/80 rounded-full px-3 py-1 text-left transition-colors cursor-pointer shadow-xs"
              >
                Ask on WhatsApp &rarr;
              </a>
            </div>
          </div>
        )}

        {/* WhatsApp Floating Action Button */}
        <a
          href="https://wa.me/918192032511?text=Hello%20Gupta%20Paints,%20I%20am%20inquiring%20about%20Epoxy%20Flooring%20and%20Resin%20Coatings"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Chat on WhatsApp with Epoxy Specialist"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        </a>
      </div>

    </div>
  );
};
