'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Users, Target, ArrowRight } from 'lucide-react';
import { initialCauses } from '@/lib/mockStore';

interface CausesSectionProps {
  onOpenDonateModal: (causeId?: string) => void;
}

const CATEGORY_TAGS: Record<string, { label: string; bg: string; text: string }> = {
  cow_protection: { label: 'गौ सेवा (Cow Seva)', bg: 'bg-amber-100', text: 'text-amber-800' },
  education: { label: 'शिक्षा (Education)', bg: 'bg-orange-100', text: 'text-orange-800' },
  healthcare: { label: 'चिकित्सा (Healthcare)', bg: 'bg-emerald-100', text: 'text-emerald-800' },
  women_empowerment: { label: 'स्वावलम्बन (Women)', bg: 'bg-purple-100', text: 'text-purple-800' },
  rural_welfare: { label: 'अन्नपूर्णा (Food Relief)', bg: 'bg-rose-100', text: 'text-rose-800' },
};

export default function CausesSection({ onOpenDonateModal }: CausesSectionProps) {
  const causes = initialCauses;

  return (
    <section id="initiatives" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/70 px-3.5 py-1.5 rounded-full inline-block">
            Our Key Initiatives • समता • सेवा • विकास
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Grassroots Programs Delivering Tangible Change
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Every contribution directly empowers vulnerable rural communities, protects sacred cows in our Gaushala, and ensures children receive quality education.
          </p>
        </div>

        {/* Causes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {causes.map((cause, index) => {
            const percent = Math.min(100, Math.round((cause.raisedAmount / cause.targetAmount) * 100));
            const categoryInfo = CATEGORY_TAGS[cause.category] || {
              label: cause.category,
              bg: 'bg-slate-100',
              text: 'text-slate-800',
            };

            return (
              <motion.div
                key={cause.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col group"
              >
                {/* Image & Category Tag */}
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={cause.imageUrl}
                    alt={cause.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full shadow-sm backdrop-blur-md ${categoryInfo.bg} ${categoryInfo.text}`}>
                      {categoryInfo.label}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-orange-600 transition-colors leading-snug mb-2">
                      {cause.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                      {cause.shortDescription}
                    </p>

                    {/* Achievements bullet */}
                    {cause.achievements && cause.achievements.length > 0 && (
                      <div className="mb-4 bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs text-slate-700">
                        <strong className="text-orange-700 block text-[11px] mb-0.5">Key Milestone:</strong>
                        <span>• {cause.achievements[0]}</span>
                      </div>
                    )}
                  </div>

                  {/* Funding Progress Bar */}
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-orange-500 to-amber-500 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Raised</span>
                        <strong className="font-bold text-slate-900">
                          ₹{cause.raisedAmount.toLocaleString('en-IN')}
                        </strong>
                      </div>
                      <div className="text-center">
                        <span className="text-slate-400 block text-[10px]">Progress</span>
                        <strong className="font-bold text-orange-600">{percent}%</strong>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400 block text-[10px]">Goal</span>
                        <strong className="font-bold text-slate-700">
                          ₹{cause.targetAmount.toLocaleString('en-IN')}
                        </strong>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => onOpenDonateModal(cause.id)}
                        className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-amber-600"
                      >
                        <Heart className="w-3.5 h-3.5 fill-white" />
                        <span>Donate To This Cause</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
