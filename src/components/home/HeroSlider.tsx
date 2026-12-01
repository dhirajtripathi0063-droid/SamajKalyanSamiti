'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  QrCode,
  MapPin,
  Eye,
} from 'lucide-react';

interface HeroSliderProps {
  onOpenDonateModal: (causeId?: string, amount?: number) => void;
}

const SLIDES = [
  {
    id: 1,
    pill: 'गौ सेवा • जीव दया',
    category: 'Gaushala & Sacred Cow Seva',
    titleHindi: 'करुणा, सेवा एवं सनातन संस्कृति की रक्षा',
    titleEnglish: 'Nurturing 3,500+ Rescued Cows with Dignity & Love',
    description:
      'Daily organic green fodder, 24/7 veterinary healthcare, and loving shelter for abandoned and rescued cattle at Shri Krishna Gaushala.',
    bgImage: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=1920',
    causeId: 'cause-1',
    highlightNumber: '3,500+ Cows Sheltered',
    location: 'Shri Krishna Gaushala, Mathura & Lucknow',
  },
  {
    id: 2,
    pill: 'शिक्षा सेतु • Child Education',
    category: 'Quality Schooling & Digital Literacy',
    titleHindi: 'हर वंचित बच्चे को मिले गुणवत्तापूर्ण शिक्षा का अधिकार',
    titleEnglish: 'Empowering 15,200+ Rural Children to Dream & Lead',
    description:
      'Free school kits, textbooks, uniforms, and solar computer labs across 24 grassroots learning centers in rural Uttar Pradesh.',
    bgImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1920',
    causeId: 'cause-2',
    highlightNumber: '15,200+ Students Educated',
    location: '24 Rural Learning Centers, UP',
  },
  {
    id: 3,
    pill: 'आरोग्य सेवा • Healthcare Camps',
    category: 'Mobile Dispensary & Cataract Surgeries',
    titleHindi: 'दूरदराज के गांवों तक मुफ्त चिकित्सा एवं जीवन रक्षा',
    titleEnglish: 'Restoring Vision & Healing Underserved Hamlets',
    description:
      'Weekly mobile medical clinics, free generic medicine distribution, and over 1,450 free cataract eye surgeries performed for elderly villagers.',
    bgImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1920',
    causeId: 'cause-3',
    highlightNumber: '1,450+ Surgeries Performed',
    location: 'Mobile Clinic Vans across 125 Villages',
  },
  {
    id: 4,
    pill: 'अन्नपूर्णा सेवा • Daily Langar',
    category: 'Hunger Relief & Hospital Seva',
    titleHindi: 'भूखे को भोजन, प्यासे को पानी - सबसे बड़ा धर्म',
    titleEnglish: 'Over 450,000 Wholesome Meals Served with Reverence',
    description:
      'Serving freshly cooked, hot vegetarian meals 365 days a year to patient attendants outside government hospitals and daily laborers.',
    bgImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1920',
    causeId: 'cause-5',
    highlightNumber: '450,000+ Meals Distributed',
    location: 'SKS Community Kitchens, Lucknow',
  },
];

