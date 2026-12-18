import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Heart,
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight,
  Sparkles,
  MapPin
} from 'lucide-react';
import { FEATURED_PRODUCTS } from '../data/mockData';

interface HeaderProps {
  onOpenSiteVisit: () => void;
  onOpenCart: () => void;
  onOpenColorStudio: () => void;
  onOpenEpoxyPage?: () => void;
  onOpenServicesPage?: () => void;
  onOpenCatalog: (category?: string, brand?: string) => void;
  onOpenDownloads: () => void;
  onOpenDownloadsPage?: () => void;
  onOpenContact: () => void;
  onOpenApplySupplyPage?: () => void;
  onOpenContactPage?: () => void;
  cartCount: number;
  cartTotal?: number;
  onNavigateHome?: () => void;
  currentPage?: 'home' | 'color-studio' | 'epoxy' | 'services' | 'apply-supply' | 'contact' | 'downloads';
  activeShadeHex?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSiteVisit,
  onOpenCart,
  onOpenColorStudio,
  onOpenEpoxyPage,
  onOpenServicesPage,
  onOpenCatalog,
  onOpenDownloads,
  onOpenDownloadsPage,
  onOpenContact,
  onOpenApplySupplyPage,
  onOpenContactPage,
  cartCount,
  cartTotal = 0,
  onNavigateHome,
  currentPage = 'home',
  activeShadeHex,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Dynamic scroll listener: transparent when on hero section, white when scrolled down
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const filteredSearch = searchQuery.trim() === ''
    ? []
    : FEATURED_PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 w-full px-3 sm:px-6 pointer-events-none transition-all duration-500">
      <div className="max-w-[1380px] mx-auto pointer-events-auto">
        {/* Floating Pill Navbar Container: Transparent over hero section, solid white when scrolled */}
        <div 
          className={`transition-all duration-500 rounded-2xl lg:rounded-full px-5 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4 xl:gap-8 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md border border-[#dedad0] shadow-[0_12px_36px_rgba(0,0,0,0.08)]'
              : 'bg-black/20 backdrop-blur-xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.25)]'
          }`}
          style={
            !isScrolled && activeShadeHex
              ? {
                  borderColor: `${activeShadeHex}66`,
                  boxShadow: `0 8px 32px rgba(0,0,0,0.25), 0 0 25px ${activeShadeHex}35`,
                }
              : undefined
          }
        >
          
          {/* Left Brand Identity */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigateHome) onNavigateHome();
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center group flex-shrink-0 cursor-pointer"
            title="Gupta Paints - Return to Home"
          >
            {/* Official Brand Logo Emblem */}
            <img
              src="/logo.png"
              alt="Gupta Paints Since 1966"
              className="h-11 sm:h-12 w-auto object-contain flex-shrink-0 group-hover:scale-105 transition-transform duration-200 drop-shadow-sm"
            />
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav className={`hidden lg:flex items-center gap-3.5 xl:gap-6 2xl:gap-8 text-[12px] xl:text-[13px] font-bold tracking-wider uppercase flex-shrink-0 transition-colors ${
            isScrolled ? 'text-gray-800' : 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]'
          }`}>
            
