import React, { useState } from 'react';
import { Sparkles, Calendar, Clock, ArrowRight, X } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';

export const BlogSection: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<typeof BLOG_POSTS[0] | null>(null);

  return (
    <section id="blog" className="py-16 bg-white border-b border-gray-100 font-nav scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-bold tracking-widest uppercase text-[#c5a059]">
              <span className="w-5 h-[1.5px] bg-[#c5a059]" aria-hidden="true" />
              <span>COATINGS SCIENCE &amp; ARCHITECTURAL GUIDES</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0b2e23] tracking-tight font-luxury">
              Painting &amp; Decor Insights
            </h2>
            <p className="text-sm text-gray-600 mt-1 max-w-xl">
              Practical guides from our senior coatings consultants on moisture prevention, sheen selection, and wood care.
            </p>
          </div>
        </div>

        {/* 3 Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => setActiveArticle(post)}
              className="group bg-white rounded-2xl border border-[#ece4d6] hover:border-[#c5a059] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#071e16] text-[#e5c57a] border border-[#c5a059]/40 text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider shadow-md">
                    {post.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 text-[11px] text-gray-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#c5a059]" />
                      <span>{post.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#c5a059]" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0b2e23] group-hover:text-[#1b5e4b] transition-colors leading-snug mb-2 font-luxury">
                    {post.title}
                  </h3>

                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <span className="text-xs font-bold text-[#0f382c] group-hover:underline flex items-center gap-1.5">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#c5a059]" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Detail Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-nav animate-in fade-in duration-150">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="h-56 relative w-full overflow-hidden">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute right-4 top-4 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6 text-white">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-black/40 px-2 py-0.5 rounded-full">
                    {activeArticle.category}
                  </span>
                  <h3 className="text-xl font-bold mt-1 font-heading">{activeArticle.title}</h3>
                </div>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <p>{activeArticle.excerpt}</p>
              <p>
                When applying modern architectural paints in climates like Western Uttar Pradesh with significant seasonal temperature variations, moisture content on masonry plaster must be under 12%. Using a quality acrylic putty like Birla White WallCare prevents efflorescence salt blooms from pushing through the paint film.
              </p>
              <p>
                For exterior elevations facing direct sunlight, opting for silicon-enhanced emulsions like Asian Paints Apex Shyne or Berger WeatherCoat guarantees resistance to peeling, fungal streaks, and UV degradation.
              </p>

              <div className="p-4 bg-[#faf7f2] rounded-2xl border border-[#c5a059]/40 mt-4">
                <div className="font-bold text-xs text-[#0b2e23] mb-1 font-luxury">Expert Consultation Available</div>
                <div className="text-xs text-gray-700">
                  Visit Gupta Marble &amp; Paints House at Civil Lines &amp; Roorkee Rd, Muzaffarnagar for a customized system recommendation and company warranty registration.
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 bg-[#0f382c] hover:bg-[#07261c] text-[#f3e5ab] text-xs font-bold rounded-full transition-colors cursor-pointer"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
