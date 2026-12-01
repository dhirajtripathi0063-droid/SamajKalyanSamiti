'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Heart, Sparkles } from 'lucide-react';

const STORIES = [
  {
    id: 1,
    title: 'Gauri’s Sanctuary: Saving Rescued Cows with Dignity',
    beneficiary: 'Gauri & 3,500+ Sacred Cattle',
    location: 'Shri Krishna Gaushala, Uttar Pradesh',
    quote:
      'Gauri was found injured on a highway with severe malnutrition. Today, at Samaj Kalyan Samiti’s Gaushala, she receives round-the-clock medical attention, fresh green fodder, and peaceful shelter alongside thousands of other sacred cows.',
    image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=1000',
    impact: 'Protected in Gaushala',
  },
  {
    id: 2,
    title: 'From Child Labor to State Scholarship Topper',
    beneficiary: 'Pooja Verma, Grade 9',
    location: 'Shiksha Setu Center, Barabanki',
    quote:
      'My parents worked in agricultural fields and could not afford my books or school fee. Samaj Kalyan Samiti provided me free uniforms, school kits, and evening remedial tutoring. Last month, I stood first in the district science Olympiad.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
    impact: 'Full Education Support',
  },
  {
    id: 3,
    title: 'Ramu Kaka Sees His Granddaughter for the First Time',
    beneficiary: 'Ramu Kaka, Age 74',
    location: 'Arogya Seva Camp, Hardoi',
    quote:
      'For four years, dense cataracts left me completely blind. Traveling to the big city hospital was beyond our means. The mobile eye camp of Samaj Kalyan Samiti performed my surgery free of cost and gave me my eyesight back.',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
    impact: 'Vision Restored Free',
  },
  {
    id: 4,
    title: 'Rural Women Building Financial Independence',
    beneficiary: 'Gayatri Devi & 35 Artisan Women',
    location: 'Swavalamban Cooperative, Sitapur',
    quote:
      'We learned certified tailoring and handicraft skills at the community training center. Today, our self-help group produces uniforms and eco-friendly cotton bags, earning ₹9,000 monthly to support our children’s education.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
    impact: 'Sustainable Livelihood',
  },
];

export default function StoryCarousel({ onOpenDonateModal }: { onOpenDonateModal: () => void }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % STORIES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const story = STORIES[current];

  const handleNext = () => setCurrent((prev) => (prev + 1) % STORIES.length);
  const handlePrev = () => setCurrent((prev) => (prev - 1 + STORIES.length) % STORIES.length);

  return (
    <section id="stories" className="py-20 bg-gradient-to-b from-white via-amber-50/40 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100/70 px-3.5 py-1.5 rounded-full inline-block">
            Stories of Hope & Transformation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Real Lives Touched by Your Generosity
          </h2>
          <p className="text-slate-600 text-sm">
            Inspired by compassionate storytelling: how your contribution becomes food, medicine, learning, and compassion on the ground.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="relative max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-amber-100/80 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={story.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              {/* Image Side */}
              <div className="lg:col-span-5 relative h-72 lg:h-[440px] w-full">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-600 text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-md">
                    {story.impact}
                  </span>
                </div>
              </div>

              {/* Text Side */}
              <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
                <Quote className="w-10 h-10 text-amber-500/40 -mb-2" />
                
                <h3 className="text-2xl font-bold font-heading text-slate-900 leading-snug">
                  {story.title}
                </h3>

                <blockquote className="text-slate-700 text-sm sm:text-base italic leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>

                <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">
                      {story.beneficiary}
                    </h4>
                    <p className="text-xs text-slate-500">{story.location}</p>
                  </div>

                  <button
                    onClick={onOpenDonateModal}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white px-5 py-2.5 rounded-full text-xs font-bold shadow hover:shadow-md transition-all self-start sm:self-auto"
                  >
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    <span>Create Another Story</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="absolute bottom-4 right-6 flex items-center gap-2 z-10">
            <button
              onClick={handlePrev}
              className="p-2 rounded-full bg-slate-100 hover:bg-orange-100 text-slate-700 hover:text-orange-600 transition-colors"
              aria-label="Previous Story"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 px-2">
              {STORIES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    current === i ? 'w-6 bg-orange-600' : 'w-2 bg-slate-300'
                  }`}
                  aria-label={`Story ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-2 rounded-full bg-slate-100 hover:bg-orange-100 text-slate-700 hover:text-orange-600 transition-colors"
              aria-label="Next Story"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
