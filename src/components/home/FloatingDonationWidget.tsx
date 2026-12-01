'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ShieldCheck, Sparkles } from 'lucide-react';

interface FloatingDonationWidgetProps {
  onOpenDonateModal: () => void;
}

const RECENT_DONORS = [
  { name: 'Virendra K. Singhania', city: 'Lucknow', amount: '₹11,000', cause: 'Gaushala Cow Protection', time: '4m ago' },
  { name: 'Dr. Ramesh Chandra Gupta', city: 'Aliganj', amount: '₹25,000', cause: 'Free Eye Surgery Camp', time: '12m ago' },
  { name: 'Ananya Deshmukh', city: 'Mumbai', amount: '₹5,100', cause: 'Shiksha Setu Education', time: '18m ago' },
  { name: 'Kunal Srivastava', city: 'Noida', amount: '₹2,100', cause: 'Daily Annapurna Langar', time: '26m ago' },
  { name: 'Sunita Mehra', city: 'Indira Nagar', amount: '₹1,100', cause: 'Green Fodder Seva', time: '34m ago' },
];

export default function FloatingDonationWidget({ onOpenDonateModal }: FloatingDonationWidgetProps) {
  const [currentDonorIdx, setCurrentDonorIdx] = useState(0);
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowToast(false);
      setTimeout(() => {
        setCurrentDonorIdx((prev) => (prev + 1) % RECENT_DONORS.length);
        setShowToast(true);
      }, 1000);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  const donor = RECENT_DONORS[currentDonorIdx];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {/* Live Recent Donor Toast Notification (Desktop only to prevent mobile clutter) */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="pointer-events-auto hidden sm:flex bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-2xl border border-orange-200/80 items-center gap-3 max-w-xs text-xs text-slate-800"
          >
            <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-slate-900 truncate">
                {donor.name} <span className="text-[10px] text-slate-400">({donor.city})</span>
              </p>
              <p className="text-[11px] text-emerald-700 font-semibold">
                Donated {donor.amount} to {donor.cause}
              </p>
              <span className="text-[9px] text-slate-400 block">{donor.time} • 80G Certified</span>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-slate-400 hover:text-slate-600 p-0.5 ml-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Glowing Donate Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenDonateModal}
        className="pointer-events-auto bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-5 py-3 rounded-full font-bold text-xs sm:text-sm shadow-2xl flex items-center gap-2 border-2 border-white/40 group"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <Heart className="w-4 h-4 fill-white" />
        <span>Donate Now (80G Free)</span>
      </motion.button>
    </div>
  );
}