            {/* COLOR STUDIO with Dropdown */}
            <div
              className="relative flex-shrink-0"
              onMouseEnter={() => setActiveDropdown('color-studio')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={onOpenColorStudio}
                className={`whitespace-nowrap flex items-center gap-1.5 transition-colors py-2 cursor-pointer ${
                  currentPage === 'color-studio'
                    ? 'text-[#7d6f3b] font-black'
                    : 'hover:text-[#7d6f3b]'
                }`}
              >
                <span>COLOR STUDIO</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#7d6f3b] transition-transform" />
              </button>

              {activeDropdown === 'color-studio' && (
                <div className="absolute top-full left-0 w-48 bg-white/98 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl p-2 z-50 text-slate-700 normal-case flex flex-col gap-0.5 animate-in fade-in slide-in-from-top-1 duration-150">
                  {[
                    { label: 'Asian Paints', targetId: 'asian' },
                    { label: 'Berger Industrial', targetId: 'berger' },
                    { label: 'Esdee Paints', targetId: 'esdee' },
                    { label: 'Jotun Paints', targetId: 'jotun' },
                    { label: 'Nippon Paints', targetId: 'nippon' },
                    { label: 'Samosam', targetId: 'sam' },
                  ].map((item) => (
                    <button
                      key={item.targetId}
                      onClick={() => {
                        onOpenColorStudio();
                        setActiveDropdown(null);
                        setTimeout(() => {
                          const el = document.getElementById(item.targetId);
                          if (el) {
                            el.scrollIntoView({ behavior: 'smooth' });
                          }
                        }, 120);
                      }}
                      className="w-full text-left px-3.5 py-2 rounded-xl text-slate-600 hover:text-[#43638C] hover:bg-slate-50 font-medium text-[13.5px] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* EPOXY */}
            <button
              onClick={() => {
                if (onOpenEpoxyPage) onOpenEpoxyPage();
              }}
              className={`whitespace-nowrap flex-shrink-0 transition-colors py-2 cursor-pointer ${
                currentPage === 'epoxy'
                  ? 'text-[#7d6f3b] font-black'
                  : isScrolled ? 'hover:text-[#7d6f3b]' : 'hover:text-amber-300'
              }`}
            >
              EPOXY
            </button>

            {/* SERVICES */}
            <button
              onClick={() => {
                if (onOpenServicesPage) onOpenServicesPage();
                else onOpenSiteVisit();
              }}
              className={`whitespace-nowrap flex-shrink-0 transition-colors py-2 cursor-pointer ${
                currentPage === 'services'
                  ? 'text-[#7d6f3b] font-black'
                  : isScrolled ? 'hover:text-[#7d6f3b]' : 'hover:text-amber-300'
              }`}
            >
              SERVICES
            </button>

            {/* DOWNLOADS */}
            <button
              onClick={() => {
                if (onOpenDownloadsPage) onOpenDownloadsPage();
                else onOpenDownloads();
              }}
              className={`whitespace-nowrap flex-shrink-0 transition-colors py-2 cursor-pointer ${
                currentPage === 'downloads'
                  ? 'text-[#7d6f3b] font-black'
                  : isScrolled ? 'hover:text-[#7d6f3b]' : 'hover:text-amber-300'
              }`}
            >
              DOWNLOADS
            </button>

            {/* APPLY & SUPPLY PORTAL */}
            <button
              onClick={() => {
                if (onOpenApplySupplyPage) onOpenApplySupplyPage();
                else onOpenContact();
              }}
              className={`whitespace-nowrap flex-shrink-0 transition-colors py-2 cursor-pointer ${
                currentPage === 'apply-supply'
                  ? 'text-[#7d6f3b] font-black'
                  : isScrolled ? 'hover:text-[#7d6f3b]' : 'hover:text-amber-300'
              }`}
            >
              APPLY &amp; SUPPLY PORTAL
            </button>

            {/* CONTACT US */}
            <button
              onClick={() => {
                if (onOpenContactPage) onOpenContactPage();
                else onOpenContact();
              }}
              className={`whitespace-nowrap flex-shrink-0 transition-colors py-2 cursor-pointer ${
                currentPage === 'contact'
                  ? 'text-[#7d6f3b] font-black'
                  : isScrolled ? 'hover:text-[#7d6f3b]' : 'hover:text-amber-300'
              }`}
            >
              CONTACT US
            </button>
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3 sm:gap-4 xl:gap-5 flex-shrink-0">
            
            {/* SEARCH */}
            <div ref={searchContainerRef} className="relative flex-shrink-0">
              {isSearchOpen ? (
                <div className={`flex items-center rounded-full px-3.5 py-1.5 shadow-inner transition-colors ${
                  isScrolled 
                    ? 'bg-gray-50 border border-gray-200 text-gray-800' 
                    : 'bg-black/40 backdrop-blur-md border border-white/30 text-white'
                }`}>
                  <Search className={`w-4 h-4 mr-2 flex-shrink-0 ${isScrolled ? 'text-[#7d6f3b]' : 'text-amber-300'}`} />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Royale, Berger..."
                    className={`text-xs bg-transparent border-none outline-none w-32 sm:w-44 ${
                      isScrolled ? 'text-gray-800 placeholder:text-gray-400' : 'text-white placeholder:text-white/60'
                    }`}
                  />
                  <button
                    onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}
                    className={`ml-1 cursor-pointer transition-colors ${isScrolled ? 'text-gray-400 hover:text-gray-600' : 'text-white/60 hover:text-white'}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className={`whitespace-nowrap flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer py-2 px-1 ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-[#7d6f3b]' 
                      : 'text-white hover:text-amber-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]'
                  }`}
                  title="Search Store"
                >
                  <Search className={`w-4 h-4 stroke-[2.2] transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
                  <span className="hidden sm:inline">SEARCH</span>
                </button>
              )}

              {/* Autocomplete Search Dropdown */}
              {isSearchOpen && searchQuery.trim() !== '' && filteredSearch.length > 0 && (
                <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden divide-y divide-gray-100">
                  {filteredSearch.slice(0, 4).map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        onOpenCatalog(p.category, p.brand);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="p-3 hover:bg-[#7d6f3b]/10 flex items-center justify-between text-xs cursor-pointer transition-colors"
                    >
                      <div>
                        <span className="font-bold text-gray-900 block">{p.name}</span>
                        <span className="text-[10px] text-[#7d6f3b]">{p.brand} • ₹{p.pricePerLiter}/L</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#7d6f3b]" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* MAP SYMBOL / GOOGLE MAPS STORE LOCATION */}
            <a
              href="https://www.google.com/search?sca_esv=dc9ce39bf885719d&sxsrf=AE3TifO5aGIVnuQI26t_r0bqWGgd99wlVw:1761846226047&kgmid=/g/11pcnxxvsl&q=Gupta+paints+house+-+Paint+Store+in+Muzaffarnagar&shndl=30&shem=dacl,lcuae,uaasie,shrtsdl&source=sh/x/loc/uni/m1/1&kgs=75b66375183ef794&utm_source=dacl,lcuae,uaasie,shrtsdl,sh/x/loc/uni/m1/1"
              target="_blank"
              rel="noopener noreferrer"
              className={`whitespace-nowrap flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer py-2 px-1 flex-shrink-0 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-[#7d6f3b]' 
                  : 'text-white hover:text-amber-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]'
              }`}
              title="Locate Gupta Paints House on Google Maps"
              aria-label="Store Location on Google Maps"
            >
              <MapPin className={`w-4 h-4 stroke-[2.2] transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
              <span className="hidden sm:inline">MAP</span>
            </a>

            {/* SAVED with Heart Icon & Round Count Badge */}
            <button
              onClick={onOpenCart}
              className={`whitespace-nowrap flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer relative py-2 px-1 flex-shrink-0 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-[#7d6f3b]' 
                  : 'text-white hover:text-amber-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]'
              }`}
              title="Saved Items / Cart"
            >
              <Heart className={`w-4 h-4 transition-colors ${
                isScrolled ? 'text-[#7d6f3b] fill-[#7d6f3b]' : 'text-amber-300 fill-amber-300 drop-shadow'
              }`} />
              <span className="hidden sm:inline">SAVED</span>
              <span className={`w-5 h-5 min-w-[20px] rounded-full text-[10.5px] font-black flex items-center justify-center leading-none shadow-sm transition-colors ${
                isScrolled ? 'bg-[#8c7d48] text-[#1a160c]' : 'bg-amber-400 text-neutral-950 shadow-md'
              }`}>
                {cartCount > 0 ? cartCount : 1}
              </span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-1.5 rounded-lg transition-colors cursor-pointer flex-shrink-0 ${
                isScrolled ? 'text-gray-700 hover:text-black' : 'text-white hover:text-amber-300'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Card */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 bg-white/98 backdrop-blur-md border border-[#e8e6df] rounded-2xl shadow-2xl p-4 text-xs font-bold uppercase text-gray-800 space-y-2.5">
            <button
              onClick={() => { onOpenColorStudio(); setMobileMenuOpen(false); }}
              className="w-full text-left py-2 px-3 rounded-xl hover:bg-neutral-50 hover:text-[#7d6f3b] flex items-center justify-between transition-colors"
            >
              <span>COLOR STUDIO</span>
              <span className="text-[10px] text-[#7d6f3b] font-semibold">Royale &amp; Silk</span>
            </button>

            <button
              onClick={() => { 
                if (onOpenEpoxyPage) onOpenEpoxyPage();
                setMobileMenuOpen(false); 
              }}
              className={`w-full text-left py-2 px-3 rounded-xl hover:bg-neutral-50 flex items-center justify-between transition-colors ${
                currentPage === 'epoxy' ? 'text-[#7d6f3b] font-black' : 'hover:text-[#7d6f3b]'
              }`}
            >
              <span>EPOXY</span>
              <span className="text-[10px] text-[#7d6f3b] font-semibold">Video Showcase &amp; Screeds</span>
            </button>

            <button
              onClick={() => { 
                if (onOpenServicesPage) onOpenServicesPage();
                else onOpenSiteVisit(); 
                setMobileMenuOpen(false); 
              }}
              className={`w-full text-left py-2 px-3 rounded-xl hover:bg-neutral-50 flex items-center justify-between transition-colors ${
                currentPage === 'services' ? 'text-[#7d6f3b] font-black' : 'hover:text-[#7d6f3b]'
              }`}
            >
              <span>SERVICES</span>
              <span className="text-[10px] text-[#7d6f3b] font-semibold">9 Core Divisions</span>
            </button>

            <button
              onClick={() => { 
                if (onOpenDownloadsPage) onOpenDownloadsPage();
                else onOpenDownloads(); 
                setMobileMenuOpen(false); 
              }}
              className={`w-full text-left py-2 px-3 rounded-xl hover:bg-neutral-50 flex items-center justify-between transition-colors ${
                currentPage === 'downloads' ? 'text-[#7d6f3b] font-black' : 'hover:text-[#7d6f3b]'
              }`}
            >
              <span>DOWNLOADS</span>
              <span className="text-[10px] text-[#7d6f3b] font-semibold">Shade Cards &amp; PDF</span>
            </button>

            <button
              onClick={() => { 
                if (onOpenApplySupplyPage) onOpenApplySupplyPage();
                else onOpenContact(); 
                setMobileMenuOpen(false); 
              }}
              className={`w-full text-left py-2 px-3 rounded-xl hover:bg-neutral-50 flex items-center justify-between transition-colors ${
                currentPage === 'apply-supply' ? 'text-[#7d6f3b] font-black' : 'hover:text-[#7d6f3b]'
              }`}
            >
              <span>APPLY &amp; SUPPLY PORTAL</span>
              <span className="text-[10px] text-[#7d6f3b] font-semibold">Turnkey Execution</span>
            </button>

            <button
              onClick={() => { 
                if (onOpenContactPage) onOpenContactPage();
                else onOpenContact(); 
                setMobileMenuOpen(false); 
              }}
              className={`w-full text-left py-2 px-3 rounded-xl hover:bg-neutral-50 flex items-center justify-between transition-colors ${
                currentPage === 'contact' ? 'text-[#7d6f3b] font-black' : 'hover:text-[#7d6f3b]'
              }`}
            >
              <span>CONTACT US</span>
              <span className="text-[10px] text-[#7d6f3b] font-semibold">Depot &amp; Support</span>
            </button>

            <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
              <a
                href="https://www.google.com/search?sca_esv=dc9ce39bf885719d&sxsrf=AE3TifO5aGIVnuQI26t_r0bqWGgd99wlVw:1761846226047&kgmid=/g/11pcnxxvsl&q=Gupta+paints+house+-+Paint+Store+in+Muzaffarnagar&shndl=30&shem=dacl,lcuae,uaasie,shrtsdl&source=sh/x/loc/uni/m1/1&kgs=75b66375183ef794&utm_source=dacl,lcuae,uaasie,shrtsdl,sh/x/loc/uni/m1/1"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-amber-50/70 hover:bg-amber-100/70 text-[#0b2e23] border border-amber-200/50 text-xs font-bold transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#7d6f3b]" />
                <span>Locate Store on Google Maps</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
