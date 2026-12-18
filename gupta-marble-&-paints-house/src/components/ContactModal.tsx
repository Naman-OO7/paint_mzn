import React, { useState } from 'react';
import { X, MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageCircle, ExternalLink } from 'lucide-react';
import { STORE_INFO } from '../data/mockData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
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

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    setIsSubmitted(true);
  };

  const handleReset = () => {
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
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs font-nav animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#c5a059]/30 overflow-hidden max-h-[92vh] flex flex-col my-auto">
        
        {/* Top Gold Gradient Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0b2e23] via-[#c5a059] to-[#0b2e23] z-10" />

        {/* Modal Header */}
        <div className="relative pt-7 pb-4 px-6 sm:px-10 border-b border-gray-100 flex items-start justify-between bg-white">
          <div>
            <div className="flex items-center gap-2 mb-1.5 text-[11px] font-bold text-[#7d6f3b] uppercase tracking-widest">
              <span className="w-4 h-[1.5px] bg-[#c5a059]" aria-hidden="true" />
              <span>Direct Connection With Store Owner</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-luxury text-[#0b2e23] tracking-tight">
              For Free Enquiry
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-xl leading-relaxed">
              Schedule your complimentary on-site measurement or consult on wholesale pricing with our Muzaffarnagar depot specialists.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-[#0b2e23] hover:text-[#f3e5ab] text-neutral-600 flex items-center justify-center transition-all cursor-pointer flex-shrink-0 ml-4 shadow-xs"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8">
          
          {/* Quick Depot Information Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-neutral-50/80 p-4 rounded-2xl border border-gray-200/70 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0b2e23] text-[#d4af37] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="truncate">
                <span className="font-bold text-[#0b2e23] block">New Mandi, MZN</span>
                <span className="text-neutral-500 text-[11px]">Authorized Depot</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0b2e23] text-[#d4af37] flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-[#0b2e23] block">+91 98370 12345</span>
                <span className="text-neutral-500 text-[11px]">Direct Store Hotline</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0b2e23] text-[#d4af37] flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-[#0b2e23] block">9:00 AM – 7:30 PM</span>
                <span className="text-neutral-500 text-[11px]">Mon – Sat Open</span>
              </div>
            </div>
          </div>

          {/* Form (Image 1 Theme & Palette) */}
          {isSubmitted ? (
            <div className="py-10 text-center space-y-4 animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-luxury text-[#0b2e23]">
                Enquiry Received Successfully!
              </h3>
              <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{formData.name}</strong>. Our project supervisor will call you on <strong>{formData.phone}</strong> to confirm your site visit or quotation slot in Muzaffarnagar.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full border border-neutral-300 hover:border-neutral-800 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
                <a
                  href={`https://wa.me/918192032511?text=Hello%20Gupta%20Paints,%20I%20just%20submitted%20a%20Free%20Enquiry%20for%20${encodeURIComponent(formData.space || formData.projectType || 'Painting/Wholesale')}`}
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
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Name & Phone Number */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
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
                    <option value="Wholesale Dealer Supply">Wholesale Dealer Supply</option>
                    <option value="Contractor Bulk Supply">Contractor Bulk Supply</option>
                    <option value="Epoxy Flooring & Coating">Epoxy Flooring &amp; Coating</option>
                    <option value="Renovation & Repaint">Renovation &amp; Repaint</option>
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
                    <option value="Bulk Warehouse / Depot Dispatch">Bulk Warehouse / Depot Dispatch</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Total Area in SQFT & Estimated Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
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
    </div>
  );
};
