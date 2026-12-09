'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  X,
  Heart,
  ShieldCheck,
  CheckCircle,
  Building2,
  ArrowRight,
  ArrowLeft,
  Download,
  AlertCircle,
  CreditCard,
  Lock,
  Sparkles,
  QrCode,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { initiateRazorpayDonation } from '@/lib/razorpayClient';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCauseId?: string;
  defaultAmount?: number;
}

const PRESET_AMOUNTS = [
  { amount: 500, label: '₹500', impact: 'Feeds 5 hungry children with warm meals for a week' },
  { amount: 1100, label: '₹1,100', impact: 'Feeds 1 rescued cow with nutritious green fodder for a month' },
  { amount: 2100, label: '₹2,100', impact: 'Provides school uniform, books & digital kit for 1 rural child' },
  { amount: 5100, label: '₹5,100', impact: 'Funds 1 free eye cataract surgery for an elderly villager' },
  { amount: 11000, label: '₹11,000', impact: 'Supports 1 month comprehensive medical & shelter maintenance' },
];

const FALLBACK_CAUSES = [
  { id: 'cause-1', title: 'Gaushala & Sacred Cow Protection', category: 'Cow Seva' },
  { id: 'cause-2', title: 'Shiksha Setu: Child Education', category: 'Education' },
  { id: 'cause-3', title: 'Arogya Seva: Rural Healthcare & Free Camps', category: 'Healthcare' },
  { id: 'cause-4', title: 'Swavalamban: Women Empowerment', category: 'Livelihood' },
  { id: 'cause-5', title: 'Annapurna Seva: Daily Langar & Hunger Relief', category: 'Food Relief' },
];

