'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Heart, Award, CheckCircle } from 'lucide-react';

const TICKER_ITEMS = [
  '✨ Shri Krishna Gaushala: 3,500+ Indigenous Cows & Calves Sheltered with Daily Green Fodder',
  '📚 Shiksha Setu: 15,200+ Rural Girls & Boys Enrolled with Free Textbooks & Digital Labs',
  '🏥 Arogya Seva: 1,450+ Free Cataract Eye Surgeries Performed Across 125 Villages',
  '🍲 Annapurna Langar: 450,000+ Wholesome Warm Meals Served to Hospital Attendants & Needy',
  '🛡️ 50% Tax Exemption on All Contributions under Section 80G of Income Tax Act',
  '✨ NITI Aayog Darpan Registered NGO: UP/2021/0284918 • Reg. No: SKS/REG/1998/UP-4821',
  '💳 Instant Online Seva via Razorpay: UPI, Cards & NetBanking • Auto-Verified 80G Receipts',
];

export default function LiveTicker() {
  return (
    <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-700 text-white overflow-hidden py-2.5 border-y border-amber-600/40 shadow-inner">
      <div className="flex select-none">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            ease: 'linear',
            duration: 35,
            repeat: Infinity,
          }}
          className="flex whitespace-nowrap gap-8 items-center text-xs font-semibold tracking-wide"
        >
          {/* Double array for seamless loop */}
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <span>{item}</span>
              <span className="text-amber-300 font-bold">•</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
