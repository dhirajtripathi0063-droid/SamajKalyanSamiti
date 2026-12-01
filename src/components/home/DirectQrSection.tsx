'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  QrCode,
  Copy,
  Check,
  ShieldCheck,
  Smartphone,
  Building2,
  Heart,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Award,
  Maximize2,
  X,
} from 'lucide-react';

interface DirectQrSectionProps {
  onOpenDonateModal: (causeId?: string, amount?: number) => void;
}

const DONATION_PRESETS = [
  { amount: 251, label: '₹251', seva: '1-Day Gau Grass Seva' },
  { amount: 501, label: '₹501', seva: 'Nutritious Cow Feed' },
  { amount: 1100, label: '₹1,100', seva: 'School Kit for Rural Child' },
  { amount: 2100, label: '₹2,100', seva: 'Cataract Eye Surgery Support' },
  { amount: 5100, label: '₹5,100', seva: '100 Hospital Langar Meals' },
];

export default function DirectQrSection({ onOpenDonateModal }: DirectQrSectionProps) {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedIfsc, setCopiedIfsc] = useState(false);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number>(1100);
  const [isZoomed, setIsZoomed] = useState(false);

  const handleCopyUPI = () => {
    navigator.clipboard.writeText('samaajkalyaansamiti@ptaxis');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleCopyAccount = () => {
    navigator.clipboard.writeText('92102004819284');
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2500);
  };

  const handleCopyIfsc = () => {
    navigator.clipboard.writeText('UTIB0000492');
    setCopiedIfsc(true);
    setTimeout(() => setCopiedIfsc(false), 2500);
  };

  const upiIntentUrl = `upi://pay?pa=samaajkalyaansamiti@ptaxis&pn=Samaaj%20Kalyaan%20Samiti&am=${selectedAmount}&cu=INR`;

  return (
    <section
      id="direct-qr"
      className="py-16 sm:py-20 bg-gradient-to-b from-amber-50/50 via-white to-amber-50/40 relative overflow-hidden border-b border-orange-100"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200 text-xs font-bold uppercase tracking-wider shadow-xs">
            <QrCode className="w-4 h-4 text-orange-600" />
            <span>Official Paytm UPI Gateway • त्वरित दान</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-slate-900 tracking-tight leading-tight">
            Scan & Donate via Any UPI App
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Every rupee directly sustains Gaushala cattle, underprivileged children schooling, and free rural surgeries. 
            All contributions qualify for <strong>50% Tax Exemption under Section 80G</strong>.
          </p>
        </div>

        {/* Main Balanced Grid: Left (Standee & Quick Amounts) + Right (Guidance, Bank Details, 80G Generator) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Left Column: Official Paytm Standee with Precise Aspect Ratio and Interactive Amount Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-3xl p-5 sm:p-7 shadow-xl border border-slate-200/90 ring-4 ring-orange-500/5">
            
            {/* Live Gateway Top Status Bar */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-800">
                  Live Paytm UPI Standee
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                className="text-[11px] font-semibold text-orange-600 hover:text-orange-700 flex items-center gap-1 bg-orange-50 hover:bg-orange-100 px-2.5 py-1 rounded-full transition-colors"
                title="View Fullscreen"
              >
                <Maximize2 className="w-3 h-3" />
                <span>Zoom</span>
              </button>
            </div>

            {/* Official Paytm Standee Container with Natural 637/1024 Aspect Ratio (NO letterboxing, NO empty space) */}
            <div className="relative w-full aspect-[637/1024] max-w-[340px] mx-auto rounded-2xl overflow-hidden bg-slate-50 border-2 border-slate-200 shadow-md group">
              <Image
                src="/images/paytm-qr.jpg"
                alt="Official Paytm UPI Standee for Samaaj Kalyaan Samiti"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 640px) 280px, 340px"
              />
              {/* Scan overlay guide */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm shadow-md">
                  Point Camera or Scanner
                </span>
              </div>
            </div>

            {/* Interactive Quick-Amount Selector */}
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  Select Seva Amount (INR):
                </span>
                <span className="text-xs font-extrabold text-orange-600">
                  ₹{selectedAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {DONATION_PRESETS.map((p) => {
                  const isSelected = selectedAmount === p.amount;
                  return (
                    <button
                      key={p.amount}
                      type="button"
                      onClick={() => setSelectedAmount(p.amount)}
                      className={`py-1.5 px-1 rounded-lg text-xs font-bold transition-all text-center ${
                        isSelected
                          ? 'bg-orange-600 text-white shadow-md ring-2 ring-orange-400/50 scale-105'
                          : 'bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-orange-700 border border-slate-200'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>

              {/* Amount Purpose Caption */}
              <p className="text-[11px] text-center text-slate-500 italic">
                ₹{selectedAmount.toLocaleString('en-IN')} supports:{' '}
                <strong className="text-emerald-700 not-italic">
                  {DONATION_PRESETS.find((p) => p.amount === selectedAmount)?.seva || 'Noble Samaj Kalyan Seva'}
                </strong>
              </p>
            </div>

            {/* 1-Click Copy UPI ID Card */}
            <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-2">
              <div className="overflow-hidden">
                <span className="text-[10px] text-slate-400 font-bold block uppercase leading-none">
                  UPI VPA ID:
                </span>
                <span className="font-mono text-xs font-bold text-emerald-800 truncate block mt-0.5">
                  samaajkalyaansamiti@ptaxis
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyUPI}
                className="px-3 py-1.5 bg-white hover:bg-orange-50 text-slate-700 hover:text-orange-600 border border-slate-300 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors shrink-0"
              >
                {copiedUpi ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Mobile UPI Intent Button */}
            <div className="mt-3">
              <a
                href={upiIntentUrl}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 group text-center"
              >
                <Smartphone className="w-4 h-4" />
                <span>Tap to Pay ₹{selectedAmount.toLocaleString('en-IN')} on Mobile UPI</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

          </div>

          {/* Right Column: Step-by-Step UPI Guide, Instant 80G Receipt Action & Bank Details */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/90 space-y-6">
            
            {/* Header with 80G Certified Pill */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider block">
                  How It Works
                </span>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900">
                  Instant Donation in 3 Simple Steps
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 shrink-0">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Section 80G Tax Exempt</span>
              </span>
            </div>

            {/* 3 Steps Visual Timeline */}
            <div className="space-y-4">
              
              <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50/70 border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                  1
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-900 block">
                    Open Any UPI App on Your Phone
                  </strong>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Works seamlessly with Paytm, Google Pay, PhonePe, BHIM, Amazon Pay, or mobile banking apps.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50/70 border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                  2
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-900 block">
                    Scan the QR or Enter UPI ID
                  </strong>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Scan the standee on the left or send to{' '}
                    <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      samaajkalyaansamiti@ptaxis
                    </span>
                    . Enter your desired contribution.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50/70 border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                  3
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-900 block">
                    Get Instant Certified 80G Tax Receipt
                  </strong>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Note down the 12-digit UPI / UTR transaction reference number and click below to generate your official signed 80G receipt with QR verification.
                  </p>
                </div>
              </div>

            </div>

            {/* Primary Action Button: Generate 80G Tax Receipt */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenDonateModal(undefined, selectedAmount)}
                className="w-full py-4 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-2xl font-bold text-sm sm:text-base shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group active:scale-95"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white animate-pulse" />
                <span>I Have Donated • Generate 80G Tax Exemption Receipt</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Interactive Bank Details Drawer for NEFT / IMPS */}
            <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <Building2 className="w-4 h-4 text-emerald-700" />
                  <span>Direct Bank Transfer (NEFT / IMPS / RTGS)</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBankDetails(!showBankDetails)}
                  className="text-xs font-bold text-orange-600 hover:text-orange-700 underline"
                >
                  {showBankDetails ? 'Hide Bank Details' : 'View Account Details'}
                </button>
              </div>

              {showBankDetails && (
                <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Account Name</span>
                    <strong className="text-slate-900">SAMAJ KALYAN SAMITI</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Bank Name</span>
                    <strong className="text-slate-900">Axis Bank Ltd.</strong>
                  </div>
                  <div className="flex items-center justify-between bg-white p-2 rounded-lg border border-slate-200">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">Account Number</span>
                      <strong className="font-mono text-emerald-700 text-sm">92102004819284</strong>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="px-2 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700"
                    >
                      {copiedAccount ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="flex items-center justify-between bg-white p-2 rounded-lg border border-slate-200">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">IFSC Code</span>
                      <strong className="font-mono text-slate-900 text-sm">UTIB0000492</strong>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyIfsc}
                      className="px-2 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700"
                    >
                      {copiedIfsc ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="sm:col-span-2 text-slate-500 text-[11px]">
                    Branch: Civil Lines, Lucknow, Uttar Pradesh - 226001
                  </div>
                </div>
              )}
            </div>

            {/* Statutory Compliance Footer Banner */}
            <div className="flex items-center gap-2.5 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <Award className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                Registered NGO with <strong>NITI Aayog Darpan (UP/2021/0284918)</strong>. All donations eligible for 50% deduction under Section 80G(5)(vi) of the Income Tax Act.
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Fullscreen QR Modal */}
      {isZoomed && (
        <div
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl flex flex-col items-center animate-in fade-in zoom-in-95 duration-200"
          >
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h4 className="text-base font-bold text-slate-900 mb-3">
              Scan with Any UPI App
            </h4>
            <div className="relative w-full aspect-[637/1024] max-w-[320px] rounded-2xl overflow-hidden shadow-lg border border-slate-200">
              <Image
                src="/images/paytm-qr.jpg"
                alt="Enlarged QR Code"
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-xs text-slate-500 font-mono font-bold">
              UPI ID: samaajkalyaansamiti@ptaxis
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
