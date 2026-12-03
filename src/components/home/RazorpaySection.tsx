'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  CreditCard,
  Smartphone,
  Building2,
  Heart,
  ArrowRight,
  Sparkles,
  Award,
  CheckCircle,
  Lock,
  AlertCircle,
  Download,
  Copy,
  Check,
  QrCode,
  Landmark,
  Wallet,
  Maximize2,
  ExternalLink,
  X,
} from 'lucide-react';
import { initiateRazorpayDonation } from '@/lib/razorpayClient';

interface RazorpaySectionProps {
  onOpenDonateModal: (causeId?: string, amount?: number) => void;
}

const DONATION_PRESETS = [
  { amount: 251, label: '₹251', seva: '1-Day Gau Grass Seva' },
  { amount: 501, label: '₹501', seva: 'Nutritious Cow Feed' },
  { amount: 1100, label: '₹1,100', seva: 'School Kit for Rural Child' },
  { amount: 2100, label: '₹2,100', seva: 'Cataract Eye Surgery Support' },
  { amount: 5100, label: '₹5,100', seva: '100 Hospital Langar Meals' },
];

const FALLBACK_CAUSES = [
  { id: 'cause-1', title: 'Gaushala & Sacred Cow Protection' },
  { id: 'cause-2', title: 'Shiksha Setu: Child Education & Digital Literacy' },
  { id: 'cause-3', title: 'Arogya Seva: Rural Healthcare & Mobile Clinics' },
  { id: 'cause-4', title: 'Swavalamban: Rural Women Self-Help & Livelihood' },
  { id: 'cause-5', title: 'Annapurna Seva: Hunger Relief & Daily Langar' },
];

