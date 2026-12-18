import React from 'react';
import { 
  Facebook, 
  Youtube, 
  Instagram, 
  Twitter, 
  MapPin, 
  Phone, 
  Mail,
  Clock,
  CreditCard,
  Truck
} from 'lucide-react';
import { STORE_INFO } from '../data/mockData';

interface FooterProps {
  onOpenSiteVisit?: () => void;
  onOpenColorStudio?: () => void;
  onOpenServicesPage?: () => void;
  onOpenCatalog?: (cat?: string, brand?: string) => void;
  onOpenDownloads?: () => void;
  onOpenDownloadsPage?: () => void;
  onOpenContact?: () => void;
  onNavigateHome?: () => void;
  onOpenApplySupplyPage?: () => void;
  onOpenContactPage?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenSiteVisit,
  onOpenColorStudio,
  onOpenServicesPage,
  onOpenCatalog,
  onOpenDownloads,
  onOpenDownloadsPage,
  onOpenContact,
  onNavigateHome,
  onOpenApplySupplyPage,
  onOpenContactPage,
}) => {
  const handleCatalog = (cat?: string, brand?: string) => {
    if (onOpenCatalog) onOpenCatalog(cat, brand);
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  return (
    <footer className="w-full bg-[#071e16] text-[#f3e5ab]/80 font-nav">
      {/* 1. Value Props Bar in Royal Emerald & Gold (Matching image.png) */}
      <div className="border-b border-[#c5a059]/30 bg-[#0b2e23] py-8 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* We are open */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-[#c5a059] bg-[#071e16] flex items-center justify-center text-[#d4af37] flex-shrink-0 shadow-sm">
              <Clock className="w-6 h-6 stroke-[#d4af37]" />
            </div>
            <div>
              <div className="text-[15px] font-bold text-[#e5c57a] tracking-wide font-luxury">We are open</div>
              <div className="text-xs text-[#f3e5ab]/80 mt-0.5">{STORE_INFO.workingHours.weekdays}</div>
              <div className="text-xs text-[#f3e5ab]/80">{STORE_INFO.workingHours.sunday}</div>
            </div>
          </div>

          {/* Online Payment */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-[#c5a059] bg-[#071e16] flex items-center justify-center text-[#d4af37] flex-shrink-0 shadow-sm">
              <CreditCard className="w-6 h-6 stroke-[#d4af37]" />
            </div>
            <div>
              <div className="text-[15px] font-bold text-[#e5c57a] tracking-wide font-luxury">Online Payment.</div>
              <div className="text-xs text-[#f3e5ab]/80 mt-0.5">Secure payment option</div>
              <div className="text-xs text-[#f3e5ab]/70">UPI, NetBanking, Credit/Debit &amp; GST Invoicing</div>
            </div>
          </div>

          {/* Fast Delivery */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-[#c5a059] bg-[#071e16] flex items-center justify-center text-[#d4af37] flex-shrink-0 shadow-sm">
              <Truck className="w-6 h-6 stroke-[#d4af37]" />
            </div>
            <div>
              <div className="text-[15px] font-bold text-[#e5c57a] tracking-wide font-luxury">Fast Delivery.</div>
              <div className="text-xs text-[#f3e5ab]/80 mt-0.5">Get fastest delivery</div>
              <div className="text-xs text-[#f3e5ab]/70">Same-day dispatch across Muzaffarnagar &amp; NCR</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main 5-Column Navigation Grid with Gold Typography */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Col 1: USEFUL LINKS */}
          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-[#d4af37] mb-4">
              USEFUL LINKS
            </h4>
            <ul className="space-y-2 text-xs text-[#f3e5ab]/80">
              <li>
                <button onClick={handleHomeClick} className="hover:text-white transition-colors cursor-pointer text-left">Home</button>
              </li>
              <li>
                <button onClick={onOpenContactPage || onOpenContact} className="hover:text-white transition-colors cursor-pointer">About us</button>
              </li>
              <li>
                <button onClick={onOpenContactPage || onOpenContact} className="hover:text-white transition-colors cursor-pointer">Contact us</button>
              </li>
              <li>
                <button onClick={onOpenDownloadsPage || onOpenDownloads} className="hover:text-white transition-colors cursor-pointer">Downloads</button>
              </li>
              <li>
                <button onClick={onOpenApplySupplyPage || onOpenSiteVisit} className="hover:text-white transition-colors cursor-pointer text-left">Apply &amp; Supply Portal</button>
              </li>
              <li>
                <button onClick={onOpenApplySupplyPage || onOpenSiteVisit} className="hover:text-white transition-colors cursor-pointer">Find contractor</button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-white transition-colors cursor-pointer">My Account</button>
              </li>
            </ul>
          </div>

          {/* Col 2: CATEGORIES */}
          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-[#d4af37] mb-4">
              CATEGORIES
            </h4>
            <ul className="space-y-2 text-xs text-[#f3e5ab]/80">
              <li>
                <button onClick={() => handleCatalog(undefined, 'Asian Paints')} className="hover:text-white transition-colors cursor-pointer">Asian Paints</button>
              </li>
              <li>
                <button onClick={() => handleCatalog(undefined, 'Berger')} className="hover:text-white transition-colors cursor-pointer">Berger Industrial</button>
              </li>
              <li>
                <button onClick={() => handleCatalog('waterproofing')} className="hover:text-white transition-colors cursor-pointer">Water Proofing</button>
              </li>
              <li>
                <button onClick={() => handleCatalog('tools')} className="hover:text-white transition-colors cursor-pointer">White Cement &amp; Putty</button>
              </li>
              <li>
                <button onClick={() => handleCatalog('tools')} className="hover:text-white transition-colors cursor-pointer">Brush &amp; Tools</button>
              </li>
              <li>
                <button onClick={() => handleCatalog('texture')} className="hover:text-white transition-colors cursor-pointer">Wallpapers &amp; Textures</button>
              </li>
            </ul>
          </div>

          {/* Col 3: SERVICES */}
          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-[#d4af37] mb-4">
              SERVICES
            </h4>
            <ul className="space-y-2 text-xs text-[#f3e5ab]/80">
              <li>
                <button onClick={onOpenServicesPage || onOpenSiteVisit} className="hover:text-white transition-colors cursor-pointer text-left">Painting Service</button>
              </li>
              <li>
                <button onClick={onOpenServicesPage || onOpenSiteVisit} className="hover:text-white transition-colors cursor-pointer text-left">Interior Solutions</button>
              </li>
              <li>
                <button onClick={onOpenServicesPage || onOpenSiteVisit} className="hover:text-white transition-colors cursor-pointer text-left">Exterior Solutions</button>
              </li>
              <li>
                <button onClick={onOpenServicesPage || onOpenSiteVisit} className="hover:text-white transition-colors cursor-pointer text-left">Waterproofing</button>
              </li>
              <li>
                <button onClick={onOpenSiteVisit} className="hover:text-white transition-colors cursor-pointer text-left">Find Contractor</button>
              </li>
            </ul>
          </div>

          {/* Col 4: POLICY LINKS */}
          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-[#d4af37] mb-4">
              POLICY LINKS
            </h4>
            <ul className="space-y-2 text-xs text-[#f3e5ab]/80">
              <li>
                <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-white transition-colors">Terms &amp; Conditions</span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-white transition-colors">Refund &amp; Returns</span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-white transition-colors">Shipping Policy</span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-white transition-colors">Warranty Guidelines</span>
              </li>
            </ul>
          </div>

          {/* Col 5: SOCIAL LINKS */}
          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-[#d4af37] mb-4">
              SOCIAL LINKS
            </h4>
            <ul className="space-y-2.5 text-xs text-[#f3e5ab]/80">
              <li>
                <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Facebook className="w-4 h-4 text-[#1877f2] fill-[#1877f2]" />
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Youtube className="w-4 h-4 text-[#ff0000] fill-[#ff0000]" />
                  <span>YouTube</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Instagram className="w-4 h-4 text-[#e4405f]" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Twitter className="w-4 h-4 text-[#1da1f2] fill-[#1da1f2]" />
                  <span>Twitter</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Address and Store Details info card */}
        <div className="mt-10 pt-6 border-t border-[#c5a059]/30 flex flex-col md:flex-row items-center justify-between text-xs text-[#f3e5ab]/80 gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#d4af37] flex-shrink-0" />
            <span>{STORE_INFO.address}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>{STORE_INFO.phone}</span>
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>{STORE_INFO.email}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 3. Bottom Copyright Bar */}
      <div className="bg-[#051610] py-4 px-4 text-center text-xs text-[#f3e5ab]/60 border-t border-[#c5a059]/20">
        <p>
          Copyright ©2026-2027 <strong className="text-[#e5c57a]">paintshopmzn.com</strong> | Gupta Marble &amp; Paints House | Design &amp; Developed by Arclane Global
        </p>
      </div>
    </footer>
  );
};
