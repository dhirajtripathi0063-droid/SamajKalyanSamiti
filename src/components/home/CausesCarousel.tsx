'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { initialCauses } from '@/lib/mockStore';

interface CausesCarouselProps {
  onOpenDonateModal: (causeId?: string, amount?: number) => void;
}

const CATEGORIES = [
  { id: 'ALL', label: 'All Causes' },
  { id: 'cow_protection', label: 'गौ सेवा (Cow Seva)' },
  { id: 'education', label: 'शिक्षा (Education)' },
  { id: 'healthcare', label: 'चिकित्सा (Healthcare)' },
  { id: 'women_empowerment', label: 'स्वावलम्बन (Women)' },
  { id: 'rural_welfare', label: 'अन्नपूर्णा (Food Relief)' },
];

const CATEGORY_TAGS: Record<string, { label: string; bg: string; text: string }> = {
  cow_protection: { label: 'गौ सेवा (Cow Seva)', bg: 'bg-amber-100', text: 'text-amber-800' },
  education: { label: 'शिक्षा (Education)', bg: 'bg-orange-100', text: 'text-orange-800' },
  healthcare: { label: 'चिकित्सा (Healthcare)', bg: 'bg-emerald-100', text: 'text-emerald-800' },
  women_empowerment: { label: 'स्वावलम्बन (Women)', bg: 'bg-purple-100', text: 'text-purple-800' },
  rural_welfare: { label: 'अन्नपूर्णा (Food Relief)', bg: 'bg-rose-100', text: 'text-rose-800' },
};

export default function CausesCarousel({ onOpenDonateModal }: CausesCarouselProps) {
  const [causes, setCauses] = useState(initialCauses);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch('/api/causes?active=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setCauses(data.data);
        }
      })
      .catch(() => {});
  }, []);

  const filteredCauses =
    activeCategory === 'ALL'
      ? causes
      : causes.filter((c) => c.category === activeCategory);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredCauses.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredCauses.length) % filteredCauses.length);
  };

  // Reset index when filter changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  return (
    <section id="initiatives" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/70 px-3.5 py-1.5 rounded-full inline-block">
              Interactive Welfare Initiatives • समता • सेवा • विकास
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
              Active Campaigns Transforming Communities
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Explore ongoing grassroots programs. Select any preset amount on a card to make a direct contribution.
            </p>
          </div>

          {/* Carousel Arrows on Desktop */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white hover:bg-orange-50 border border-slate-200 text-slate-700 hover:text-orange-600 shadow-sm transition-all active:scale-95"
              aria-label="Previous Cause"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white hover:bg-orange-50 border border-slate-200 text-slate-700 hover:text-orange-600 shadow-sm transition-all active:scale-95"
              aria-label="Next Cause"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-orange-600 text-white shadow-md scale-105'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Causes Carousel / Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCauses.map((cause, index) => {
            const percent = Math.min(100, Math.round((cause.raisedAmount / cause.targetAmount) * 100));
            const categoryInfo = CATEGORY_TAGS[cause.category] || {
              label: cause.category,
              bg: 'bg-slate-100',
              text: 'text-slate-800',
            };

            return (
              <motion.div
                key={cause.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col justify-between group"
              >
                {/* Image & Category Tag */}
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={cause.imageUrl}
                    alt={cause.title}
                    fill
                    className="object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute top-3.5 left-3.5">
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-md ${categoryInfo.bg} ${categoryInfo.text}`}>
                      {categoryInfo.label}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>80G Tax Free</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-orange-600 transition-colors leading-snug mb-2">
                      {cause.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                      {cause.shortDescription}
                    </p>

                    {/* Key Milestone */}
                    {cause.achievements && cause.achievements.length > 0 && (
                      <div className="mt-3 bg-amber-50/70 p-2.5 rounded-xl border border-amber-100 text-xs text-amber-900 flex items-start gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{cause.achievements[0]}</span>
                      </div>
                    )}
                  </div>

                  {/* Funding Progress Bar */}
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 h-full rounded-full"
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400 block text-[10px] font-medium">Raised</span>
                        <strong className="font-bold text-slate-900">
                          ₹{cause.raisedAmount.toLocaleString('en-IN')}
                        </strong>
                      </div>
                      <div className="text-center">
                        <span className="text-slate-400 block text-[10px] font-medium">Funded</span>
                        <strong className="font-bold text-orange-600">{percent}%</strong>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400 block text-[10px] font-medium">Goal</span>
                        <strong className="font-bold text-slate-700">
                          ₹{cause.targetAmount.toLocaleString('en-IN')}
                        </strong>
                      </div>
                    </div>

                    {/* Quick Amount Pills */}
                    <div className="pt-1">
                      <span className="text-[10px] font-semibold text-slate-400 block mb-1.5">
                        Quick Contribution:
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {[500, 1100, 2100].map((amt) => (
                          <button
                            key={amt}
                            onClick={() => onOpenDonateModal(cause.id, amt)}
                            className="py-1.5 px-1 bg-slate-50 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-300 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 transition-all text-center"
                          >
                            ₹{amt.toLocaleString('en-IN')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Main CTA */}
                    <button
                      onClick={() => onOpenDonateModal(cause.id)}
                      className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                    >
                      <Heart className="w-3.5 h-3.5 fill-white" />
                      <span>Donate to This Cause</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