export default function DonationModal({ isOpen, onClose, defaultCauseId, defaultAmount }: DonationModalProps) {
  const [causes, setCauses] = useState(FALLBACK_CAUSES);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [amount, setAmount] = useState<number>(defaultAmount || 2100);
  const [customAmount, setCustomAmount] = useState<string>(
    defaultAmount && ![500, 1100, 2100, 5100, 11000].includes(defaultAmount) ? String(defaultAmount) : ''
  );
  const [selectedCauseId, setSelectedCauseId] = useState<string>(defaultCauseId || 'cause-1');

  useEffect(() => {
    fetch('/api/causes?active=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setCauses(data.data);
          if (!defaultCauseId) {
            setSelectedCauseId(data.data[0].id);
          }
        }
      })
      .catch(() => {});
  }, [defaultCauseId]);

  useEffect(() => {
    if (defaultAmount) {
      if ([500, 1100, 2100, 5100, 11000].includes(defaultAmount)) {
        setAmount(defaultAmount);
        setCustomAmount('');
      } else {
        setCustomAmount(String(defaultAmount));
      }
    }
    if (defaultCauseId) {
      setSelectedCauseId(defaultCauseId);
    }
  }, [defaultAmount, defaultCauseId]);

  // Donor Details
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [address, setAddress] = useState('');

  // Payment Submission
  const [paymentMethod, setPaymentMethod] = useState<'RAZORPAY' | 'UPI_QR' | 'BANK_TRANSFER'>('RAZORPAY');
  const [transactionId, setTransactionId] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopyUPI = () => {
    navigator.clipboard.writeText('samaajkalyaansamiti@ptaxis');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  // Created donation result
  const [createdDonation, setCreatedDonation] = useState<any>(null);

  if (!isOpen) return null;

  const currentCause = causes.find((c) => c.id === selectedCauseId) || causes[0];
  const activeAmount = customAmount ? Number(customAmount) : amount;
  const currentPreset = PRESET_AMOUNTS.find((p) => p.amount === activeAmount);

  const handleStep1Next = () => {
    if (!activeAmount || activeAmount < 10) {
      setErrorMessage('Please enter an amount of at least ₹10');
      return;
    }
    setErrorMessage('');
    setStep(2);
  };

  const handleStep2Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage('Please enter your Full Name, Email, and Phone Number');
      return;
    }
    setErrorMessage('');
    setStep(3);
  };

  const handlePayWithRazorpay = async () => {
    setIsSubmitting(true);
    setErrorMessage('');

    await initiateRazorpayDonation(
      {
        amount: activeAmount,
        donorName: donorName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        panNumber: panNumber.trim() ? panNumber.trim().toUpperCase() : undefined,
        address: address.trim() || undefined,
        causeId: selectedCauseId,
        causeTitle: currentCause.title,
        frequency,
      },
      {
        onVerified: (donation) => {
          setIsSubmitting(false);
          setCreatedDonation(donation);
          setStep(4);
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        },
        onError: (msg) => {
          setIsSubmitting(false);
          setErrorMessage(msg);
        },
        onDismiss: () => {
          setIsSubmitting(false);
        },
      }
    );
  };

  const handleSubmitManualPayment = async () => {
    setIsSubmitting(true);
    setErrorMessage('');

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          donorName,
          email,
          phone,
          panNumber,
          address,
          amount: activeAmount,
          causeId: selectedCauseId,
          causeTitle: currentCause.title,
          frequency,
          paymentMethod: paymentMethod === 'UPI_QR' ? 'UPI_QR' : 'BANK_TRANSFER',
          transactionId:
            transactionId.trim() ||
            `${paymentMethod === 'UPI_QR' ? 'UPI' : 'NEFT'}-${Date.now().toString().slice(-8)}`,
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await res.json()
        : { error: `Server returned unexpected response (${res.status})` };

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit donation record');
      }

      setCreatedDonation(data.donation);
      setStep(4);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err: any) {
      setErrorMessage(
        err?.name === 'AbortError'
          ? 'Request timed out while saving donation. Please check your connection and try again.'
          : err.message || 'Something went wrong. Please try again.'
      );
    } finally {
      window.clearTimeout(timer);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col my-8 animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white/60 bg-white">
              <Image src="/images/logo.jpg" alt="Logo" fill className="object-cover" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg leading-tight">
                Support Samaj Kalyan Samiti
              </h3>
              <p className="text-xs text-amber-100 font-medium">
                समता • सेवा • विकास | 50% Tax Exemption under 80G
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Indicator */}
        <div className="bg-slate-50 px-6 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs font-semibold">
          <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-orange-600' : 'text-slate-400'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white ${step >= 1 ? 'bg-orange-600' : 'bg-slate-300'}`}>
              1
            </span>
            <span>Amount</span>
          </div>
          <span className="text-slate-300">──</span>
          <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-orange-600' : 'text-slate-400'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white ${step >= 2 ? 'bg-orange-600' : 'bg-slate-300'}`}>
              2
            </span>
            <span>Donor Info</span>
          </div>
          <span className="text-slate-300">──</span>
          <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-orange-600' : 'text-slate-400'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white ${step >= 3 ? 'bg-orange-600' : 'bg-slate-300'}`}>
              3
            </span>
            <span>Razorpay Pay</span>
          </div>
          <span className="text-slate-300">──</span>
          <div className={`flex items-center gap-1.5 ${step === 4 ? 'text-emerald-600' : 'text-slate-400'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white ${step === 4 ? 'bg-emerald-600' : 'bg-slate-300'}`}>
              ✓
            </span>
            <span>Receipt</span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {errorMessage && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: Amount & Cause Selection */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Choose Initiative / Cause
                </label>
                <select
                  value={selectedCauseId}
                  onChange={(e) => setSelectedCauseId(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-sm font-medium focus:ring-2 focus:ring-orange-500 focus:outline-none bg-white"
                >
                  {causes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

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
                  Give Once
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
                  Give Monthly (Impact Partner)
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Donation Amount
                </label>
                <div className="grid grid-cols-3 gap-2.5">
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
                        className={`py-3 px-2 rounded-xl text-sm font-bold border-2 transition-all text-center flex flex-col items-center justify-center ${
                          isSelected
                            ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-sm scale-[1.02]'
                            : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                        }`}
                      >
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="Custom ₹"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className={`w-full h-full py-2.5 px-3 rounded-xl text-sm font-bold border-2 focus:ring-2 focus:ring-orange-500 focus:outline-none ${
                        customAmount ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-200 text-slate-700'
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                <Heart className="w-4 h-4 text-orange-600 fill-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold block text-orange-800">Your Impact:</strong>
                  <span>
                    {currentPreset
                      ? currentPreset.impact
                      : `Your generous contribution of ₹${activeAmount || 0} fuels our essential grassroots programs.`}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Eligible for 50% Tax Exemption under Sec 80G. Official receipt provided.</span>
              </div>

              <button
                type="button"
                onClick={handleStep1Next}
                className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
              >
                <span>Continue to Donor Details (₹{activeAmount})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 2: Donor Information */}
          {step === 2 && (
            <form onSubmit={handleStep2Next} className="space-y-4">
              <div className="text-xs text-slate-500 pb-1">
                Please enter your details to generate your certified 80G tax receipt and dispatch it to your email.
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name / Donating Entity *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar Sharma"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ramesh@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    PAN Card (Required for 80G Exemption)
                  </label>
                  <input
                    type="text"
                    maxLength={10}
                    placeholder="ABCDE1234F"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm uppercase font-mono focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    City / State
                  </label>
                  <input
                    type="text"
                    placeholder="Lucknow, Uttar Pradesh"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-3 border border-slate-300 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>Proceed to Payment (₹{activeAmount})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Payment Screen (Razorpay Gateway, Direct UPI QR, or Bank Transfer) */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl text-[11px] sm:text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('RAZORPAY');
                    setErrorMessage('');
                  }}
                  className={`py-2 px-1 rounded-lg flex items-center justify-center gap-1 ${
                    paymentMethod === 'RAZORPAY'
                      ? 'bg-white text-orange-600 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5 shrink-0" /> <span>Razorpay</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('UPI_QR');
                    setErrorMessage('');
                  }}
                  className={`py-2 px-1 rounded-lg flex items-center justify-center gap-1 ${
                    paymentMethod === 'UPI_QR'
                      ? 'bg-white text-orange-600 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5 shrink-0" /> <span>Direct QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('BANK_TRANSFER');
                    setErrorMessage('');
                  }}
                  className={`py-2 px-1 rounded-lg flex items-center justify-center gap-1 ${
                    paymentMethod === 'BANK_TRANSFER'
                      ? 'bg-white text-orange-600 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5 shrink-0" /> <span>Bank NEFT</span>
                </button>
              </div>

              {paymentMethod === 'RAZORPAY' ? (
                <div className="space-y-4">
                  {/* Donation Summary Box */}
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-2xl border border-slate-700 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700 pb-2.5">
                      <span className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" /> Razorpay Instant Checkout
                      </span>
                      <span className="text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-semibold">
                        Auto-Verified 80G
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Donor:</span>
                        <span className="font-semibold text-white">{donorName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Initiative:</span>
                        <span className="font-semibold text-white text-right max-w-[260px] truncate">
                          {currentCause.title}
                        </span>
                      </div>
                      <div className="flex justify-between pt-1.5 border-t border-slate-700/80">
                        <span className="text-slate-300 font-semibold">Payable Amount:</span>
                        <span className="text-lg font-extrabold text-amber-400">
                          ₹{activeAmount.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-300 bg-white/5 p-2.5 rounded-xl flex items-center gap-2">
                      <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        Supports dynamic UPI QR, Google Pay, PhonePe, Paytm, Credit/Debit Cards, NetBanking & Wallets.
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-3 border border-slate-300 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handlePayWithRazorpay}
                      className="flex-1 py-3.5 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Connecting to Razorpay...</span>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>Pay ₹{activeAmount.toLocaleString('en-IN')} with Razorpay</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : paymentMethod === 'UPI_QR' ? (
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center space-y-3">
                    <div className="relative w-full aspect-[637/1024] max-w-[200px] mx-auto bg-white rounded-2xl overflow-hidden shadow-md border border-slate-200">
                      <Image
                        src="/images/paytm-qr.jpg"
                        alt="Official UPI QR Code"
                        fill
                        className="object-contain"
                        priority
                      />
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs">
                        <span className="text-slate-500 font-mono">UPI:</span>
                        <strong className="font-mono text-emerald-700">samaajkalyaansamiti@ptaxis</strong>
                        <button
                          type="button"
                          onClick={handleCopyUPI}
                          className="p-1 hover:bg-slate-100 rounded text-slate-600"
                          title="Copy UPI ID"
                        >
                          {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    <a
                      href={`upi://pay?pa=samaajkalyaansamiti@ptaxis&pn=Samaaj%20Kalyaan%20Samiti&am=${activeAmount}&cu=INR`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-blue-50 px-3.5 py-2 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <span>Pay ₹{activeAmount.toLocaleString('en-IN')} via Mobile UPI App</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Enter 12-Digit UPI / UTR Reference Number *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 431809214819"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl p-2.5 text-sm font-mono focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-3 border border-slate-300 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleSubmitManualPayment}
                      className="flex-1 py-3.5 bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Recording Donation...</span>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>I Have Paid ₹{activeAmount} via QR</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2 text-slate-700">
                    <p className="font-bold text-slate-900 border-b pb-1">Direct Bank Account Details:</p>
                    <p>Account Name: <strong className="text-slate-900">SAMAJ KALYAN SAMITI</strong></p>
                    <p>Bank: <strong className="text-slate-900">Axis Bank Ltd.</strong></p>
                    <p>Account Number: <strong className="font-mono text-emerald-700 text-sm">92102004819284</strong></p>
                    <p>IFSC Code: <strong className="font-mono text-slate-900">UTIB0000492</strong></p>
                    <p>Branch: <strong className="text-slate-900">Civil Lines, Lucknow, UP</strong></p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Enter NEFT / IMPS / UTR Reference Number *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. AXISN2481920184"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl p-2.5 text-sm font-mono focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-3 border border-slate-300 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleSubmitManualPayment}
                      className="flex-1 py-3.5 bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Submitting Donation...</span>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Submit NEFT Reference (₹{activeAmount})</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Success & Official 80G Tax Receipt */}
          {step === 4 && createdDonation && (
            <div className="text-center space-y-4 py-2">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div>
                <h4 className="font-heading font-bold text-xl text-slate-900">
                  Dhanyawad, {createdDonation.donorName}!
                </h4>
                <p className="text-xs text-emerald-700 font-semibold mt-1">
                  Your noble contribution of ₹{createdDonation.amount.toLocaleString('en-IN')} has been recorded.
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Receipt No: <strong className="font-mono text-slate-800">{createdDonation.receiptNumber}</strong>
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left text-xs space-y-1.5">
                <div className="flex justify-between border-b pb-1.5">
                  <span className="text-slate-500">Initiative:</span>
                  <span className="font-semibold text-slate-800">{createdDonation.causeTitle}</span>
                </div>
                <div className="flex justify-between border-b pb-1.5">
                  <span className="text-slate-500">Payment / Transaction ID:</span>
                  <span className="font-mono text-slate-800">
                    {createdDonation.razorpayPaymentId || createdDonation.transactionId || 'Razorpay Verified'}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-1.5">
                  <span className="text-slate-500">Status:</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    <ShieldCheck className="w-3 h-3" /> {createdDonation.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">80G Benefit:</span>
                  <span className="font-semibold text-emerald-700">Eligible (50% Deduction)</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <a
                  href={`/receipt/${createdDonation.receiptNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow hover:shadow-md transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>View & Print Official 80G Tax Receipt</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 border border-slate-300 rounded-xl font-semibold text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
