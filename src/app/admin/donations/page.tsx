'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BadgeDollarSign,
  Search,
  Filter,
  Download,
  PlusCircle,
  CheckCircle,
  XCircle,
  ExternalLink,
  ShieldCheck,
  X,
  FileSpreadsheet,
} from 'lucide-react';
import { IDonation, ICause } from '@/types';

export default function AdminDonationsPage() {
  const [donations, setDonations] = useState<IDonation[]>([]);
  const [causes, setCauses] = useState<ICause[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [causeFilter, setCauseFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [offlineModalOpen, setOfflineModalOpen] = useState(false);
  const [verifyModalDonation, setVerifyModalDonation] = useState<IDonation | null>(null);
  const [verificationNote, setVerificationNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Offline form state
  const [offlineDonor, setOfflineDonor] = useState({
    donorName: '',
    email: '',
    phone: '',
    panNumber: '',
    address: '',
    amount: '',
    causeId: '',
    paymentMethod: 'CASH',
    transactionId: '',
    notes: '',
  });

  const fetchData = async () => {
    try {
      const [donRes, causeRes] = await Promise.all([
        fetch(`/api/donations?status=${statusFilter}&causeId=${causeFilter}&search=${encodeURIComponent(searchQuery)}`),
        fetch('/api/causes'),
      ]);
      const donData = await donRes.json();
      const causeData = await causeRes.json();

      if (donData.success) {
        setDonations(donData.data);
      }
      if (causeData.success) {
        setCauses(causeData.data);
        if (causeData.data.length > 0 && !offlineDonor.causeId) {
          setOfflineDonor((prev) => ({ ...prev, causeId: causeData.data[0].id }));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [statusFilter, causeFilter, searchQuery]);

  const handleUpdateStatus = async (id: string, newStatus: 'VERIFIED' | 'REJECTED') => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/donations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          verifiedBy: 'Admin Secretariat',
          notes: verificationNote,
        }),
      });

      if (res.ok) {
        setVerifyModalDonation(null);
        setVerificationNote('');
        await fetchData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCreateOffline = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const selectedCause = causes.find((c) => c.id === offlineDonor.causeId) || causes[0];
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...offlineDonor,
          amount: Number(offlineDonor.amount),
          causeTitle: selectedCause?.title || 'General Welfare Fund',
          frequency: 'one-time',
        }),
      });

      if (res.ok) {
        setOfflineModalOpen(false);
        setOfflineDonor({
          donorName: '',
          email: '',
          phone: '',
          panNumber: '',
          address: '',
          amount: '',
          causeId: causes[0]?.id || '',
          paymentMethod: 'CASH',
          transactionId: '',
          notes: '',
        });
        await fetchData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExportCSV = () => {
    if (donations.length === 0) return;

    const headers = [
      'Receipt No',
      'Date',
      'Donor Name',
      'Email',
      'Phone',
      'PAN Number',
      'Amount (INR)',
      'Cause',
      'Payment Mode',
      'Transaction Ref / UTR',
      'Status',
    ];

    const rows = donations.map((d) => [
      d.receiptNumber,
      new Date(d.createdAt).toISOString().split('T')[0],
      `"${d.donorName.replace(/"/g, '""')}"`,
      d.email,
      d.phone,
      d.panNumber || '',
      d.amount,
      `"${d.causeTitle.replace(/"/g, '""')}"`,
      d.paymentMethod,
      d.transactionId || '',
      d.status,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Samaj_Kalyan_Samiti_Donations_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900">
            Donation Management & Financial Ledgers
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage online Paytm UPI submissions, verify UTR numbers, generate 80G tax receipts, and record offline contributions.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-sm transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export to CSV</span>
          </button>
          <button
            onClick={() => setOfflineModalOpen(true)}
            className="inline-flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Record Offline Donation</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search by Donor, Receipt, UTR, Phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Filter className="w-3.5 h-3.5" />
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-slate-300 rounded-lg py-1 px-2 text-xs font-semibold bg-white"
            >
              <option value="ALL">All Statuses</option>
              <option value="VERIFIED">VERIFIED</option>
              <option value="PENDING">PENDING</option>
              <option value="REJECTED">REJECTED</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span>Cause:</span>
            <select
              value={causeFilter}
              onChange={(e) => setCauseFilter(e.target.value)}
              className="border border-slate-300 rounded-lg py-1 px-2 text-xs font-semibold bg-white max-w-[160px] truncate"
            >
              <option value="ALL">All Causes</option>
              {causes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Donations Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[11px]">
                <th className="py-3.5 px-4">Receipt No</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Donor Information</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Initiative</th>
                <th className="py-3.5 px-4">Payment & UTR</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {donations.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No donation records found matching criteria.
                  </td>
                </tr>
              ) : (
                donations.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <Link
                        href={`/receipt/${d.receiptNumber}`}
                        target="_blank"
                        className="font-mono font-bold text-orange-600 hover:underline flex items-center gap-1"
                      >
                        <span>{d.receiptNumber}</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                      <span className="text-[10px] text-slate-400 block font-mono">
                        {d.panNumber ? `PAN: ${d.panNumber}` : 'No PAN'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500">
                      {new Date(d.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>

                    <td className="py-3.5 px-4">
                      <strong className="block text-slate-900 font-semibold">{d.donorName}</strong>
                      <span className="text-[11px] text-slate-500 block">{d.email}</span>
                      <span className="text-[11px] text-slate-500 block">{d.phone}</span>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-slate-900 text-sm">
                      ₹{d.amount.toLocaleString('en-IN')}
                    </td>

                    <td className="py-3.5 px-4 text-slate-700 max-w-[150px] truncate" title={d.causeTitle}>
                      {d.causeTitle}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-block bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px] font-bold">
                        {d.paymentMethod}
                      </span>
                      <span className="font-mono text-[11px] text-slate-600 block mt-0.5 truncate max-w-[120px]">
                        {d.transactionId || '—'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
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

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {d.status === 'PENDING' ? (
                          <>
                            <button
                              onClick={() => {
                                setVerifyModalDonation(d);
                                setVerificationNote('');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition-colors"
                            >
                              Verify
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(d.id, 'REJECTED')}
                              className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                              title="Reject Donation"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <Link
                            href={`/receipt/${d.receiptNumber}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-orange-600 bg-slate-100 hover:bg-orange-50 px-2 py-1 rounded transition-colors"
                          >
                            <span>Receipt</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* VERIFICATION MODAL */}
      {verifyModalDonation && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4 border border-slate-100">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-heading font-bold text-base text-slate-900">
                Verify Donation & Issue 80G Receipt
              </h3>
              <button
                onClick={() => setVerifyModalDonation(null)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl text-xs space-y-1.5 border border-slate-200">
              <p>
                Donor: <strong className="text-slate-900">{verifyModalDonation.donorName}</strong>
              </p>
              <p>
                Amount:{' '}
                <strong className="text-emerald-700 text-sm">
                  ₹{verifyModalDonation.amount.toLocaleString('en-IN')}
                </strong>
              </p>
              <p>
                UTR Reference:{' '}
                <strong className="font-mono text-slate-900">
                  {verifyModalDonation.transactionId || 'DIRECT'}
                </strong>
              </p>
              <p>PAN: {verifyModalDonation.panNumber || 'Not provided'}</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Verification Notes / Bank Reconciliation Reference
              </label>
              <input
                type="text"
                placeholder="e.g. Matched with Paytm Merchant settlement on Nov 24"
                value={verificationNote}
                onChange={(e) => setVerificationNote(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => handleUpdateStatus(verifyModalDonation.id, 'REJECTED')}
                disabled={isSubmitting}
                className="flex-1 py-2.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl font-bold text-xs"
              >
                Reject Transaction
              </button>
              <button
                onClick={() => handleUpdateStatus(verifyModalDonation.id, 'VERIFIED')}
                disabled={isSubmitting}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow"
              >
                Approve & Generate 80G
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RECORD OFFLINE DONATION MODAL */}
      {offlineModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 space-y-4 border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-heading font-bold text-base text-slate-900">
                Record Offline Donation (Cash / Cheque / Bank Transfer)
              </h3>
              <button
                onClick={() => setOfflineModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateOffline} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Donor Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Chandra Sharma"
                  value={offlineDonor.donorName}
                  onChange={(e) => setOfflineDonor({ ...offlineDonor, donorName: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="donor@example.com"
                    value={offlineDonor.email}
                    onChange={(e) => setOfflineDonor({ ...offlineDonor, email: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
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
                    value={offlineDonor.phone}
                    onChange={(e) => setOfflineDonor({ ...offlineDonor, phone: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    PAN Card (For 80G Benefit)
                  </label>
                  <input
                    type="text"
                    maxLength={10}
                    placeholder="ABCDE1234F"
                    value={offlineDonor.panNumber}
                    onChange={(e) => setOfflineDonor({ ...offlineDonor, panNumber: e.target.value.toUpperCase() })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs uppercase font-mono focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Amount (INR) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="5100"
                    value={offlineDonor.amount}
                    onChange={(e) => setOfflineDonor({ ...offlineDonor, amount: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-bold focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Initiative / Cause *
                  </label>
                  <select
                    value={offlineDonor.causeId}
                    onChange={(e) => setOfflineDonor({ ...offlineDonor, causeId: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none bg-white"
                  >
                    {causes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Payment Mode
                  </label>
                  <select
                    value={offlineDonor.paymentMethod}
                    onChange={(e) => setOfflineDonor({ ...offlineDonor, paymentMethod: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none bg-white"
                  >
                    <option value="CASH">Cash Deposit</option>
                    <option value="CHEQUE">Cheque / Demand Draft</option>
                    <option value="BANK_TRANSFER">Direct Bank NEFT/RTGS</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cheque No / Bank Reference
                </label>
                <input
                  type="text"
                  placeholder="e.g. Cheque #491024 or Bank Ref"
                  value={offlineDonor.transactionId}
                  onChange={(e) => setOfflineDonor({ ...offlineDonor, transactionId: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-mono focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold text-xs shadow-md transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Recording...' : 'Save & Generate Official Receipt'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
