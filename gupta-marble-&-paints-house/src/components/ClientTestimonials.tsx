import React, { useState } from 'react';
import { Star, MessageSquare, Check, X, User, Sparkles } from 'lucide-react';
import { VIDEO_TESTIMONIALS, CLIENT_TESTIMONIALS } from '../data/mockData';
import { Testimonial } from '../types';

export const ClientTestimonials: React.FC = () => {
  const [activeReviews, setActiveReviews] = useState<Testimonial[]>(CLIENT_TESTIMONIALS);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewService, setReviewService] = useState('Asian Paints Royale Glitz');
  const [submittedReviewToast, setSubmittedReviewToast] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;

    const newRev: Testimonial = {
      id: `rev-${Date.now()}`,
      author: reviewName,
      location: 'Muzaffarnagar',
      rating: reviewRating,
      quote: reviewText,
      date: 'Just now',
      serviceUsed: reviewService,
    };

    setActiveReviews([newRev, ...activeReviews]);
    setSubmittedReviewToast(true);
    setTimeout(() => {
      setSubmittedReviewToast(false);
      setIsReviewModalOpen(false);
      setReviewName('');
      setReviewText('');
    }, 1500);
  };

  return (
    <section className="py-16 bg-[#faf7f2] border-b border-gray-100 font-nav">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Heading matching image.png */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 mb-2 text-xs font-bold tracking-widest uppercase text-[#c5a059]">
            <span className="w-5 h-[1.5px] bg-[#c5a059]" aria-hidden="true" />
            <span>VERIFIED CLIENT REVIEWS · MUZAFFARNAGAR</span>
            <span className="w-5 h-[1.5px] bg-[#c5a059]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-[42px] font-bold text-[#0b2e23] tracking-tight font-luxury">
            What Our Clients Say
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Trusted by over 12,000+ homeowners, commercial builders, and architects across Muzaffarnagar since 1966.
          </p>
        </div>

        {/* 1. Video Testimonial Row with Gold Borders (Exact match to image) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {VIDEO_TESTIMONIALS.map((vid) => (
            <div
              key={vid.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-[#8f753c]/80 flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="relative aspect-[4/5] bg-neutral-900 w-full overflow-hidden">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                >
                  <source src={vid.videoSrc} type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>
                {/* Subtle dark gradient behind controls */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
              </div>

              <div className="p-4 sm:p-5 bg-white flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-600 mb-1.5 font-nav">
                    <span className="font-bold text-[#0b2e23] text-xs sm:text-[13px]">{vid.clientName}</span>
                    <span className="font-mono text-[11px] text-[#8f753c] font-semibold">{vid.duration}</span>
                  </div>
                  <h4 className="text-sm sm:text-[15px] font-bold text-gray-900 leading-snug font-nav">
                    {vid.title}
                  </h4>
                </div>
                <div className="text-[11px] sm:text-xs text-neutral-500 mt-2.5 pt-2 border-t border-gray-100 font-nav truncate">
                  {vid.project}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Customer Review Cards with Star Ratings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-10">
          {activeReviews.slice(0, 3).map((rev) => (
            <div key={rev.id} className="flex flex-col items-center text-center p-4">
              <div className="w-16 h-16 rounded-full bg-[#0b2e23] border-2 border-[#c5a059] shadow-md flex items-center justify-center text-[#d4af37] mb-3 overflow-hidden">
                {rev.avatar ? (
                  <img src={rev.avatar} alt={rev.author} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-8 h-8" />
                )}
              </div>

              {/* 5 Gold Stars */}
              <div className="flex items-center gap-1 text-[#d4af37] mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < rev.rating ? 'fill-[#d4af37] text-[#d4af37]' : 'text-gray-300'}`}
                  />
                ))}
              </div>

              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-3 italic max-w-xs">
                "{rev.quote}"
              </p>

              <div className="font-bold text-sm text-[#0b2e23] font-luxury">{rev.author}</div>
              <div className="text-[11px] text-[#c5a059] font-medium">{rev.serviceUsed}</div>
            </div>
          ))}
        </div>

        {/* Review Us Button in Royal Green & Gold */}
        <div className="text-center">
          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="bg-[#0f382c] hover:bg-[#0b2e23] border border-[#c5a059] active:scale-95 text-[#f3e5ab] font-bold px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all text-xs tracking-wider uppercase inline-flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#d4af37]" />
            <span>Review Us</span>
          </button>
        </div>
      </div>

      {/* Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs font-nav">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border-2 border-[#c5a059]/60">
            <button
              onClick={() => setIsReviewModalOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-bold text-[#0b2e23] mb-1 font-luxury">
              Write a Store Review
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              Share your painting &amp; customer service experience at Gupta Marble &amp; Paints House.
            </p>

            {submittedReviewToast ? (
              <div className="py-8 text-center text-emerald-600 font-bold flex flex-col items-center gap-2">
                <Check className="w-10 h-10 rounded-full bg-emerald-100 p-2" />
                <span>Thank you! Your verified review has been published.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f382c]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Star Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewRating(star)}
                        className="p-1 focus:outline-none cursor-pointer"
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            star <= reviewRating ? 'fill-[#d4af37] text-[#d4af37]' : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-gray-700 ml-2">{reviewRating} out of 5</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Products / Service Purchased</label>
                  <input
                    type="text"
                    value={reviewService}
                    onChange={(e) => setReviewService(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f382c]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Your Review *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us about product quality, pricing, delivery or contractor supervision..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0f382c]"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsReviewModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-black cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#0f382c] border border-[#c5a059] text-[#f3e5ab] text-xs font-bold rounded-full shadow-md hover:bg-[#0b2e23] cursor-pointer"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
