'use client';

import React, { useState } from 'react';
import { Heart, ShieldCheck, ArrowRight } from 'lucide-react';

interface DonationBoxProps {
  onOpenDonateModal: (causeId?: string, amount?: number) => void;
}

const PRESET_AMOUNTS = [
  { amount: 500, label: '₹500' },
  { amount: 1100, label: '₹1,100' },
  { amount: 2100, label: '₹2,100' },
  { amount: 5100, label: '₹5,100' },
  { amount: 11000, label: '₹11,000' },
];

export default function DonationBox({ onOpenDonateModal }: DonationBoxProps) {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [amount, setAmount] = useState<number>(2100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [cause, setCause] = useState<string>('cause-1');

  const activeAmount = customAmount ? Number(customAmount) : amount;

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenDonateModal(cause, activeAmount);
  };

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-7 border border-orange-100 text-slate-800">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 block">
            Make A Difference
          </span>
          <h3 className="text-xl font-heading font-bold text-slate-900 leading-tight">
            Support Our Mission
          </h3>
        </div>
        <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>80G Tax Free</span>
        </div>
      </div>

      <form onSubmit={handleDonate} className="mt-4 space-y-4">
        {/* Frequency selector */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-bold">
          <button
            type="button"
            onClick={() => setFrequency('one-time')}
            className={`py-2 rounded-lg transition-all ${
              frequency === 'one-time'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            One-Time
          </button>
          <button
            type="button"
            onClick={() => setFrequency('monthly')}
            className={`py-2 rounded-lg transition-all ${
              frequency === 'monthly'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly Partner
          </button>
        </div>

        {/* Cause Select */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Choose Cause
          </label>
          <select
            value={cause}
            onChange={(e) => setCause(e.target.value)}
            className="w-full text-xs font-medium border border-slate-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none"
          >
            <option value="cause-1">Shri Krishna Gaushala & Cow Protection</option>
            <option value="cause-2">Shiksha Setu Child Education</option>
            <option value="cause-3">Arogya Seva & Health Camps</option>
            <option value="cause-4">Swavalamban Women Self-Help</option>
            <option value="cause-5">Annapurna Seva Daily Langar</option>
          </select>
        </div>

        {/* Preset Amounts */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Select Amount (INR)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {PRESET_AMOUNTS.map((p) => {
              const isSelected = !customAmount && amount === p.amount;
              return (
                <button
                  key={p.amount}
                  type="button"
                  onClick={() => {
                    setCustomAmount('');
                    setAmount(p.amount);
                  }}
                  className={`py-2 rounded-lg text-xs font-bold border-2 transition-all ${
                    isSelected
                      ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
            <div>
              <input
                type="number"
                placeholder="Custom ₹"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className={`w-full py-2 px-2.5 rounded-lg text-xs font-bold border-2 focus:ring-2 focus:ring-orange-500 focus:outline-none ${
                  customAmount
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-slate-200 text-slate-700'
                }`}
              />
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
        >
          <Heart className="w-4 h-4 fill-white" />
          <span>Donate ₹{activeAmount || 0} via Paytm / UPI</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>

        <p className="text-[11px] text-center text-slate-500">
          Official UPI: <span className="font-mono text-emerald-700 font-semibold">samaajkalyaansamiti@ptaxis</span>
        </p>
      </form>
    </div>
  );
}
