'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Award, CheckCircle2 } from 'lucide-react';

const MILESTONES = [
  {
    year: '1998',
    title: 'Founding of Samaj Kalyan Samiti',
    subtitle: 'A Pledge for Social Equality, Compassion & Rural Upliftment',
    description:
      'Established in Lucknow, Uttar Pradesh under the Societies Registration Act by devoted social workers. The initial mission was to provide free educational coaching and emergency dry ration to flood-affected rural villages.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000',
    stats: '5 Adopted Villages',
  },
  {
    year: '2005',
    title: 'Arogya Seva & Free Mobile Medical Vans',
    subtitle: 'Taking Quality Healthcare to Remote Underserved Hamlets',
    description:
      'Launched our first mobile medical van equipped with diagnostic equipment and generic medicines. Initiated free cataract eye surgery screening camps for impoverished village elders.',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=1000',
    stats: '12,000+ Patients Treated',
  },
  {
    year: '2012',
    title: 'Establishment of Shri Krishna Gaushala',
    subtitle: 'Sanctuary for Rescued & Abandoned Indigenous Cattle',
    description:
      'Created a state-of-the-art cow shelter spread over 15 acres. Dedicated to indigenous Desi cows (Gir, Sahiwal) with organic green fodder farms, resident veterinary doctors, and clean sheds.',
    image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=1000',
    stats: '1,200 Cows Sheltered',
  },
  {
    year: '2018',
    title: 'Shiksha Setu Digital Literacy Mission',
    subtitle: 'Bridging the Rural-Urban Divide for Underprivileged Youth',
    description:
      'Expanded grassroots learning centers with solar-powered computer labs, free school uniform distributions, and academic sponsorships for young girls in secondary education.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1000',
    stats: '8,500+ Students Supported',
  },
  {
    year: '2021',
    title: 'Statutory 80G / 12A & NITI Aayog Recognition',
    subtitle: 'Exemplary Financial Transparency & National Accreditation',
    description:
      'Awarded permanent 80G tax exemption certification by Income Tax Department and registered on the Government of India NITI Aayog NGO Darpan portal.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1000',
    stats: '100% Tax Deductible',
  },
  {
    year: '2024',
    title: '48,500+ Lives Touched Across 125 Villages',
    subtitle: 'Comprehensive Social Welfare & Modern Digital Portal',
    description:
      'Expanding our daily Annapurna Langar to 1,200 hot meals daily, Gaushala sheltering 3,500+ cows, and digital payment integration via verified Paytm UPI for global donor transparency.',
    image: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&q=80&w=1000',
    stats: '48,500+ Beneficiaries',
  },
];

export default function TimelineCarousel() {
  const [activeIdx, setActiveIdx] = useState(MILESTONES.length - 1); // Default to current year

  const current = MILESTONES[activeIdx];

  const handleNext = () => setActiveIdx((prev) => (prev + 1) % MILESTONES.length);
  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + MILESTONES.length) % MILESTONES.length);

  return (
    <section className="py-20 bg-white border-b border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100/70 px-3.5 py-1.5 rounded-full inline-block">
            Our Journey of Seva (1998 – Present)
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Over 26 Years of Compassion in Action
          </h2>
          <p className="text-slate-600 text-sm">
            From humble beginnings in rural Uttar Pradesh to sheltering thousands of sacred cows and educating thousands of children.
          </p>
        </div>

        {/* Year Pills Navigation */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-12 overflow-x-auto pb-2">
          {MILESTONES.map((m, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={m.year}
                onClick={() => setActiveIdx(idx)}
                className={`py-2 px-4 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                  isActive
                    ? 'bg-orange-600 text-white shadow-lg scale-105'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>{m.year}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Milestone Card */}
        <div className="max-w-5xl mx-auto bg-slate-50 rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.year}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              {/* Photo */}
              <div className="lg:col-span-5 relative h-72 lg:h-96 w-full">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-orange-600 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-md font-mono">
                  Year {current.year}
                </div>
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full">
                  {current.stats}
                </div>
              </div>

              {/* Text */}
              <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 block">
                  Milestone Achievement
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-slate-900 leading-tight">
                  {current.title}
                </h3>
                <p className="text-xs font-semibold text-emerald-800">
                  {current.subtitle}
                </p>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {current.description}
                </p>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Registered Public Charitable Trust</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 shadow-sm border border-slate-200 transition-colors"
                      aria-label="Previous Year"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="p-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 shadow-sm border border-slate-200 transition-colors"
                      aria-label="Next Year"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