export default function HeroSlider({ onOpenDonateModal }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const slide = SLIDES[current];

  const handleNext = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const handlePrev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[620px] sm:min-h-[660px] lg:min-h-[720px] flex items-center justify-center overflow-hidden bg-slate-950 select-none"
    >
      {/* Background Animated Slider with HIGH VISIBILITY Image Rendering */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          {/* Luminous, vibrant image brightness (0.82 mobile, 0.88 desktop) so the user clearly sees the authentic cause photos */}
          <Image
            src={slide.bgImage}
            alt={slide.titleEnglish}
            fill
            priority
            className="object-cover object-center brightness-[0.80] sm:brightness-[0.88] contrast-[1.04]"
          />

          {/* Directional gradient ensuring high text legibility on the left while preserving high image visibility on the center & right */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-950/20 sm:hidden" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/70 via-55% to-slate-950/10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Top Right Live Location Tag (Desktop) */}
      <div className="hidden lg:flex items-center gap-2 absolute top-6 right-8 z-20 bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs text-white shadow-lg">
        <MapPin className="w-3.5 h-3.5 text-amber-400" />
        <span className="font-medium text-slate-200">{slide.location}</span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-1" />
      </div>

      {/* Main Content Container with Glassmorphic Card for Maximum Readability */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full">
        <div className="max-w-2xl bg-slate-950/50 sm:bg-slate-950/40 backdrop-blur-md p-6 sm:p-8 lg:p-10 rounded-3xl border border-white/15 shadow-2xl space-y-4 sm:space-y-5">
          
          {/* Pill Badge */}
          <motion.div
            key={`badge-${slide.id}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-400/30 text-xs sm:text-sm font-semibold text-amber-300 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{slide.pill}</span>
            <span className="text-white/40">•</span>
            <span className="text-white/90 hidden sm:inline">{slide.category}</span>
          </motion.div>

          {/* Bilingual Headlines */}
          <motion.div
            key={`title-${slide.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="space-y-1.5 sm:space-y-2"
          >
            <h2 className="text-base sm:text-xl lg:text-2xl font-bold font-heading text-amber-400 tracking-wide">
              {slide.titleHindi}
            </h2>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight leading-[1.2] sm:leading-[1.18]">
              {slide.titleEnglish}
            </h1>
          </motion.div>

          {/* Concise Description */}
          <motion.p
            key={`desc-${slide.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="text-xs sm:text-sm lg:text-base text-slate-200 leading-relaxed font-normal"
          >
            {slide.description}
          </motion.p>

          {/* Quick Action Buttons */}
          <motion.div
            key={`actions-${slide.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="pt-2 flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
          >
            <button
              onClick={() => onOpenDonateModal(slide.causeId)}
              className="w-full sm:w-auto bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-7 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group active:scale-95"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white animate-pulse" />
              <span>Donate to This Cause</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#razorpay-donate"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all flex items-center justify-center gap-2 text-center"
            >
              <QrCode className="w-4 h-4 text-amber-400" />
              <span>Instant Pay via Razorpay</span>
            </a>
          </motion.div>

          {/* Statutory 80G Trust Pill */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs text-slate-300">
            <div className="flex items-center gap-1.5 text-emerald-300 font-semibold bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/40 text-[11px] sm:text-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>100% Tax Deductible (Sec 80G)</span>
            </div>
            <span>•</span>
            <span className="text-[11px] sm:text-xs text-amber-200 font-medium">
              {slide.highlightNumber}
            </span>
          </div>

        </div>
      </div>

      {/* Floating Modern Slide Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-all border border-white/20 active:scale-90 shadow-xl"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-all border border-white/20 active:scale-90 shadow-xl"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Interactive Bottom Carousel Thumbnails Strip with Real Photo Previews */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-4xl px-4 flex items-center justify-center gap-2 sm:gap-3">
        {SLIDES.map((s, idx) => {
          const isActive = current === idx;
          return (
            <button
              key={s.id}
              onClick={() => setCurrent(idx)}
              className={`group flex items-center gap-2 rounded-xl transition-all duration-300 p-1 sm:p-1.5 ${
                isActive
                  ? 'bg-orange-600/90 text-white shadow-xl ring-2 ring-amber-400 scale-105'
                  : 'bg-black/50 hover:bg-black/70 text-slate-300 border border-white/20'
              }`}
            >
              {/* Photo Thumbnail */}
              <div className="relative w-7 h-7 sm:w-10 sm:h-8 rounded-lg overflow-hidden shrink-0 border border-white/20">
                <Image
                  src={s.bgImage}
                  alt={s.titleEnglish}
                  fill
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Text label (desktop/tablet only) */}
              <div className="hidden sm:flex flex-col text-left pr-2">
                <span className="text-[10px] text-amber-200 font-bold uppercase tracking-wider leading-none">
                  0{s.id}
                </span>
                <span className="text-xs font-semibold text-white whitespace-nowrap">
                  {s.pill.split('•')[0].trim()}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
