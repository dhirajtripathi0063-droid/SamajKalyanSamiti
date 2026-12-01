'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Printer, ArrowLeft, ShieldCheck, CheckCircle2, Download } from 'lucide-react';
import { numberToIndianWords } from '@/lib/numberToWords';
import { IDonation, IOrganizationSettings } from '@/types';

export default function ReceiptPage() {
  const params = useParams();
  const receiptId = params?.id as string;

  const [donation, setDonation] = useState<IDonation | null>(null);
  const [settings, setSettings] = useState<IOrganizationSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [donRes, setRes] = await Promise.all([
          fetch(`/api/donations/${receiptId}`),
          fetch(`/api/settings`),
        ]);
        const donData = await donRes.json();
        const setData = await setRes.json();

        if (donData.success && donData.data) {
          setDonation(donData.data);
        } else {
          setError('Receipt not found');
        }

        if (setData.success && setData.data) {
          setSettings(setData.data);
        }
      } catch (err) {
        setError('Failed to fetch receipt data');
      } finally {
        setLoading(false);
      }
    }

    if (receiptId) {
      loadData();
    }
  }, [receiptId]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold text-slate-600">Generating Official 80G Receipt...</p>
        </div>
      </div>
    );
  }

  if (error || !donation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-md max-w-md text-center space-y-4">
          <h2 className="text-xl font-bold text-red-600">Receipt Not Found</h2>
          <p className="text-sm text-slate-600">
            We could not locate the donation receipt for reference <strong>{receiptId}</strong>.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-orange-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const org = settings || {
    orgName: 'Samaj Kalyan Samiti',
    hindiName: 'समाज कल्याण समिति',
    mottoHindi: 'समता • सेवा • विकास',
    registrationNumber: 'SKS/REG/1998/UP-4821',
    panNumber: 'AAATS8943K',
    taxExemption80G: 'CIT(E)/80G/2021-22/A/10492',
    taxExemption12A: 'CIT(E)/12A/2021-22/A/09214',
    address: 'Central Seva Kendra, Civil Lines, Lucknow, Uttar Pradesh - 226001',
    phone: '+91 98765 43210',
    email: 'contact@samajkalyansamiti.org',
  };

  const amountInWords = numberToIndianWords(donation.amount);
  const formattedDate = new Date(donation.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 sm:px-6">
      {/* Top Action Bar (hidden on print) */}
      <div className="max-w-3xl mx-auto mb-6 flex items-center justify-between no-print">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white px-3.5 py-2 rounded-xl shadow-sm border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 px-5 py-2 rounded-xl shadow-md transition-all"
        >
          <Printer className="w-4 h-4" /> Print / Save as PDF
        </button>
      </div>

      {/* Official 80G Printable Receipt Certificate */}
      <div
        id="printable-receipt"
        className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border-2 border-amber-500/40 p-8 sm:p-12 relative overflow-hidden"
      >
        {/* Watermark in background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
          <div className="relative w-[500px] h-[500px]">
            <Image src="/images/logo.jpg" alt="Watermark" fill className="object-contain" />
          </div>
        </div>

        {/* Certificate Header with Logo & Ashoka Emblem */}
        <div className="border-b-2 border-slate-800 pb-6 mb-6">
          <div className="flex items-center justify-between gap-4">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full overflow-hidden border-2 border-amber-500 bg-white shadow-sm">
              <Image src="/images/logo.jpg" alt="Logo" fill className="object-cover" priority />
            </div>

            <div className="text-center flex-1">
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 leading-tight">
                {org.hindiName}
              </h1>
              <h2 className="font-heading font-bold text-base sm:text-lg text-orange-600 tracking-wide">
                {org.orgName.toUpperCase()}
              </h2>
              <p className="text-xs font-semibold text-emerald-800 tracking-wider">
                {org.mottoHindi}
              </p>
              <p className="text-[11px] text-slate-500 mt-1 max-w-md mx-auto">
                {org.address} • Ph: {org.phone}
              </p>
            </div>

            <div className="text-right text-[11px] text-slate-600 shrink-0 hidden sm:block">
              <p>PAN: <strong className="font-mono text-slate-900">{org.panNumber}</strong></p>
              <p>Reg No: <strong>{org.registrationNumber}</strong></p>
              <p>80G No: <strong>{org.taxExemption80G}</strong></p>
            </div>
          </div>
        </div>

        {/* Title of Receipt */}
        <div className="text-center mb-6">
          <span className="inline-block bg-slate-900 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
            Donation Receipt for 80G Tax Exemption
          </span>
          <p className="text-[11px] text-slate-500 mt-1 font-medium">
            (Issued under Section 80G(5)(vi) of the Income Tax Act, 1961)
          </p>
        </div>

        {/* Receipt Number & Date Meta */}
        <div className="flex justify-between items-center text-xs bg-slate-50 p-3 rounded-xl border border-slate-200 mb-6 font-medium">
          <div>
            <span className="text-slate-500">Receipt No: </span>
            <strong className="font-mono text-sm text-slate-900">{donation.receiptNumber}</strong>
          </div>
          <div>
            <span className="text-slate-500">Date: </span>
            <strong className="text-slate-900">{formattedDate}</strong>
          </div>
          <div>
            <span className="text-slate-500">Status: </span>
            <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5" /> {donation.status}
            </span>
          </div>
        </div>

        {/* Donor & Donation Details Grid */}
        <div className="border border-slate-200 rounded-xl overflow-hidden mb-6 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50/50">
            <div className="p-3.5 space-y-1.5">
              <p className="text-[11px] font-bold uppercase text-slate-400 tracking-wider">
                Donor Information
              </p>
              <p className="text-sm font-bold text-slate-900">{donation.donorName}</p>
              <p className="text-slate-600">Email: {donation.email}</p>
              <p className="text-slate-600">Phone: {donation.phone}</p>
              <p className="text-slate-900 font-medium">
                PAN No:{' '}
                <strong className="font-mono bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 text-amber-900">
                  {donation.panNumber || 'NOT PROVIDED'}
                </strong>
              </p>
              {donation.address && <p className="text-slate-600">Address: {donation.address}</p>}
            </div>

            <div className="p-3.5 space-y-1.5">
              <p className="text-[11px] font-bold uppercase text-slate-400 tracking-wider">
                Transaction Details
              </p>
              <p className="text-slate-700">
                Purpose / Cause: <strong className="text-slate-900">{donation.causeTitle}</strong>
              </p>
              <p className="text-slate-700">
                Payment Mode: <strong className="text-slate-900">{donation.paymentMethod}</strong>
              </p>
              <p className="text-slate-700 font-mono">
                Transaction / UTR Ref: <strong className="text-slate-900">{donation.transactionId || 'DIRECT-UPI'}</strong>
              </p>
              <p className="text-slate-700">
                Frequency: <strong>{donation.frequency === 'monthly' ? 'Monthly Partner' : 'One-Time Contribution'}</strong>
              </p>
            </div>
          </div>

          {/* Amount Box */}
          <div className="bg-amber-50/60 p-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
                Total Donation Amount
              </span>
              <p className="text-xs italic text-slate-700 font-medium mt-0.5">
                {amountInWords}
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black font-heading text-slate-900 tracking-tight">
                ₹{donation.amount.toLocaleString('en-IN')}.00
              </span>
            </div>
          </div>
        </div>

        {/* Statutory 80G Declaration Note */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-[11px] text-slate-600 space-y-1.5 mb-8">
          <p className="font-bold text-slate-800 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Statutory Certification under Section 80G of the Income Tax Act, 1961:
          </p>
          <p>
            Donations made to <strong>Samaj Kalyan Samiti</strong> are eligible for 50% deduction
            under Section 80G of the Income Tax Act vide Order No.{' '}
            <strong className="text-slate-900 font-mono">{org.taxExemption80G}</strong>.
          </p>
          <p className="text-[10px] text-slate-500">
            *This is a digitally generated certified receipt valid for Income Tax return filings. No physical signature required.
          </p>
        </div>

        {/* Signature & Seal Footer */}
        <div className="pt-4 border-t border-slate-200 flex items-end justify-between">
          <div className="space-y-1 text-center">
            <div className="w-16 h-16 border border-amber-200 rounded-full p-1 bg-white mx-auto shadow-sm overflow-hidden relative">
              <Image src="/images/logo.jpg" alt="Samaj Kalyan Samiti Seal" fill className="object-cover" />
            </div>
            <span className="text-[9px] text-slate-400 block font-mono">Official NGO Seal</span>
          </div>

          <div className="text-center space-y-1">
            <div className="inline-block px-3 py-1 bg-emerald-50 border border-emerald-300 rounded text-[11px] text-emerald-800 font-bold mb-1">
              DIGITALLY VERIFIED
            </div>
            <div className="w-44 border-b border-slate-400 mx-auto" />
            <p className="text-xs font-bold text-slate-900">Authorized Signatory</p>
            <p className="text-[10px] text-slate-500">Samaj Kalyan Samiti</p>
          </div>
        </div>
      </div>
    </div>
  );
}
