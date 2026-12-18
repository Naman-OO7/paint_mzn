import React, { useState } from 'react';
import { 
  Home, 
  ChevronRight, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageCircle, 
  Copy, 
  Check, 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  ExternalLink,
  X,
  Sparkles
} from 'lucide-react';
import { Footer } from './Footer';

interface ContactUsPageProps {
  onNavigateHome: () => void;
  onOpenColorStudio: () => void;
  onOpenEpoxyPage?: () => void;
  onOpenServicesPage?: () => void;
  onOpenApplySupplyPage?: () => void;
  onOpenSiteVisit: () => void;
  onOpenCatalog: (category?: string, brand?: string) => void;
  onOpenDownloads?: () => void;
}

export const ContactUsPage: React.FC<ContactUsPageProps> = ({
  onNavigateHome,
  onOpenColorStudio,
  onOpenEpoxyPage,
  onOpenServicesPage,
  onOpenApplySupplyPage,
  onOpenSiteVisit,
  onOpenCatalog,
  onOpenDownloads,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    projectType: '',
    space: '',
    totalArea: '',
    estimatedBudget: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showChatBubble, setShowChatBubble] = useState(true);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-[#0b2e23] selection:text-[#f3e5ab]">
      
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
          <source src="/videos/contact_us.mp4" type="video/mp4" />
          <source src="/videos/color.mp4" type="video/mp4" />
          <source src="/paintvideo.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/75 backdrop-blur-[0.5px]" />

        <div className="relative z-10 px-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-luxury text-white tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
            Contact us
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
            <span className="text-[#e5c57a] font-bold tracking-widest">CONTACT US</span>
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
            {onOpenApplySupplyPage && (
              <>
                <span className="text-white/50">|</span>
                <button
                  onClick={onOpenApplySupplyPage}
                  className="text-white/80 hover:text-amber-300 flex items-center gap-1 transition-colors cursor-pointer"
                  title="Apply & Supply Portal"
                >
                  <span>APPLY &amp; SUPPLY</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </nav>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. DIRECT CONTACT INFORMATION CARDS (3 INTERACTIVE CARDS)     */}
      {/* ============================================================== */}
      <section className="relative z-20 -mt-10 sm:-mt-14 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Address */}
          <div className="bg-white rounded-3xl border border-gray-200/90 shadow-lg hover:border-[#c5a059] hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 p-8 flex flex-col items-center justify-between text-center min-h-[220px] group">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#0b2e23] text-[#c5a059] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <MapPin className="w-6 h-6 text-[#d4af37]" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#7d6f3b] mb-1.5">
                Our Physical Depot
              </span>
              <h3 className="text-base sm:text-[17px] font-semibold text-[#0b2e23] leading-snug max-w-[280px]">
                37/b, New Mandi, Muzaffarnagar, Uttar Pradesh 251001, India
              </h3>
            </div>
            <a
              href="https://maps.google.com/?q=37/b,+New+Mandi,+Muzaffarnagar,+Uttar+Pradesh+251001,+India"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-xs font-bold text-[#7d6f3b] hover:text-[#0b2e23] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 2: Phone */}
          <div className="bg-white rounded-3xl border border-gray-200/90 shadow-lg hover:border-[#c5a059] hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 p-8 flex flex-col items-center justify-between text-center min-h-[220px] group">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#0b2e23] text-[#c5a059] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <Phone className="w-6 h-6 text-[#d4af37]" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#7d6f3b] mb-1.5">
                Direct Phone Hotline
              </span>
              <a 
                href="tel:+918192032511"
                className="text-xl sm:text-[22px] font-bold text-[#0b2e23] hover:text-[#7d6f3b] transition-colors"
              >
                +91-81920 32511
              </a>
              <p className="text-xs text-neutral-500 mt-1">
                Mon-Sat 9:00 AM – 7:30 PM
              </p>
            </div>
            <a
              href="https://wa.me/918192032511?text=Hello%20Gupta%20Paints,%20I%20have%20an%20inquiry%20regarding%20products%20and%20pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-xs font-bold text-[#7d6f3b] hover:text-[#0b2e23] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#7d6f3b]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Card 3: Email */}
          <div className="bg-white rounded-3xl border border-gray-200/90 shadow-lg hover:border-[#c5a059] hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 p-8 flex flex-col items-center justify-between text-center min-h-[220px] group">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#0b2e23] text-[#c5a059] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <Mail className="w-6 h-6 text-[#d4af37]" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#7d6f3b] mb-1.5">
                Customer Support Email
              </span>
              <a 
                href="mailto:support@paintshopmzn.com"
                className="text-lg sm:text-[19px] font-bold text-[#0b2e23] hover:text-[#7d6f3b] transition-colors break-all"
              >
                support@paintshopmzn.com
              </a>
              <p className="text-xs text-neutral-500 mt-1">
                Wholesale &amp; Retail Inquiries
              </p>
            </div>
            <a
              href="mailto:support@paintshopmzn.com"
              className="mt-4 text-xs font-bold text-[#7d6f3b] hover:text-[#0b2e23] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Compose Email</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. INQUIRIES FORM SECTION ("For Free Enquiry")                 */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b2e23]/5 border border-[#0b2e23]/10 text-xs font-bold text-[#0b2e23] uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Instant Digital Quotation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-luxury text-[#0b2e23] tracking-tight">
            For Free Enquiry
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 max-w-xl mx-auto mt-2 leading-relaxed">
            Schedule your complimentary on-site measurement and consult with our Muzaffarnagar depot specialists.
          </p>
        </div>

        {/* Elevated Luxury Form Card (Matching Image 1 Reference) */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-12 border border-[#c5a059]/30 shadow-2xl relative overflow-hidden">
          {/* Top Gold Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0b2e23] via-[#c5a059] to-[#0b2e23]" />

          {isSubmitted ? (
            <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-luxury text-[#0b2e23]">
                Enquiry Received Successfully!
              </h3>
              <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{formData.name}</strong>. Our team in New Mandi, Muzaffarnagar will respond to <strong>{formData.phone}</strong> shortly.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      email: '',
                      address: '',
                      projectType: '',
                      space: '',
                      totalArea: '',
                      estimatedBudget: '',
                    });
                  }}
                  className="px-6 py-2.5 rounded-full border border-neutral-300 hover:border-neutral-800 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
                <a
                  href={`https://wa.me/918192032511?text=Hello%20Gupta%20Paints,%20I%20just%20submitted%20a%20Free%20Enquiry%20for%20${encodeURIComponent(formData.space || formData.projectType || 'Painting')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-[#0f382c] hover:bg-[#07261c] border border-[#c5a059] text-[#f3e5ab] text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer flex items-center gap-1.5 shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-[#d4af37]" />
                  <span>Forward to WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              {/* Row 1: Name & Phone Number */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white text-neutral-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white text-neutral-800"
                  />
                </div>
              </div>

              {/* Row 2: Email & Address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter email id"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white text-neutral-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your address"
                    value={formData.address}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white text-neutral-800"
                  />
                </div>
              </div>

              {/* Row 3: Select Your Type of Project & Select the Space */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Select Your Type of Project <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.projectType}
                    onChange={(e) => setFormData(prev => ({ ...prev, projectType: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white text-neutral-800 cursor-pointer"
                  >
                    <option value="">--- Select Choice ---</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial / Factory">Industrial / Factory</option>
                    <option value="Epoxy Flooring & Coating">Epoxy Flooring &amp; Coating</option>
                    <option value="Renovation & Repaint">Renovation &amp; Repaint</option>
                    <option value="New Villa Construction">New Villa Construction</option>
                    <option value="Waterproofing Project">Waterproofing Project</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Select the Space <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.space}
                    onChange={(e) => setFormData(prev => ({ ...prev, space: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white text-neutral-800 cursor-pointer"
                  >
                    <option value="">--- Select Choice ---</option>
                    <option value="Full Home (Interior + Exterior)">Full Home (Interior + Exterior)</option>
                    <option value="Interior Walls Only">Interior Walls Only</option>
                    <option value="Exterior Facade Only">Exterior Facade Only</option>
                    <option value="Epoxy Floor / Commercial Garage">Epoxy Floor / Commercial Garage</option>
                    <option value="Terrace / Roof Leakage Proofing">Terrace / Roof Leakage Proofing</option>
                    <option value="Doors & Furniture Wood Polish">Doors &amp; Furniture Wood Polish</option>
                    <option value="Single Room / Luxury Feature Wall">Single Room / Luxury Feature Wall</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Total Area in SQFT & Estimated Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Total Area in SQFT <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter total area"
                    value={formData.totalArea}
                    onChange={(e) => setFormData(prev => ({ ...prev, totalArea: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white text-neutral-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Estimated Budget <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your estimated budget"
                    value={formData.estimatedBudget}
                    onChange={(e) => setFormData(prev => ({ ...prev, estimatedBudget: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white text-neutral-800"
                  />
                </div>
              </div>

              {/* Submit Button Row (Theme Green Cylindrical/Pill Shape Button with Send Icon) */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="px-10 py-3.5 bg-[#0f382c] hover:bg-[#07261c] border border-[#c5a059] active:scale-95 text-[#f3e5ab] font-bold text-xs uppercase tracking-wider rounded-full shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Submit</span>
                </button>
              </div>

            </form>
          )}

        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. BANK DETAILS & PAYMENT QR VERIFICATION SECTION             */}
      {/* ============================================================== */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2] border-t border-gray-200/80">
        <div className="max-w-[1240px] mx-auto">
          
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-[#c5a059]/40 shadow-xl flex flex-col md:flex-row items-center justify-start gap-8 lg:gap-14">
            
            {/* Left QR Code Container */}
            <div className="flex-shrink-0 flex flex-col items-center">
              <div className="w-[240px] h-[300px] border-2 border-[#c5a059]/50 rounded-2xl overflow-hidden shadow-md bg-white p-2.5 flex items-center justify-center">
                <img
                  src="/contact/payment-qr.jpg"
                  alt="Official Bank UPI Payment QR - Gupta Marble & Paints House"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.indexOf('contact') !== -1) {
                      target.src = 'https://paintshopmzn.com/wp-content/uploads/2025/10/Capture-1.jpg';
                    } else {
                      target.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=238&h=297&q=80&sig=2';
                    }
                  }}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <span className="text-[11px] font-bold tracking-wider uppercase text-neutral-500 mt-2 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified SBI Merchant QR</span>
              </span>
            </div>

            {/* Right Bank Account Typography Block */}
            <div className="flex-1 space-y-4 text-left">
              <div className="space-y-2 text-[#0b2e23] font-mono text-sm sm:text-base leading-relaxed bg-[#FAF7F2] p-5 sm:p-6 rounded-2xl border border-[#e5c57a]/60">
                <div className="font-bold text-base sm:text-lg text-[#0b2e23] font-sans">
                  NAME: GUPTA MARBLE AND PAINTS HOUSE
                </div>
                <div>
                  <span className="text-neutral-500 font-sans text-xs uppercase tracking-wider block">Bank:</span>
                  <span className="font-semibold text-neutral-900">STATE BANK OF INDIA</span>
                </div>
                <div>
                  <span className="text-neutral-500 font-sans text-xs uppercase tracking-wider block">Branch:</span>
                  <span className="font-semibold text-neutral-900">NEW MANDI MUZAFFARNAGAR</span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-1 border-t border-gray-200">
                  <div>
                    <span className="text-neutral-500 font-sans text-xs uppercase tracking-wider block">A/C No:</span>
                    <span className="font-bold text-base text-[#0b2e23] tracking-wider">32963583794</span>
                  </div>
                  <button
                    onClick={() => handleCopy('32963583794', 'account')}
                    className="px-3 py-1.5 bg-white hover:bg-neutral-100 border border-neutral-300 rounded-lg text-xs font-sans font-bold text-neutral-700 flex items-center gap-1 transition-all cursor-pointer shadow-2xs"
                    title="Copy Account Number"
                  >
                    {copiedField === 'account' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-neutral-500" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-4 pt-1 border-t border-gray-200">
                  <div>
                    <span className="text-neutral-500 font-sans text-xs uppercase tracking-wider block">IFSC Code:</span>
                    <span className="font-bold text-base text-[#0b2e23] tracking-wider">SBIN0002439</span>
                  </div>
                  <button
                    onClick={() => handleCopy('SBIN0002439', 'ifsc')}
                    className="px-3 py-1.5 bg-white hover:bg-neutral-100 border border-neutral-300 rounded-lg text-xs font-sans font-bold text-neutral-700 flex items-center gap-1 transition-all cursor-pointer shadow-2xs"
                    title="Copy IFSC Code"
                  >
                    {copiedField === 'ifsc' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-neutral-500" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <p className="text-xs text-neutral-500 leading-relaxed">
                Accepted: RTGS, NEFT, IMPS, and UPI direct transfers for retail purchases and contractor orders.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. HERITAGE & FOUNDERS SECTION ("About Gupta Marble & Paints") */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          
          {/* Left Photographic Portrait Composite */}
          <div className="w-full lg:w-[565px] flex-shrink-0">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#c5a059]/40 shadow-2xl bg-neutral-900 group">
              <img
                src="/contact/founders-heritage.jpg"
                alt="Founders of Gupta Marble & Paints House - Established 1966"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.indexOf('contact') !== -1) {
                    target.src = 'https://paintshopmzn.com/wp-content/uploads/2025/10/Capture.jpg';
                  } else {
                    target.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=565&h=393&q=80&sig=3';
                  }
                }}
                className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="flex-1 text-left space-y-5">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-luxury text-[#0b2e23] tracking-tight leading-tight">
              About Gupta Marble &amp; Paints House
            </h2>

            <p className="text-base text-neutral-700 leading-relaxed font-normal">
              Established in 1966 we are specialties in all kind of painting products with the purpose of innovation to create a sustainable painting solution.
            </p>

            <p className="text-base text-neutral-700 leading-relaxed font-normal">
              We have come a long way since its small beginnings in 1966. It was set up as a paint and marble chip firm by late Shri Om Prakesh Gupta ji who were willing to take paint business in Muzaffarnagar to consumer friendly industry. Over the course of 54 years, we have became a corporate force and muzaffarnagar leading paints shop. Driven by its strong consumer-focus and innovative spirit, the market leader in paints since 1967. We are also present in the Home Improvement and Decor segment.
            </p>

            <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold text-[#0b2e23]">
              <span className="px-4 py-2 rounded-full bg-[#FAF7F2] border border-[#e5c57a]/60">
                ✓ 58+ Years Market Leader
              </span>
              <span className="px-4 py-2 rounded-full bg-[#FAF7F2] border border-[#e5c57a]/60">
                ✓ Authorized Multibrand Dealer
              </span>
              <span className="px-4 py-2 rounded-full bg-[#FAF7F2] border border-[#e5c57a]/60">
                ✓ Muzaffarnagar Central Depot
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. VALUE PROPOSITION STRIP (WE ARE OPEN, ONLINE PAYMENT, FAST) */}
      {/* ============================================================== */}
      <section className="w-full bg-[#071e16] text-white py-10 border-y border-[#c5a059]/30">
        <div className="max-w-[1240px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: Operating Hours */}
          <div className="flex items-center gap-4">
            <div className="w-13 h-13 rounded-2xl bg-[#0b2e23] border border-[#c5a059]/40 flex items-center justify-center flex-shrink-0 text-[#d4af37]">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                We are open
              </h4>
              <p className="text-xs text-white/80 leading-relaxed whitespace-pre-line">
                Mon-Sat: 9AM to 7.30PM{'\n'}Sun: 9AM to 2PM
              </p>
            </div>
          </div>

          {/* Column 2: Online Payment */}
          <div className="flex items-center gap-4">
            <div className="w-13 h-13 rounded-2xl bg-[#0b2e23] border border-[#c5a059]/40 flex items-center justify-center flex-shrink-0 text-[#d4af37]">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                Online Payment.
              </h4>
              <p className="text-xs text-white/80 leading-relaxed">
                Secure payment option (UPI / Card / NEFT)
              </p>
            </div>
          </div>

          {/* Column 3: Express Delivery */}
          <div className="flex items-center gap-4">
            <div className="w-13 h-13 rounded-2xl bg-[#0b2e23] border border-[#c5a059]/40 flex items-center justify-center flex-shrink-0 text-[#d4af37]">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                Fast Delivery.
              </h4>
              <p className="text-xs text-white/80 leading-relaxed">
                Get fastest delivery across Muzaffarnagar
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. OFFICIAL ROYAL EMERALD & GOLD THEME FOOTER                 */}
      {/* ============================================================== */}
      <Footer
        onNavigateHome={onNavigateHome}
        onOpenSiteVisit={onOpenSiteVisit}
        onOpenColorStudio={onOpenColorStudio}
        onOpenServicesPage={onOpenServicesPage}
        onOpenApplySupplyPage={onOpenApplySupplyPage}
        onOpenCatalog={onOpenCatalog}
        onOpenDownloads={onOpenDownloads}
        onOpenContact={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      {/* ============================================================== */}
      {/* 8. FLOATING WHATSAPP & STORE ASSISTANT CHAT                   */}
      {/* ============================================================== */}
      <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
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
                onClick={onOpenSiteVisit}
                className="text-[11px] font-medium text-slate-800 bg-white/70 hover:bg-white border border-white/80 rounded-full px-3 py-1 text-left transition-colors cursor-pointer shadow-xs"
              >
                I have a question &rarr;
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp Floating Action Button */}
        <a
          href="https://wa.me/918192032511?text=Hello%20Gupta%20Paints,%20I%20am%20visiting%20your%20Contact%20Us%20page"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Chat on WhatsApp with Store Executive"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        </a>
      </div>

    </div>
  );
};
