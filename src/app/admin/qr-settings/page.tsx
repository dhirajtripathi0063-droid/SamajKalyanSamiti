'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  QrCode,
  Building2,
  ShieldCheck,
  Save,
  CheckCircle,
  Copy,
  Check,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { IOrganizationSettings } from '@/types';

export default function AdminQrSettingsPage() {
  const [settings, setSettings] = useState<IOrganizationSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [rzpCheck, setRzpCheck] = useState<{
    checking: boolean;
    mode?: string;
    keyIdPrefix?: string | null;
    authenticated?: boolean | null;
    verifyError?: string | null;
  }>({ checking: false });

  const checkRazorpayAuth = async () => {
    setRzpCheck((prev) => ({ ...prev, checking: true }));
    try {
      const res = await fetch('/api/razorpay/status?verify=true');
      const data = await res.json();
      setRzpCheck({
        checking: false,
        mode: data.mode,
        keyIdPrefix: data.keyIdPrefix,
        authenticated: data.authenticated,
        verifyError: data.verifyError,
      });
    } catch (e: any) {
      setRzpCheck({
        checking: false,
        authenticated: false,
        verifyError: e?.message || 'Failed to reach verification endpoint',
      });
    }
  };

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch('/api/settings');
        const data = await res.json();
        if (data.success && data.data) {
          setSettings(data.data);
        }
      } catch (err) {
        setErrorMsg('Failed to fetch settings');
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
    checkRazorpayAuth();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setSuccessMsg('Payment QR & Organization Details saved successfully!');
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        throw new Error('Failed to update settings');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error saving settings');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyUPI = () => {
    if (settings?.upiId) {
      navigator.clipboard.writeText(settings.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-semibold text-slate-600">Loading Payment Settings...</p>
      </div>
    );
  }

  if (!settings) return null;

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold font-heading text-slate-900">
          Razorpay Gateway & Banking Configuration
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          View Razorpay integration status, direct settlement bank accounts, and statutory 80G credentials.
        </p>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Active Razorpay Gateway Card */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-center space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-heading font-bold text-sm text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-600" />
                <span>Razorpay Payment Gateway</span>
              </h3>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                UPI • Cards • NetBanking
              </span>
            </div>

            <div className="inline-block p-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 rounded-2xl shadow-md w-full space-y-3">
              <div className="relative w-16 h-16 mx-auto rounded-full overflow-hidden border-2 border-amber-400 bg-white">
                <Image
                  src="/images/logo.jpg"
                  alt="Samaj Kalyan Samiti Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <p className="font-bold text-sm text-white">Samaaj Kalyaan Samiti</p>
                <p className="text-[11px] text-amber-300 mt-0.5">
                  Dynamic UPI QR, GPay, PhonePe, Paytm, Cards & NetBanking
                </p>
              </div>
              <div className="text-[11px] bg-white/10 rounded-xl p-2.5 text-left font-mono text-slate-200 space-y-1">
                <p>Mode: {rzpCheck.mode || 'checking...'}</p>
                <p>Key ID: {rzpCheck.keyIdPrefix || 'Not configured'}</p>
                <p
                  className={
                    rzpCheck.authenticated === true
                      ? 'text-emerald-300 font-bold'
                      : rzpCheck.authenticated === false
                      ? 'text-red-300 font-bold'
                      : 'text-amber-200'
                  }
                >
                  Auth:{' '}
                  {rzpCheck.checking
                    ? 'Testing...'
                    : rzpCheck.authenticated === true
                    ? 'Verified & Active'
                    : rzpCheck.authenticated === false
                    ? `Failed (${rzpCheck.verifyError || '401'})`
                    : 'Not verified'}
                </p>
              </div>
              <button
                type="button"
                onClick={checkRazorpayAuth}
                disabled={rzpCheck.checking}
                className="w-full py-2 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${rzpCheck.checking ? 'animate-spin' : ''}`} />
                <span>{rzpCheck.checking ? 'Testing Razorpay API...' : 'Verify Razorpay API Connection'}</span>
              </button>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-left space-y-1">
              <p className="text-slate-500 text-[11px]">Fallback UPI VPA:</p>
              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-emerald-700 text-xs break-all">{settings.upiId}</span>
                <button
                  type="button"
                  onClick={handleCopyUPI}
                  className="p-1 hover:bg-slate-200 rounded text-slate-600 shrink-0 ml-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="text-[11px] text-slate-500">
              *Razorpay settlements deposit directly into the organization&apos;s verified Axis Bank account.
            </div>
          </div>

          {/* Right Column: Editable Gateway & Banking Fields */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* UPI Settings */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="font-heading font-bold text-sm text-slate-900 border-b pb-2 flex items-center gap-2">
                <QrCode className="w-4 h-4 text-orange-600" />
                <span>UPI Merchant Identifier</span>
              </h3>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Primary UPI ID (VPA) *
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.upiId}
                    onChange={(e) => setSettings({ ...settings, upiId: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-mono font-bold text-emerald-700 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    Displays in the donation checkout modal and intent links.
                  </span>
                </div>
              </div>
            </div>

            {/* Bank Transfer Details */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="font-heading font-bold text-sm text-slate-900 border-b pb-2 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-600" />
                <span>Direct Bank Transfer Details (NEFT / RTGS)</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Beneficiary Account Name
                  </label>
                  <input
                    type="text"
                    value={settings.bankDetails.accountName}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        bankDetails: { ...settings.bankDetails, accountName: e.target.value },
                      })
                    }
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={settings.bankDetails.bankName}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        bankDetails: { ...settings.bankDetails, bankName: e.target.value },
                      })
                    }
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Account Number
                  </label>
                  <input
                    type="text"
                    value={settings.bankDetails.accountNumber}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        bankDetails: { ...settings.bankDetails, accountNumber: e.target.value },
                      })
                    }
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-mono font-bold focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    IFSC Code
                  </label>
                  <input
                    type="text"
                    value={settings.bankDetails.ifscCode}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        bankDetails: { ...settings.bankDetails, ifscCode: e.target.value.toUpperCase() },
                      })
                    }
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-mono uppercase focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Bank Branch Location
                </label>
                <input
                  type="text"
                  value={settings.bankDetails.branch}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      bankDetails: { ...settings.bankDetails, branch: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Statutory Registrations */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="font-heading font-bold text-sm text-slate-900 border-b pb-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-600" />
                <span>Statutory 80G & 12A Registrations</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Section 80G Approval Number
                  </label>
                  <input
                    type="text"
                    value={settings.taxExemption80G}
                    onChange={(e) => setSettings({ ...settings, taxExemption80G: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-mono focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    NITI Aayog Darpan UID
                  </label>
                  <input
                    type="text"
                    value={settings.darpanId}
                    onChange={(e) => setSettings({ ...settings, darpanId: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-mono focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="font-heading font-bold text-sm text-slate-900 border-b pb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-orange-600" />
                <span>Official Social Media Links</span>
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={settings.socialLinks?.instagram || ''}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        socialLinks: { ...settings.socialLinks, instagram: e.target.value },
                      })
                    }
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    YouTube Channel URL
                  </label>
                  <input
                    type="url"
                    value={settings.socialLinks?.youtube || ''}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        socialLinks: { ...settings.socialLinks, youtube: e.target.value },
                      })
                    }
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Facebook Page URL
                  </label>
                  <input
                    type="url"
                    value={settings.socialLinks?.facebook || ''}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        socialLinks: { ...settings.socialLinks, facebook: e.target.value },
                      })
                    }
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Updating Gateway Settings...' : 'Save Configuration'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
