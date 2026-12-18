import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Ruler, 
  Award,
  Send,
  MessageCircle,
  Sparkles
} from 'lucide-react';

interface PaintingServiceFormProps {
  onSuccess?: () => void;
}

export const PaintingServiceForm: React.FC<PaintingServiceFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    projectType: 'Residential Painting',
    space: 'Full Home (Interior + Exterior)',
    totalArea: '',
    estimatedBudget: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccess) onSuccess();
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      projectType: 'Residential Painting',
      space: 'Full Home (Interior + Exterior)',
      totalArea: '',
      estimatedBudget: '',
    });
  };

  return (
    <section id="services" className="py-16 bg-white border-b border-gray-100 font-nav scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading & Description in Royal Green */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-2 text-xs font-bold tracking-widest text-[#c5a059] uppercase">
              <span className="w-5 h-[1.5px] bg-[#c5a059]" aria-hidden="true" />
              <span>BEAUTIFUL HOMES · MUZAFFARNAGAR SERVICE</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0b2e23] tracking-tight leading-tight mb-4 font-luxury">
              Painting Service
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Complete turnkey painting supervision by Asian Paints &amp; Berger certified site supervisors. We manage digital laser measurement, wall moisture testing, furniture masking, and final quality inspection.
            </p>

            {/* Guarantees List with Emerald & Gold Icons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-700">
                <div className="w-7 h-7 rounded-full bg-[#0b2e23] text-[#d4af37] flex items-center justify-center flex-shrink-0">
                  <Ruler className="w-4 h-4" />
                </div>
                <span>Accurate laser measurement &amp; zero-guesswork estimate</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-700">
                <div className="w-7 h-7 rounded-full bg-[#0b2e23] text-[#d4af37] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>100% Genuine batch paints directly from company depot</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-700">
                <div className="w-7 h-7 rounded-full bg-[#0b2e23] text-[#d4af37] flex items-center justify-center flex-shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <span>Dedicated site supervisor &amp; warranty certificate</span>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated Luxury Form Card (Matching Image 1 Reference) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#c5a059]/30 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
              {/* Top Gold Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0b2e23] via-[#c5a059] to-[#0b2e23]" />

              {isSubmitted ? (
                <div className="text-center py-10 space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0b2e23] font-luxury">
                    Site Visit Request Registered!
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-gray-900">{formData.name}</strong>. Our senior technical supervisor in Muzaffarnagar will call you at <strong className="text-gray-900">{formData.phone}</strong> within 2 hours to confirm your convenient appointment time.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-full border border-neutral-300 hover:border-neutral-800 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                    >
                      Book Another Site Visit
                    </button>
                    <a
                      href={`https://wa.me/918192032511?text=Hello%20Gupta%20Paints,%20I%20just%20booked%20a%20site%20visit%20for%20${encodeURIComponent(formData.space || formData.projectType || 'Painting')}`}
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
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMsg && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                      {errorMsg}
                    </div>
                  )}

                  {/* Row 1: Name & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                        <option value="Residential Painting">Residential Painting</option>
                        <option value="Commercial Painting">Commercial Painting</option>
                        <option value="Industrial / Factory Coating">Industrial / Factory Coating</option>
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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

                  {/* Submit Button Row (Theme Green Pill Shape Button with Send Icon) */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-10 py-3.5 bg-[#0f382c] hover:bg-[#07261c] border border-[#c5a059] active:scale-95 text-[#f3e5ab] font-bold text-xs uppercase tracking-wider rounded-full shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>{isSubmitting ? 'Submitting...' : 'Submit'}</span>
                    </button>
                  </div>

                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
