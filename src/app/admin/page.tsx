'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BadgeDollarSign,
  Clock,
  Heart,
  Users,
  ShieldCheck,
  CheckCircle,
  XCircle,
  ArrowRight,
  ExternalLink,
  PlusCircle,
  QrCode,
  FileSpreadsheet,
} from 'lucide-react';
import { IDonation, ICause } from '@/types';

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<any>(null);
  const [recentDonations, setRecentDonations] = useState<IDonation[]>([]);
  const [loading, setLoading] = useState(true);

  // Quick verify/reject
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, donRes] = await Promise.all([
        fetch('/api/stats'),
        fetch('/api/donations'),
      ]);
      const statsData = await statsRes.json();
      const donData = await donRes.json();

      if (statsData.success) {
        setStats(statsData.stats);
      }
      if (donData.success) {
        setRecentDonations(donData.data.slice(0, 6));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: 'VERIFIED' | 'REJECTED') => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/donations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, verifiedBy: 'Admin Secretariat' }),
      });
      if (res.ok) {
        await fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-semibold text-slate-600">Loading Secretariat Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900">
            Organization Overview & Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time monitoring of UPI donations, 80G tax receipts, and ongoing welfare initiatives.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/donations"
            className="inline-flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Manage Donations</span>
          </Link>
          <Link
            href="/admin/qr-settings"
            className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition-all"
          >
            <QrCode className="w-4 h-4 text-orange-600" />
            <span>Gateway & Bank Settings</span>
          </Link>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Verified */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Total Verified Funds
            </span>
            <span className="text-2xl font-black font-heading text-slate-900 block mt-1">
              ₹{(stats?.totalRaised || 0).toLocaleString('en-IN')}
            </span>
            <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Tax Exempt (80G)
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <BadgeDollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Pending Verifications */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Pending Verifications
            </span>
            <span className="text-2xl font-black font-heading text-amber-600 block mt-1">
              {stats?.pendingCount || 0}
            </span>
            <span className="text-[11px] text-amber-700 font-medium block mt-1">
              Worth ₹{(stats?.pendingAmount || 0).toLocaleString('en-IN')}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Total Donors */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Registered Donors
            </span>
            <span className="text-2xl font-black font-heading text-slate-900 block mt-1">
              {stats?.totalDonors || 0}
            </span>
            <span className="text-[11px] text-slate-500 font-medium block mt-1">
              Across all initiatives
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Active Initiatives */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Active Welfare Causes
            </span>
            <span className="text-2xl font-black font-heading text-slate-900 block mt-1">
              {stats?.causeStats?.length || 5}
            </span>
            <span className="text-[11px] text-orange-600 font-medium block mt-1">
              Gaushala, Education, Health
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
            <Heart className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Transactions & Cause Funding Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Recent Transactions & UTR Verification */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="font-heading font-bold text-base text-slate-900">
                Recent Donations & UTR Submissions
              </h2>
              <p className="text-xs text-slate-500">
                Monitor Razorpay auto-verified transactions and bank transfer references.
              </p>
            </div>
            <Link
              href="/admin/donations"
              className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 uppercase font-semibold">
                  <th className="pb-3">Receipt / Date</th>
                  <th className="pb-3">Donor</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Cause</th>
                  <th className="pb-3">UTR / Ref</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentDonations.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3">
                      <Link
                        href={`/receipt/${d.receiptNumber}`}
                        target="_blank"
                        className="font-mono font-bold text-orange-600 hover:underline flex items-center gap-1"
                      >
                        <span>{d.receiptNumber}</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                      <span className="text-[10px] text-slate-400 block">
                        {new Date(d.createdAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                        })}
                      </span>
                    </td>
                    <td className="py-3">
                      <strong className="block text-slate-900">{d.donorName}</strong>
                      <span className="text-[11px] text-slate-500">{d.phone}</span>
                    </td>
                    <td className="py-3 font-bold text-slate-900">
                      ₹{d.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 text-slate-600 max-w-[130px] truncate" title={d.causeTitle}>
                      {d.causeTitle}
                    </td>
                    <td className="py-3 font-mono text-[11px] text-slate-700">
                      {d.transactionId || 'UPI Direct'}
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          d.status === 'VERIFIED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : d.status === 'PENDING'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      {d.status === 'PENDING' ? (
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleUpdateStatus(d.id, 'VERIFIED')}
                            disabled={actionLoading === d.id}
                            className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold"
                            title="Verify and Approve"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(d.id, 'REJECTED')}
                            disabled={actionLoading === d.id}
                            className="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 font-bold"
                            title="Reject"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <Link
                          href={`/receipt/${d.receiptNumber}`}
                          target="_blank"
                          className="text-[11px] font-semibold text-slate-500 hover:text-slate-900"
                        >
                          View 80G
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Cause Funding Progress & Razorpay Gateway Quick Card */}
        <div className="lg:col-span-4 space-y-6">
          {/* Active Gateway Card */}
          <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                Razorpay Payment Gateway
              </span>
              <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                Active
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 bg-white rounded-xl p-1 shrink-0 overflow-hidden">
                <Image src="/images/logo.jpg" alt="Samaj Kalyan Samiti" fill className="object-cover" />
              </div>
              <div className="text-xs space-y-0.5">
                <p className="font-bold text-white">Samaaj Kalyaan Samiti</p>
                <p className="text-[11px] text-emerald-400 font-semibold">UPI • Cards • NetBanking</p>
                <p className="text-[10px] text-slate-400">Settlement: Axis Bank • 92102004819284</p>
              </div>
            </div>
          </div>

          {/* Causes Progress */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-heading font-bold text-sm text-slate-900">
                Cause Funding Targets
              </h3>
              <Link href="/admin/campaigns" className="text-[11px] font-bold text-orange-600 hover:underline">
                Manage
              </Link>
            </div>

            <div className="space-y-3.5">
              {(stats?.causeStats || []).map((c: any) => (
                <div key={c.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-800 truncate max-w-[180px]">
                      {c.title}
                    </span>
                    <strong className="text-orange-600 font-bold">{c.percentage}%</strong>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-orange-500 h-full rounded-full transition-all duration-700"
                      style={{ width: `${c.percentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>₹{c.raised.toLocaleString('en-IN')} raised</span>
                    <span>Target: ₹{c.target.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
