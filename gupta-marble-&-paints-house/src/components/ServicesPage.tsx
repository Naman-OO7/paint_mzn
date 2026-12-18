import React, { useState, useRef } from 'react';
import { 
  Home, 
  ChevronRight, 
  ShieldCheck, 
  Paintbrush, 
  Building2, 
  Car, 
  Trees, 
  Droplets, 
  FlaskConical, 
  LayoutGrid, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Mail, 
  MessageCircle, 
  Send,
  X,
  FileCheck2,
  Clock,
  Award,
  Sparkles
} from 'lucide-react';
import { Footer } from './Footer';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onOpenColorStudio: () => void;
  onOpenEpoxyPage?: () => void;
  onOpenApplySupplyPage?: () => void;
  onOpenSiteVisit: () => void;
  onOpenCatalog: (category?: string, brand?: string) => void;
  onOpenDownloads?: () => void;
  onOpenContact: () => void;
}

interface ServiceCardData {
  id: string;
  title: string;
  icon: React.ReactNode;
  brandList: string;
  description: string;
  features: string[];
  categoryKey?: string;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateHome,
  onOpenColorStudio,
  onOpenEpoxyPage,
  onOpenApplySupplyPage,
  onOpenSiteVisit,
  onOpenCatalog,
  onOpenDownloads,
  onOpenContact,
}) => {
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState('Decorative Paints');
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
  const [showChatBubble, setShowChatBubble] = useState(true);
  const quoteFormRef = useRef<HTMLDivElement>(null);

  // Exact 9 Core Services from Ground-Truth Specification
  const coreServices: ServiceCardData[] = [
    {
      id: 'decorative-paints',
      title: 'Decorative Paints',
      icon: <Paintbrush className="w-6 h-6 text-[#c5a059]" />,
      brandList: 'Asian Paints • Nippon • Wembley • Jotun',
      description: 'Premium interior and exterior paints from Asian Paints, Nippon Paints, Wemlay, and Jotun Paints. Explore washable emulsions, textured coatings, and designer finishes that last.',
      features: ['Washable Emulsions', 'Velvet & Royal Sheen', 'All-Weather Exterior Guard', 'Anti-Fungal Protection'],
      categoryKey: 'interior',
    },
    {
      id: 'industrial-coatings',
      title: 'Industrial Coatings',
      icon: <Building2 className="w-6 h-6 text-[#1b5e4b]" />,
      brandList: 'Berger Paints • PPG • Asian Paints Industrial',
      description: 'Durable protective coatings from Berger Paints, PPG, and Asian Paints Industrial Division. Our epoxy and polyurethane systems ensure performance in tough environments.',
      features: ['High-Build Epoxy Systems', 'Heavy-Duty PU Finishes', 'Anti-Corrosion Primers', 'Factory Floor Coatings'],
      categoryKey: 'industrial',
    },
    {
      id: 'automotive-paints',
      title: 'Automotive Paints',
      icon: <Car className="w-6 h-6 text-[#066aab]" />,
      brandList: 'Esdee Paints • Axalta • Asian PPG',
      description: 'High-performance paints from Esdee Paints, Axalta, and Asian PPG — offering exceptional gloss, durability, and OEM-grade finishes for vehicles of all types.',
      features: ['OEM Shade Matching', 'High-Gloss Polyurethane', 'Scratch-Resistant Clear', 'Commercial Fleet Systems'],
      categoryKey: 'metal',
    },
    {
      id: 'wood-finishes',
      title: 'Wood Finishes',
      icon: <Trees className="w-6 h-6 text-[#8c6d32]" />,
      brandList: 'Taralac • Krista • Asian Paints WoodTech',
      description: 'PU, Melamine, and NC coatings from Taralac, Krista, and Asian Paints WoodTech — perfect for furniture, doors, and decorative woodwork.',
      features: ['Italian PU Formulations', 'Deep Natural Grain Sheen', 'UV-Resistant Topcoats', 'Interior & Exterior Stains'],
      categoryKey: 'wood',
    },
    {
      id: 'waterproofing-solutions',
      title: 'Waterproofing Solutions',
      icon: <Droplets className="w-6 h-6 text-[#0284c7]" />,
      brandList: 'Dr. Fixit • TruCare • Sika • Cico • Zydex',
      description: 'Reliable waterproofing from Dr. Fixit, TruCare, Sika, Cico, and Zydex. Our materials protect roofs, terraces, basements, and walls from moisture and leaks.',
      features: ['10-Year Roof Shield', 'Terrace Membrane Barrier', 'Sub-Structure Tanking', 'Damp-Proof Injection'],
      categoryKey: 'waterproofing',
    },
    {
      id: 'construction-chemicals',
      title: 'Construction Chemicals',
      icon: <FlaskConical className="w-6 h-6 text-[#d97706]" />,
      brandList: 'Sika • Cico • Asian Paints CC Division',
      description: 'Adhesives, sealants, and additives from Sika, Cico, and Asian Paints CC Division — engineered for strong bonding and structural protection in projects.',
      features: ['Tile Adhesives & Grouts', 'Concrete Micro-Admixtures', 'Joint Sealants', 'Bonding Agents'],
      categoryKey: 'cement',
    },
    {
      id: 'wallpapers-stencils',
      title: 'Wallpapers & Stencils',
      icon: <LayoutGrid className="w-6 h-6 text-[#9333ea]" />,
      brandList: 'Asian Paints Nilaya • Nippon Wallcoverings',
      description: 'Stylish wallpapers and wall stencils from Asian Paints and Nippon Paints to bring creative design and texture to your interiors.',
      features: ['Embossed Fabric Textures', 'Geometric & Damask Rolls', 'Custom Acoustic Paneling', 'Designer Wall Stencils'],
      categoryKey: 'wallpaper',
    },
    {
      id: 'special-coatings-textures',
      title: 'Special Coatings & Textures',
      icon: <Layers className="w-6 h-6 text-[#e11d48]" />,
      brandList: 'Asian Paints Royale Play • Nippon Spotless',
      description: 'Luxury textured finishes and specialty wall coatings from Asian Paints & Nippon Paints — adding depth and sophistication to any surface.',
      features: ['Italian Stucco & Romano', 'Metallic & Glitter Glazes', 'Touch-of-Suede Textures', 'Architectural Feature Walls'],
      categoryKey: 'texture',
    },
    {
      id: 'project-division',
      title: 'Project Division',
      icon: <ShieldCheck className="w-6 h-6 text-[#047857]" />,
      brandList: 'Asian Paints Project • Berger Project Divisions',
      description: 'We work with Asian Paints Project and Berger Project Divisions to deliver site inspections, color consultations, and application support for residential and industrial projects.',
      features: ['Turnkey Site Execution', 'Milestone Thickness Testing', 'Corporate Site Warranty', 'Certified Master Painters'],
      categoryKey: 'interior',
    },
  ];

  // Verified Brand Cloud
  const brandPillsRow1 = [
    'Asian Paints', 'Nippon Paints', 'Wemlay', 'Jotun', 'Berger Paints', 
    'PPG Asian Paints', 'Esdee Paints', 'Axalta', 'Sika', 'Cico'
  ];
  const brandPillsRow2 = [
    'Dr. Fixit', 'TruCare', 'Taralac', 'Krista', 'WoodTech', 'Zydex'
  ];

  const handleSelectServiceCard = (serviceTitle: string) => {
    setSelectedServiceForQuote(serviceTitle);
    setFormData(prev => ({ ...prev, projectType: serviceTitle }));
    if (quoteFormRef.current) {
      quoteFormRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setIsSubmitted(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#FBFBFA] font-nav text-neutral-900 selection:bg-[#0b2e23] selection:text-white">

      {/* ============================================================== */}
      {/* 1. HERO HEADER BANNER WITH PAINT VIDEO & LUXURY BREADCRUMB    */}
      {/* ============================================================== */}
      <section className="relative w-full h-[280px] sm:h-[320px] lg:h-[360px] pt-20 sm:pt-24 bg-black flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Dynamic Continuous Looping Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        >
          <source src="/videos/services.mp4" type="video/mp4" />
          <source src="/videos/color.mp4" type="video/mp4" />
          <source src="/paintvideo.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/75 backdrop-blur-[0.5px]" />

        <div className="relative z-10 px-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-luxury text-white tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
            Services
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
            <span className="text-[#e5c57a] font-bold tracking-widest">SERVICES</span>
            {onOpenColorStudio && (
              <>
                <span className="text-white/50">|</span>
                <button
                  onClick={onOpenColorStudio}
                  className="text-white/80 hover:text-amber-300 flex items-center gap-1 transition-colors cursor-pointer"
                  title="View Color Studio"
                >
                  <span>COLOR STUDIO</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
            {onOpenEpoxyPage && (
              <>
                <span className="text-white/50">|</span>
                <button
                  onClick={onOpenEpoxyPage}
                  className="text-white/80 hover:text-amber-300 flex items-center gap-1 transition-colors cursor-pointer"
                  title="View Epoxy Showcase"
                >
                  <span>EPOXY</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </nav>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. VALUE PROPOSITION & INTRODUCTION                           */}
      {/* ============================================================== */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-gray-100 bg-white">
        <div className="max-w-[1192px] mx-auto text-center">
          
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-luxury text-[#0b2e23] tracking-tight leading-tight mb-5">
            Bringing Colors &amp; Protection to Life
          </h2>

          <p className="text-base sm:text-[18px] text-neutral-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Since 1966, we’ve partnered with India’s and the world’s leading paint brands to deliver a full range of decorative, industrial, automotive, waterproofing, and wood finish solutions. We bring beauty, protection, and performance to every surface we touch.
          </p>

          {/* Heritage Key Pillars Chips */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-[#0b2e23]">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF7F2] border border-[#e5c57a]/50 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059]" />
              <span>100% Genuine Factory Batches</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF7F2] border border-[#e5c57a]/50 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-[#c5a059]" />
              <span>Authorized Application Engineers</span>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. OUR CORE SERVICES (EXACT 9 SERVICES GRID)                  */}
      {/* ============================================================== */}
      <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FBFBFA]">
        <div className="max-w-[1192px] mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2 text-xs font-bold tracking-[0.2em] uppercase text-[#7d6f3b]">
                <span className="w-6 h-[1.5px] bg-[#7d6f3b]" aria-hidden="true" />
                <span>Specialized Surface Divisions</span>
              </div>
              <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0b2e23] tracking-tight font-luxury leading-tight">
                Our Core Services
              </h3>
              <p className="text-sm text-neutral-600 mt-2.5 max-w-xl leading-relaxed">
                From luxury residential residences to heavy-duty industrial warehouses, our factory-certified divisions handle complete surface preparation, color dispensing, and guaranteed execution.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onOpenSiteVisit}
                className="px-6 py-3 rounded-full bg-[#0b2e23] hover:bg-[#14493a] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center gap-2"
              >
                <span>Book Free Site Visit</span>
                <ArrowRight className="w-4 h-4 text-[#c5a059]" />
              </button>
            </div>
          </div>

          {/* 3x3 Responsive Grid of Core Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {coreServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl border border-gray-200/90 p-7 sm:p-8 flex flex-col justify-between hover:border-[#c5a059] hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group relative"
              >
                <div>
                  {/* Top Header Card Info */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-[#0b2e23]/5 border border-[#c5a059]/30 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#7d6f3b] bg-[#FAF7F2] border border-[#c5a059]/30 px-2.5 py-1 rounded-full">
                      Guaranteed Spec
                    </span>
                  </div>

                  {/* Service Title */}
                  <h4 className="text-xl sm:text-[22px] font-bold text-[#0b2e23] font-luxury group-hover:text-[#7d6f3b] transition-colors mb-2">
                    {service.title}
                  </h4>

                  {/* Brand Alignment */}
                  <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#7d6f3b] mb-3">
                    {service.brandList}
                  </p>

                  {/* Service Verbatim Description */}
                  <p className="text-sm text-neutral-600 leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>

                  {/* Feature Checklist Tags */}
                  <div className="space-y-2 mb-8 pt-4 border-t border-gray-100">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-neutral-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0b2e23] flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="pt-2">
                  <button
                    onClick={() => handleSelectServiceCard(service.title)}
                    className="w-full py-2.5 px-4 rounded-full border border-[#0b2e23]/20 hover:border-[#0b2e23] bg-neutral-50 hover:bg-[#0b2e23] text-[#0b2e23] hover:text-white text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Request Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. BRANDS WE WORK WITH                                        */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-b border-gray-100 text-center">
        <div className="max-w-[1192px] mx-auto">
          
          <div className="inline-flex items-center gap-2 mb-2 text-xs font-bold tracking-[0.2em] uppercase text-[#7d6f3b]">
            <span className="w-6 h-[1.5px] bg-[#7d6f3b]" aria-hidden="true" />
            <span>Authorized Corporate Distributorship</span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-luxury text-[#0b2e23] tracking-tight mb-3">
            Brands We Work With
          </h3>

          <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Authorized direct depot and project execution partner for India's and the world’s most renowned paint manufacturers.
          </p>

          {/* Responsive Brand Pill Matrix */}
          <div className="space-y-3 max-w-4xl mx-auto">
            {/* Row 1 */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {brandPillsRow1.map((brand) => (
                <button
                  key={brand}
                  onClick={() => onOpenCatalog(undefined, brand)}
                  className="px-4 sm:px-5 py-2 sm:py-2.5 bg-neutral-50 hover:bg-[#0b2e23] border border-gray-200 hover:border-[#0b2e23] text-neutral-800 hover:text-white text-xs sm:text-sm font-semibold rounded-full shadow-2xs hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                  title={`View ${brand} in catalog`}
                >
                  {brand}
                </button>
              ))}
            </div>

            {/* Row 2 */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {brandPillsRow2.map((brand) => (
                <button
                  key={brand}
                  onClick={() => onOpenCatalog(undefined, brand)}
                  className="px-4 sm:px-5 py-2 sm:py-2.5 bg-neutral-50 hover:bg-[#0b2e23] border border-gray-200 hover:border-[#0b2e23] text-neutral-800 hover:text-white text-xs sm:text-sm font-semibold rounded-full shadow-2xs hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                  title={`View ${brand} in catalog`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. CONSULTATION & QUOTE REQUEST FORM (IMAGE 1 THEME)          */}
      {/* ============================================================== */}
      <section ref={quoteFormRef} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FBFBFA]">
        <div className="max-w-[1192px] mx-auto">
          
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0b2e23]/5 border border-[#0b2e23]/10 text-xs font-bold text-[#0b2e23] uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Instant Digital Quotation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-luxury text-[#0b2e23] tracking-tight">
              For Free Enquiry
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 max-w-xl mx-auto mt-3 leading-relaxed">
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
                  Thank you, <strong>{formData.name}</strong>. Our project supervisor will call you on <strong>{formData.phone}</strong> to confirm your site visit slot in Muzaffarnagar.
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
                    className="px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer flex items-center gap-1.5 shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Confirm on WhatsApp</span>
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
                      <option value="Decorative Paints">Decorative Paints</option>
                      <option value="Waterproofing Project">Waterproofing Project</option>
                      <option value="Wood Finishing & Polish">Wood Finishing &amp; Polish</option>
                      <option value="Construction Chemicals">Construction Chemicals</option>
                      <option value="Epoxy Flooring & Coating">Epoxy Flooring &amp; Coating</option>
                      <option value="Renovation & Repaint">Renovation &amp; Repaint</option>
                      <option value="New Villa Construction">New Villa Construction</option>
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
                      <option value="Terrace / Roof Leakage Proofing">Terrace / Roof Leakage Proofing</option>
                      <option value="Doors & Furniture Wood Polish">Doors &amp; Furniture Wood Polish</option>
                      <option value="Single Room / Luxury Feature Wall">Single Room / Luxury Feature Wall</option>
                      <option value="Industrial / Factory Floor">Industrial / Factory Floor</option>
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

        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. OFFICIAL ROYAL EMERALD & GOLD THEME FOOTER                 */}
      {/* ============================================================== */}
      <Footer
        onNavigateHome={onNavigateHome}
        onOpenSiteVisit={onOpenSiteVisit}
        onOpenColorStudio={onOpenColorStudio}
        onOpenServicesPage={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onOpenApplySupplyPage={onOpenApplySupplyPage}
        onOpenCatalog={onOpenCatalog}
        onOpenDownloads={onOpenDownloads}
        onOpenContact={onOpenContact}
      />

      {/* ============================================================== */}
      {/* 7. FLOATING WHATSAPP & STORE ASSISTANT CHAT                   */}
      {/* ============================================================== */}
      <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {showChatBubble && (
          <div className="glass-panel-card rounded-3xl p-4 shadow-2xl flex flex-col gap-2.5 max-w-[230px] animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>👋 Need service guidance?</span>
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
                Book free inspection &rarr;
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp Floating Action Button */}
        <a
          href="https://wa.me/919837055555?text=Hello%20Gupta%20Paints,%20I%20am%20inquiring%20about%20your%20Painting%20and%20Waterproofing%20Services"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Chat on WhatsApp with Service Specialist"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        </a>
      </div>

    </div>
  );
};
