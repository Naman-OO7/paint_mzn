import React, { useState, useRef } from 'react';
import { 
  Home, 
  ChevronRight, 
  Sparkles, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MessageCircle, 
  Send, 
  X, 
  FileCheck2, 
  ShieldCheck, 
  Award,
  ArrowRight,
  ClipboardList,
  Paintbrush,
  CalendarCheck,
  Building,
  Ruler,
  Layers,
  Check
} from 'lucide-react';
import { Footer } from './Footer';

interface ApplySupplyPortalPageProps {
  onNavigateHome: () => void;
  onOpenColorStudio: () => void;
  onOpenEpoxyPage?: () => void;
  onOpenServicesPage?: () => void;
  onOpenSiteVisit: () => void;
  onOpenCatalog: (category?: string, brand?: string) => void;
  onOpenDownloads?: () => void;
  onOpenContact: () => void;
}

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface ShowcaseService {
  id: string;
  title: string;
  imageLocal: string;
  imageCdn: string;
  imageFallback: string;
  description: string;
  projectTypeValue: string;
  spaceValue: string;
}

export const ApplySupplyPortalPage: React.FC<ApplySupplyPortalPageProps> = ({
  onNavigateHome,
  onOpenColorStudio,
  onOpenEpoxyPage,
  onOpenServicesPage,
  onOpenSiteVisit,
  onOpenCatalog,
  onOpenDownloads,
  onOpenContact,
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
  const [showChatBubble, setShowChatBubble] = useState(true);
  const enquiryFormRef = useRef<HTMLDivElement>(null);

  // Exact 6 Steps from Ground-Truth Specification
  const steps: StepItem[] = [
    {
      number: '01',
      title: 'Sign up for the service',
      description: 'Sign up & our executive setup a home visit time.',
      icon: <CalendarCheck className="w-6 h-6 text-[#0b2e23]" />,
    },
    {
      number: '02',
      title: 'Product & Site consultation',
      description: 'The associate will evaluate the home and provide a digital quote.',
      icon: <ClipboardList className="w-6 h-6 text-[#0b2e23]" />,
    },
    {
      number: '03',
      title: 'Shade selection',
      description: 'On approval of the digital quote, select your preferred shade.',
      icon: <Sparkles className="w-6 h-6 text-[#0b2e23]" />,
    },
    {
      number: '04',
      title: 'Pre-painting work',
      description: 'Before painting we will cover to your home to protect your furniture.',
      icon: <ShieldCheck className="w-6 h-6 text-[#0b2e23]" />,
    },
    {
      number: '05',
      title: 'Site Execution',
      description: 'Our trained painter will use machine painting tools to provide your walls the best finish.',
      icon: <Paintbrush className="w-6 h-6 text-[#0b2e23]" />,
    },
    {
      number: '06',
      title: 'Site handover',
      description: 'After finishing your work and your satisfaction, we will handover all the things to you.',
      icon: <CheckCircle2 className="w-6 h-6 text-[#0b2e23]" />,
    },
  ];

  // Exact 6 Showcase Cards from Ground-Truth Specification
  const showcaseServices: ShowcaseService[] = [
    {
      id: 'wall-textures',
      title: 'Wall Textures & Design',
      imageLocal: '/apply_portal/wall-textures.jpg',
      imageCdn: 'https://paintshopmzn.com/wp-content/uploads/elementor/thumbs/wall-texture-design-re74deft7kjug6o5if47tq7g3p0pvu131tfr6b0ibc.jpeg',
      imageFallback: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
      description: 'Choose our exquisite painting solution for revamping your wall. Our long lasting design will keep impressing your guests for years.',
      projectTypeValue: 'Residential',
      spaceValue: 'Single Room / Luxury Feature Wall',
    },
    {
      id: 'wood-coatings',
      title: 'Wood Coatings',
      imageLocal: '/apply_portal/wood-coatings.jpg',
      imageCdn: 'https://paintshopmzn.com/wp-content/uploads/elementor/thumbs/HandschuhSlider-re74fwobfnzder12vi4eh3fp4onyerzbe82d8vapq0.jpg',
      imageFallback: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
      description: 'Achieve perfectly textured wooden furniture through our professional wood coating service.',
      projectTypeValue: 'Residential',
      spaceValue: 'Doors & Furniture Wood Polish',
    },
    {
      id: 'metal-coatings',
      title: 'Metal Coatings',
      imageLocal: '/apply_portal/metal-coatings.jpg',
      imageCdn: 'https://paintshopmzn.com/wp-content/uploads/elementor/thumbs/cianflone-scientific-metal-coating-powder-coating-re74hqh0q2hfzgdi7akabmtypnnndl8iz9qcu8l5mg.jpg',
      imageFallback: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
      description: 'Shield your metal fixtures from corrosion, weather damage and rust through our quality metal coating service.',
      projectTypeValue: 'Industrial / Factory',
      spaceValue: 'Full Home (Interior + Exterior)',
    },
    {
      id: 'interior-painting',
      title: 'Interior Painting',
      imageLocal: '/apply_portal/interior-painting.jpg',
      imageCdn: 'https://paintshopmzn.com/wp-content/uploads/elementor/thumbs/simple-wall-painting-ideas-re74kg88gu79iwficgthiy5whq9tm40m0pkur0k7nc.jpg',
      imageFallback: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
      description: 'Renovate your space with our expert interior painting service. Quality and style guaranteed.',
      projectTypeValue: 'Residential',
      spaceValue: 'Interior Walls Only',
    },
    {
      id: 'exterior-painting',
      title: 'Exterior Painting',
      imageLocal: '/apply_portal/exterior-painting.jpg',
      imageCdn: 'https://paintshopmzn.com/wp-content/uploads/elementor/thumbs/affordable-exterior-painting-updates-2023-hero-re74m77f6qlh4rw14q1ho09sajnextymldadwjyu2g.jpg',
      imageFallback: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
      description: 'Safeguard your exterior structure from climate and damage with our custom curated service.',
      projectTypeValue: 'Residential',
      spaceValue: 'Exterior Facade Only',
    },
    {
      id: 'waterproofing',
      title: 'Waterproofing',
      imageLocal: '/apply_portal/waterproofing.jpg',
      imageCdn: 'https://paintshopmzn.com/wp-content/uploads/elementor/thumbs/Untitled-design-7-1024x583-1-re74o9go6nf4lyw63450mzj77zhetx5f7ktqtewqew.jpg',
      imageFallback: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      description: 'Our experienced professionals will prevent wall leakage by using the best quality material.',
      projectTypeValue: 'Waterproofing Project',
      spaceValue: 'Terrace / Roof Leakage Proofing',
    },
  ];

  const handlePreFillEnquiry = (projectType: string, space: string) => {
    setFormData(prev => ({
      ...prev,
      projectType,
      space,
    }));
    if (enquiryFormRef.current) {
      enquiryFormRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#FBFBFA] font-nav text-neutral-900 selection:bg-[#0b2e23] selection:text-white">

      {/* ============================================================== */}
      {/* 1. HERO HEADER BANNER WITH PAINT VIDEO & BREADCRUMB           */}
      {/* ============================================================== */}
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
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        >
          <source src="/videos/how_it_works.mp4" type="video/mp4" />
          <source src="/videos/color.mp4" type="video/mp4" />
          <source src="/paintvideo.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/75 backdrop-blur-[0.5px]" />

        <div className="relative z-10 px-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-luxury text-white tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
            Apply &amp; Supply Portal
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
            <span className="text-[#e5c57a] font-bold tracking-widest">APPLY &amp; SUPPLY PORTAL</span>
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
      {/* 2. "HOW IT WORK" - 6 STEP WORKFLOW PROCESS                    */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-[1192px] mx-auto text-center">
          
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-luxury text-[#0b2e23] tracking-tight leading-tight mb-4">
            How It Work
          </h2>

          <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto mb-14 leading-relaxed font-normal">
            A seamless, transparent journey from your first inquiry to flawless machine-applied wall finishes.
          </p>

          {/* 6 Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-center">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-[#FBFBFA] rounded-3xl border border-gray-200/90 p-8 flex flex-col items-center justify-between hover:border-[#c5a059] hover:bg-white hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group relative"
              >
                <div className="flex flex-col items-center">
                  {/* Step Number */}
                  <span className="text-4xl sm:text-5xl font-black font-luxury text-[#0b2e23] group-hover:text-[#c5a059] transition-colors mb-4 block leading-none">
                    {step.number}
                  </span>

                  {/* Step Title */}
                  <h3 className="text-lg sm:text-[19px] font-bold text-[#0b2e23] font-luxury mb-3 group-hover:text-[#7d6f3b] transition-colors">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-xs sm:text-[13.5px] text-neutral-600 leading-relaxed max-w-[280px]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200/60 w-full flex items-center justify-center text-xs font-semibold text-[#7d6f3b] opacity-80 group-hover:opacity-100">
                  <span>Step {step.number} of 06</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. FOR FREE ENQUIRY FORM                                      */}
      {/* ============================================================== */}
      <section ref={enquiryFormRef} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FBFBFA]">
        <div className="max-w-[1192px] mx-auto">
          
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#7d6f3b] text-xs font-bold tracking-widest uppercase mb-3">
              <FileCheck2 className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Instant Digital Quotation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-luxury text-[#0b2e23] tracking-tight">
              For Free Enquiry
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 max-w-xl mx-auto mt-3 leading-relaxed">
              Schedule your complimentary on-site measurement and consult with our Muzaffarnagar depot specialists.
            </p>
          </div>

          {/* Elevated Luxury Form Card (Matching Screenshot) */}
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
                    href={`https://wa.me/919837055555?text=Hello%20Gupta%20Paints,%20I%20just%20submitted%20a%20Free%20Enquiry%20for%20${encodeURIComponent(formData.space || 'Painting')}`}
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
                      className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white"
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
                      className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white"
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
                      className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white"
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
                      className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white"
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
                      <option value="Renovation &amp; Repaint">Renovation &amp; Repaint</option>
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
                      <option value="Terrace / Roof Leakage Proofing">Terrace / Roof Leakage Proofing</option>
                      <option value="Doors &amp; Furniture Wood Polish">Doors &amp; Furniture Wood Polish</option>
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
                      className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white"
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
                      className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-[#0b2e23] focus:ring-2 focus:ring-[#0b2e23]/10 text-sm outline-none transition-all bg-neutral-50/50 hover:bg-white"
                    />
                  </div>
                </div>

                {/* Submit Button Row (Theme Green Cylindrical/Pill Shape Button) */}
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
      {/* 4. SERVICES & OFFERINGS SHOWCASE (6 VISUAL CARDS)             */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-[1192px] mx-auto">
          
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-2 text-xs font-bold tracking-[0.2em] uppercase text-[#7d6f3b]">
              <span className="w-6 h-[1.5px] bg-[#7d6f3b]" aria-hidden="true" />
              <span>Comprehensive Surface Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-luxury text-[#0b2e23] tracking-tight">
              Specialized Surface Execution
            </h2>
          </div>

          {/* 3-Column Responsive Grid with High-Resolution Photography */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {showcaseServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200/90 shadow-sm hover:border-[#c5a059] hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Visual Card Image with Universal Fallback Handler */}
                  <div className="relative h-[220px] w-full overflow-hidden bg-neutral-100">
                    <img
                      src={service.imageLocal}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        // Cascade fallback if local fails: try CDN then Unsplash
                        const target = e.currentTarget;
                        if (target.src.indexOf('apply_portal') !== -1) {
                          target.src = service.imageCdn;
                        } else {
                          target.src = service.imageFallback;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Content Block */}
                  <div className="p-6 sm:p-7 text-center">
                    <h3 className="text-xl font-bold font-luxury text-[#0b2e23] group-hover:text-[#7d6f3b] transition-colors mb-3">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-neutral-600 leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Card Action Trigger */}
                <div className="px-6 pb-6 pt-0 text-center">
                  <button
                    onClick={() => handlePreFillEnquiry(service.projectTypeValue, service.spaceValue)}
                    className="w-full py-2.5 px-4 rounded-full border border-[#0b2e23]/20 hover:border-[#0b2e23] bg-neutral-50 hover:bg-[#0b2e23] text-[#0b2e23] hover:text-white text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Enquire For This</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. OFFICIAL ROYAL EMERALD & GOLD THEME FOOTER                 */}
      {/* ============================================================== */}
      <Footer
        onNavigateHome={onNavigateHome}
        onOpenSiteVisit={onOpenSiteVisit}
        onOpenColorStudio={onOpenColorStudio}
        onOpenServicesPage={onOpenServicesPage}
        onOpenApplySupplyPage={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onOpenCatalog={onOpenCatalog}
        onOpenDownloads={onOpenDownloads}
        onOpenContact={onOpenContact}
      />

      {/* ============================================================== */}
      {/* 6. FLOATING WHATSAPP & STORE ASSISTANT CHAT                   */}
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
          href="https://wa.me/919837055555?text=Hello%20Gupta%20Paints,%20I%20am%20inquiring%20about%20the%20Apply%20and%20Supply%20Portal%20Service"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Chat on WhatsApp with Supply Executive"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        </a>
      </div>

    </div>
  );
};