export default function RazorpaySection({ onOpenDonateModal }: RazorpaySectionProps) {
  const [causes, setCauses] = useState(FALLBACK_CAUSES);
  const [selectedCauseId, setSelectedCauseId] = useState('cause-1');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedAmount, setSelectedAmount] = useState<number>(1100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMode, setPaymentMode] = useState<'razorpay' | 'qr'>('razorpay');

  // Donor form state
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [panNumber, setPanNumber] = useState('');

  // Payment & UI state
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [verifiedDonation, setVerifiedDonation] = useState<any>(null);
  const [gatewayStatus, setGatewayStatus] = useState<'loading' | 'live' | 'test' | 'unconfigured'>('loading');

  // QR & Bank copy / zoom states
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isQrZoomed, setIsQrZoomed] = useState(false);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedIfsc, setCopiedIfsc] = useState(false);

  useEffect(() => {
    fetch('/api/causes?active=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setCauses(data.data);
          setSelectedCauseId(data.data[0].id);
        }
      })
      .catch(() => {});

    fetch('/api/razorpay/status')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setGatewayStatus(data.mode || 'unconfigured');
        }
      })
      .catch(() => setGatewayStatus('unconfigured'));
  }, []);

  const activeAmount = customAmount ? Number(customAmount) : selectedAmount;
  const currentCause = causes.find((c) => c.id === selectedCauseId) || causes[0];
  const upiIntentUrl = `upi://pay?pa=samaajkalyaansamiti@ptaxis&pn=Samaaj%20Kalyaan%20Samiti&am=${activeAmount || 1100}&cu=INR`;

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

  const handlePayWithRazorpay = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!activeAmount || isNaN(activeAmount) || activeAmount < 10) {
      setErrorMsg('Please enter a valid donation amount (minimum ₹10).');
      return;
    }
    if (!donorName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please fill in your Name, Email, and Mobile Number.');
      return;
    }

    setIsProcessing(true);
    await initiateRazorpayDonation(
      {
        amount: activeAmount,
        donorName: donorName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        panNumber: panNumber.trim() ? panNumber.trim().toUpperCase() : undefined,
        causeId: selectedCauseId,
        causeTitle: currentCause.title,
        frequency,
      },
      {
        onVerified: (donation) => {
          setIsProcessing(false);
          setVerifiedDonation(donation);
          confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        },
        onError: (msg) => {
          setIsProcessing(false);
          setErrorMsg(msg);
        },
        onDismiss: () => {
          setIsProcessing(false);
        },
      }
    );
  };

  return (
    <section
      id="razorpay-donate"
      className="py-16 sm:py-20 bg-gradient-to-b from-amber-50/50 via-white to-amber-50/40 relative overflow-hidden border-b border-orange-100"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200 text-xs font-bold uppercase tracking-wider shadow-xs">
            <Lock className="w-3.5 h-3.5 text-orange-600" />
            <span>Razorpay Gateway & Direct UPI QR • त्वरित ऑनलाइन दान</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-slate-900 tracking-tight leading-tight">
            Donate via Razorpay or Scan Direct QR
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Contribute instantly via <strong>Razorpay</strong> (UPI, Cards, NetBanking) or scan our{' '}
            <strong>Official UPI QR Code</strong> directly. Eligible for{' '}
            <strong>50% Tax Exemption under Section 80G</strong>.
          </p>
        </div>

        {/* Main Balanced Grid: Left (Razorpay / Direct QR Switcher) + Right (Guidance, Payment Modes, Bank Details) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Left Column: Payment Card with Mode Switcher */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/90 ring-4 ring-orange-500/5">
            {/* Top Status Bar & Mode Tabs */}
            <div className="space-y-4 mb-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      paymentMode === 'razorpay' && gatewayStatus === 'unconfigured'
                        ? 'bg-amber-500'
                        : 'bg-emerald-500 animate-pulse'
                    }`}
                  />
                  <span className="text-xs font-bold text-slate-800">
                    {paymentMode === 'razorpay'
                      ? `Razorpay Checkout ${
                          gatewayStatus === 'live'
                            ? '(Live)'
                            : gatewayStatus === 'test'
                            ? '(Test)'
                            : ''
                        }`
                      : 'Direct UPI QR Standee'}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>80G Tax Free</span>
                </span>
              </div>

              {/* Switch between Razorpay and Direct QR Code */}
              {!verifiedDonation && (
                <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMode('razorpay');
                      setErrorMsg('');
                    }}
                    className={`py-2.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                      paymentMode === 'razorpay'
                        ? 'bg-white text-orange-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pay via Razorpay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMode('qr');
                      setErrorMsg('');
                    }}
                    className={`py-2.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                      paymentMode === 'qr'
                        ? 'bg-white text-orange-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Scan QR Directly</span>
                  </button>
                </div>
              )}
            </div>

            {verifiedDonation ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold font-heading text-slate-900">
                    Dhanyawad, {verifiedDonation.donorName}!
                  </h3>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">
                    Payment of ₹{verifiedDonation.amount.toLocaleString('en-IN')} verified via Razorpay.
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Receipt No:{' '}
                    <strong className="font-mono text-slate-800">{verifiedDonation.receiptNumber}</strong>
                  </p>
                  {verifiedDonation.razorpayPaymentId && (
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                      Payment ID: {verifiedDonation.razorpayPaymentId}
                    </p>
                  )}
                </div>

                <div className="w-full flex flex-col sm:flex-row gap-2.5 pt-2">
                  <Link
                    href={`/receipt/${verifiedDonation.receiptNumber}`}
                    target="_blank"
                    className="flex-1 py-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow hover:shadow-md transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download 80G Receipt</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setVerifiedDonation(null);
                      setDonorName('');
                      setEmail('');
                      setPhone('');
                      setPanNumber('');
                    }}
                    className="px-5 py-3 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Donate Again
                  </button>
                </div>
              </div>
            ) : paymentMode === 'qr' ? (
              /* TAB 2: DIRECT SCAN QR CODE PAYMENT */
              <div className="flex-1 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                    Scan with Paytm / GPay / PhonePe / BHIM
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsQrZoomed(true)}
                    className="text-[11px] font-semibold text-orange-600 hover:text-orange-700 flex items-center gap-1 bg-orange-50 hover:bg-orange-100 px-2.5 py-1 rounded-full transition-colors"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Zoom QR</span>
                  </button>
                </div>

                {/* Official Standee QR in True 637:1024 Aspect Ratio */}
                <div
                  onClick={() => setIsQrZoomed(true)}
                  className="relative w-full aspect-[637/1024] max-w-[240px] mx-auto rounded-2xl overflow-hidden bg-slate-50 border-2 border-slate-200 shadow-md cursor-pointer group"
                >
                  <Image
                    src="/images/paytm-qr.jpg"
                    alt="Official UPI QR Code for Samaaj Kalyaan Samiti"
                    fill
                    className="object-contain"
                    sizes="240px"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/75 text-white text-[11px] font-bold px-3 py-1 rounded-full">
                      Click to Enlarge
                    </span>
                  </div>
                </div>

                {/* Quick Amount Chips for Mobile Deep Link */}
                <div className="grid grid-cols-5 gap-1.5">
                  {DONATION_PRESETS.map((p) => {
                    const isSelected = !customAmount && selectedAmount === p.amount;
                    return (
                      <button
                        key={p.amount}
                        type="button"
                        onClick={() => {
                          setCustomAmount('');
                          setSelectedAmount(p.amount);
                        }}
                        className={`py-1.5 rounded-lg text-xs font-bold transition-all text-center ${
                          isSelected
                            ? 'bg-orange-600 text-white shadow-sm'
                            : 'bg-slate-100 hover:bg-orange-50 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>

                {/* 1-Click Copy UPI ID */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-2">
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase leading-none">
                      Official UPI ID:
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

                {/* Action Buttons */}
                <div className="space-y-2">
                  <a
                    href={upiIntentUrl}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Open UPI App to Pay ₹{(activeAmount || 1100).toLocaleString('en-IN')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenDonateModal(selectedCauseId, activeAmount || 1100)}
                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>I Have Paid via QR • Submit UTR for 80G Receipt</span>
                  </button>
                </div>
              </div>
            ) : (
              /* TAB 1: RAZORPAY CHECKOUT FORM */
              <form onSubmit={handlePayWithRazorpay} className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Frequency Toggle */}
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
                      One-Time Seva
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
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Select Initiative / Cause
                    </label>
                    <select
                      value={selectedCauseId}
                      onChange={(e) => setSelectedCauseId(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 bg-white focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    >
                      {causes.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Interactive Amount Selector */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                        Choose Seva Amount (INR)
                      </span>
                      <span className="text-xs font-extrabold text-orange-600">
                        ₹{(activeAmount || 0).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                      {DONATION_PRESETS.map((p) => {
                        const isSelected = !customAmount && selectedAmount === p.amount;
                        return (
                          <button
                            key={p.amount}
                            type="button"
                            onClick={() => {
                              setCustomAmount('');
                              setSelectedAmount(p.amount);
                            }}
                            className={`py-2 px-1 rounded-xl text-xs font-bold transition-all text-center ${
                              isSelected
                                ? 'bg-orange-600 text-white shadow-md ring-2 ring-orange-400/50'
                                : 'bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-orange-700 border border-slate-200'
                            }`}
                          >
                            {p.label}
                          </button>
                        );
                      })}
                      <input
                        type="number"
                        min={10}
                        placeholder="Custom ₹"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border focus:ring-2 focus:ring-orange-500 focus:outline-none text-center ${
                          customAmount
                            ? 'border-orange-500 bg-orange-50 text-orange-700'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      />
                    </div>

                    <p className="text-[11px] text-slate-500 italic">
                      ₹{(activeAmount || 0).toLocaleString('en-IN')} supports:{' '}
                      <strong className="text-emerald-700 not-italic">
                        {(!customAmount && DONATION_PRESETS.find((p) => p.amount === selectedAmount)?.seva) ||
                          'Direct Grassroots Samaj Kalyan Seva'}
                      </strong>
                    </p>
                  </div>

                  {/* Quick Donor Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Mobile Number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="border border-slate-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      maxLength={10}
                      placeholder="PAN (Optional for 80G)"
                      value={panNumber}
                      onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                      className="border border-slate-300 rounded-xl px-3 py-2 text-xs uppercase font-mono focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Pay Now CTA */}
                <div className="pt-3 space-y-2.5">
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-4 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-2xl font-bold text-sm sm:text-base shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group active:scale-[0.99] disabled:opacity-60"
                  >
                    <Heart className="w-4 h-4 fill-white animate-pulse" />
                    <span>
                      {isProcessing
                        ? 'Opening Razorpay Secure Checkout...'
                        : `Donate ₹${(activeAmount || 0).toLocaleString('en-IN')} via Razorpay`}
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <div className="flex items-center justify-center gap-3 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Lock className="w-3 h-3 text-emerald-600" /> 256-Bit Encrypted
                    </span>
                    <span>•</span>
                    <span>UPI QR / GPay / PhonePe / Cards / NetBanking</span>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Step-by-Step Guide, Direct QR Quick Card & Bank Details */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/90 space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider block">
                  Flexible Payment Options
                </span>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900">
                  Instant Payment & 80G Certification
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-200 shrink-0">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Razorpay + UPI QR</span>
              </span>
            </div>

            {/* 3 Steps */}
            <div className="space-y-3">
              <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50/70 border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                  1
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-900 block">
                    Choose Razorpay or Direct UPI QR
                  </strong>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Use <strong>Pay via Razorpay</strong> for cards, netbanking & auto-verified UPI, or switch to{' '}
                    <strong>Scan QR Directly</strong> to scan our official UPI QR standee.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50/70 border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                  2
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-900 block">
                    Complete Contribution Securely
                  </strong>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Supports Google Pay, PhonePe, Paytm, BHIM, Visa/Mastercard/RuPay cards, and all major Indian banks.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50/70 border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                  3
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-900 block">
                    Receive Certified 80G Tax Exemption Receipt
                  </strong>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Download your official 80G tax receipt immediately for 50% Income Tax deduction under Section 80G.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct QR Quick Access Strip */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  onClick={() => setIsQrZoomed(true)}
                  className="relative w-12 h-16 rounded-lg overflow-hidden border border-orange-300 bg-white shrink-0 cursor-pointer shadow-xs"
                  title="Click to enlarge QR Code"
                >
                  <Image src="/images/paytm-qr.jpg" alt="Direct UPI QR" fill className="object-contain" />
                </div>
                <div className="text-xs">
                  <strong className="text-slate-900 block">Prefer Scanning QR Code Directly?</strong>
                  <span className="font-mono text-[11px] text-emerald-700 font-semibold">
                    samaajkalyaansamiti@ptaxis
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPaymentMode('qr')}
                className="px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors shrink-0"
              >
                Open QR
              </button>
            </div>

            {/* Accepted Payment Modes Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <QrCode className="w-5 h-5 text-orange-600 mx-auto" />
                <span className="text-[11px] font-bold text-slate-800 block">UPI & Direct QR</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <CreditCard className="w-5 h-5 text-blue-600 mx-auto" />
                <span className="text-[11px] font-bold text-slate-800 block">Debit / Credit</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <Landmark className="w-5 h-5 text-emerald-600 mx-auto" />
                <span className="text-[11px] font-bold text-slate-800 block">NetBanking</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                <Wallet className="w-5 h-5 text-purple-600 mx-auto" />
                <span className="text-[11px] font-bold text-slate-800 block">UPI Apps & Wallets</span>
              </div>
            </div>

            {/* Interactive Bank Details Drawer for NEFT / IMPS */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <Building2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Direct Bank Transfer (NEFT / IMPS / RTGS)</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBankDetails(!showBankDetails)}
                  className="text-xs font-bold text-orange-600 hover:text-orange-700 underline shrink-0"
                >
                  {showBankDetails ? 'Hide Details' : 'View Bank Details'}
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
                      className="px-2 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700 flex items-center gap-1"
                    >
                      {copiedAccount ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedAccount ? 'Copied' : 'Copy'}</span>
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
                      className="px-2 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded font-semibold text-slate-700 flex items-center gap-1"
                    >
                      {copiedIfsc ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedIfsc ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 text-slate-500 text-[11px]">
                    <span>Branch: Civil Lines, Lucknow, UP - 226001</span>
                    <button
                      type="button"
                      onClick={() => onOpenDonateModal(selectedCauseId, activeAmount)}
                      className="text-orange-600 font-bold hover:underline flex items-center gap-1"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Submit NEFT Reference</span>
                    </button>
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

      {/* Fullscreen QR Zoom Modal */}
      {isQrZoomed && (
        <div
          onClick={() => setIsQrZoomed(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl flex flex-col items-center animate-in fade-in zoom-in-95 duration-200"
          >
            <button
              onClick={() => setIsQrZoomed(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h4 className="text-base font-bold text-slate-900 mb-3">
              Scan with Any UPI App
            </h4>
            <div className="relative w-full aspect-[637/1024] max-w-[300px] rounded-2xl overflow-hidden shadow-lg border border-slate-200">
              <Image
                src="/images/paytm-qr.jpg"
                alt="Enlarged QR Code"
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-xs text-slate-600 font-mono font-bold">
              UPI ID: samaajkalyaansamiti@ptaxis
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
