'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Home, Shield, GraduationCap, Utensils, CheckCircle } from 'lucide-react';

const STATS = [
  {
    label: 'Lives Impacted',
    number: '48,500+',
    hindi: 'लाभान्वित नागरिक',
    icon: HeartHandshake,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
  {
    label: 'Villages Reached',
    number: '125+',
    hindi: 'सशक्त ग्राम',
    icon: Home,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    label: 'Sacred Cows Protected',
    number: '3,500+',
    hindi: 'संरक्षित गौवंश',
    icon: Shield,
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
  },
  {
    label: 'Children Educated',
    number: '15,200+',
    hindi: 'शिक्षित बच्चे',
    icon: GraduationCap,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    label: 'Free Meals Served',
    number: '450,000+',
    hindi: 'वितरित भोजन',
    icon: Utensils,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
  },
];

export default function ImpactStats() {
  return (
    <section id="impact" className="relative py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-8">
        
        {/* Header pill */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 block">
              Transparency & Ground Impact
            </span>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900">
              Transforming Rural Lives Through Dedicated Service
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 shrink-0">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>Audited & Registered under Section 12A & 80G</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {STATS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-3 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-3 shadow-sm`}>
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <span className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
                  {item.number}
                </span>
                <span className="text-xs font-bold text-slate-700 mt-1">{item.label}</span>
                <span className="text-[11px] text-slate-400 font-medium">{item.hindi}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
