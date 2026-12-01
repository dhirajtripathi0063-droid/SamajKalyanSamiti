'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calculator,
  Heart,
  ShieldCheck,
  Utensils,
  GraduationCap,
  Eye,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface ImpactCalculatorProps {
  onOpenDonateModal: (causeId?: string, amount?: number) => void;
}

const PRESET_AMOUNTS = [1100, 2100, 5100, 11000, 25000, 51000];

export default function ImpactCalculator({ onOpenDonateModal }: ImpactCalculatorProps) {
  const [amount, setAmount] = useState<number>(5100);

  // Calculations based on actual NGO operations:
  // - 1 Cow fodder per month ~ ₹1,100 (or ₹35/day)
  // - 1 Child annual school kit ~ ₹2,100
  // - 1 Cataract surgery ~ ₹5,100
  // - 1 Wholesome langar meal ~ ₹30
  // - 80G Tax savings: 50% eligible * ~30% tax bracket = 15% net tax saving
  const cowsFodderDays = Math.max(1, Math.round((amount / 1100) * 30));
  const childrenKits = Math.max(1, Math.floor(amount / 2100));
  const eyeSurgeries = Math.max(1, Math.floor(amount / 5100));
  const mealsServed = Math.max(15, Math.floor(amount / 30));
  const estimatedTaxSaving = Math.round(amount * 0.5 * 0.3); // 50% deduction at standard 30% bracket

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/30 text-amber-300 text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Seva & Tax Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            See What Your Contribution Achieves
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Every rupee you give is put to immediate work on the ground. Slide or enter an amount to visualize the lives, cows, and children you directly impact.
          </p>
        </div>

        {/* Main Interactive Box */}
        <div className="max-w-4xl mx-auto bg-slate-800/80 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-slate-700 shadow-2xl">
          
          {/* Slider & Presets */}
          <div className="space-y-6 pb-8 border-b border-slate-700">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Select Donation Amount:
                </span>
                <span className="text-3xl sm:text-4xl font-black font-heading text-amber-400 mt-1 block">
                  ₹{amount.toLocaleString('en-IN')}
                </span>
              </div>
              
              {/* Presets */}
              <div className="flex flex-wrap gap-2">
                {PRESET_AMOUNTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => setAmount(p)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      amount === p
                        ? 'bg-orange-600 text-white shadow-md scale-105'
                        : 'bg-slate-700/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    ₹{p.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
            </div>

            {/* Range Slider */}
            <div>
              <input
                type="range"
                min="500"
                max="100000"
                step="500"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-2 font-mono">
                <span>₹500</span>
                <span>₹25,000</span>
                <span>₹50,000</span>
                <span>₹100,000</span>
              </div>
            </div>
          </div>

          {/* Dynamic Impact Counters Grid */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1: Cows */}
            <motion.div
              key={`cows-${amount}`}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-slate-900/90 p-5 rounded-2xl border border-amber-500/30 text-center space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black font-heading text-amber-400 block">
                {cowsFodderDays} Days
              </span>
              <p className="text-xs text-slate-300">
                Nutritious green fodder & veterinary care for rescued cows
              </p>
            </motion.div>

            {/* 2: Children */}
            <motion.div
              key={`kids-${amount}`}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-slate-900/90 p-5 rounded-2xl border border-orange-500/30 text-center space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center mx-auto">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black font-heading text-orange-400 block">
                {childrenKits} {childrenKits === 1 ? 'Student' : 'Students'}
              </span>
              <p className="text-xs text-slate-300">
                Full academic uniform, books, bag & evening remedial tutoring
              </p>
            </motion.div>

            {/* 3: Meals */}
            <motion.div
              key={`meals-${amount}`}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-slate-900/90 p-5 rounded-2xl border border-rose-500/30 text-center space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
                <Utensils className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black font-heading text-rose-400 block">
                {mealsServed}+ Meals
              </span>
              <p className="text-xs text-slate-300">
                Hot wholesome vegetarian meals served in daily Annapurna Langar
              </p>
            </motion.div>

            {/* 4: 80G Tax Savings */}
            <motion.div
              key={`tax-${amount}`}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-emerald-950/60 p-5 rounded-2xl border border-emerald-500/40 text-center space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black font-heading text-emerald-400 block">
                ₹{estimatedTaxSaving.toLocaleString('en-IN')}
              </span>
              <p className="text-xs text-emerald-200">
                Approx. Income Tax saved under Sec 80G (50% deduction)
              </p>
            </motion.div>
          </div>

          {/* Action CTA */}
          <div className="mt-8 pt-6 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400 text-center sm:text-left">
              Razorpay Secured: <span className="text-emerald-400 font-medium">UPI, Cards & NetBanking • Instant 80G</span>
            </div>
            <button
              onClick={() => onOpenDonateModal(undefined, amount)}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-xl font-bold text-sm shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <Heart className="w-4 h-4 fill-white animate-pulse" />
              <span>Donate ₹{amount.toLocaleString('en-IN')} Now</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
