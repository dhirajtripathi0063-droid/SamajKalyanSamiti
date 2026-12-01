'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Heart, PlusCircle, CheckCircle, X, ExternalLink, Target } from 'lucide-react';
import { ICause } from '@/types';

export default function AdminCampaignsPage() {
  const [causes, setCauses] = useState<ICause[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form state
  const [newCause, setNewCause] = useState({
    title: '',
    category: 'education',
    shortDescription: '',
    fullDescription: '',
    targetAmount: '',
    imageUrl: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&q=80&w=1000',
    isFeatured: true,
  });

  const fetchCauses = async () => {
    try {
      const res = await fetch('/api/causes');
      const data = await res.json();
      if (data.success) {
        setCauses(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCauses();
  }, []);

  const handleCreateCause = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/causes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newCause,
          targetAmount: Number(newCause.targetAmount),
        }),
      });

      if (res.ok) {
        setModalOpen(false);
        setNewCause({
          title: '',
          category: 'education',
          shortDescription: '',
          fullDescription: '',
          targetAmount: '',
          imageUrl: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&q=80&w=1000',
          isFeatured: true,
        });
        await fetchCauses();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900">
            Welfare Causes & CMS Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your organization's campaigns, funding targets, photography, and key impact milestones.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Initiative</span>
        </button>
      </div>

      {/* Grid of Causes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {causes.map((c) => {
          const percent = Math.min(100, Math.round((c.raisedAmount / c.targetAmount) * 100));
          return (
            <div
              key={c.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full">
                  <Image src={c.imageUrl} alt={c.title} fill className="object-cover" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-800 uppercase">
                    {c.category}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-heading font-bold text-base text-slate-900 line-clamp-1">
                    {c.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {c.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 space-y-3">
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-orange-500 h-full rounded-full transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Raised</span>
                    <strong className="text-slate-900">₹{c.raisedAmount.toLocaleString('en-IN')}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">Target</span>
                    <strong className="text-slate-700">₹{c.targetAmount.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t text-[11px] text-slate-500">
                  <span>{c.donorsCount} Donors</span>
                  <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                    Active
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CREATE MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 space-y-4 border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-heading font-bold text-base text-slate-900">
                Create New Welfare Campaign
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCause} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Initiative Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Winter Fodder Seva for Rescued Cows"
                  value={newCause.title}
                  onChange={(e) => setNewCause({ ...newCause, title: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={newCause.category}
                    onChange={(e) => setNewCause({ ...newCause, category: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none bg-white"
                  >
                    <option value="cow_protection">गौ सेवा (Cow Protection)</option>
                    <option value="education">शिक्षा (Education)</option>
                    <option value="healthcare">चिकित्सा (Healthcare)</option>
                    <option value="women_empowerment">स्वावलम्बन (Women)</option>
                    <option value="rural_welfare">अन्नपूर्णा (Food Relief)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Target Funding (INR) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="1500000"
                    value={newCause.targetAmount}
                    onChange={(e) => setNewCause({ ...newCause, targetAmount: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-xs font-bold focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cover Image URL
                </label>
                <input
                  type="url"
                  required
                  value={newCause.imageUrl}
                  onChange={(e) => setNewCause({ ...newCause, imageUrl: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Short Impact Description *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Summary shown on cards..."
                  value={newCause.shortDescription}
                  onChange={(e) => setNewCause({ ...newCause, shortDescription: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Detailed Story & Utilization
                </label>
                <textarea
                  rows={3}
                  placeholder="Elaborate on how donations are deployed..."
                  value={newCause.fullDescription}
                  onChange={(e) => setNewCause({ ...newCause, fullDescription: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold text-xs shadow-md transition-all disabled:opacity-50"
              >
                {saving ? 'Publishing Initiative...' : 'Publish Initiative to Public Site'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
