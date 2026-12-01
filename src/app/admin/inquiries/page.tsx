'use client';

import React, { useEffect, useState } from 'react';
import { MessageSquare, UserPlus, Mail, Phone, MapPin, CheckCircle, Clock } from 'lucide-react';
import { IInquiry } from '@/types';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<IInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<'ALL' | 'contact' | 'volunteer'>('ALL');

  const fetchInquiries = async () => {
    try {
      const res = await fetch('/api/inquiries');
      const data = await res.json();
      if (data.success) {
        setInquiries(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const filtered =
    filterType === 'ALL'
      ? inquiries
      : inquiries.filter((item) => item.type === filterType);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900">
            Contact Inquiries & Volunteer Applications
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Review messages sent through the website contact form and applications from citizens wishing to volunteer.
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl text-xs font-bold">
          <button
            onClick={() => setFilterType('ALL')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === 'ALL' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            All ({inquiries.length})
          </button>
          <button
            onClick={() => setFilterType('volunteer')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === 'volunteer' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-600'
            }`}
          >
            Volunteers
          </button>
          <button
            onClick={() => setFilterType('contact')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === 'contact' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
            }`}
          >
            Inquiries
          </button>
        </div>
      </div>

      {/* Grid of Inquiries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b pb-2.5">
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    item.type === 'volunteer'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {item.type === 'volunteer' ? <UserPlus className="w-3 h-3" /> : <MessageSquare className="w-3 h-3" />}
                  <span>{item.type === 'volunteer' ? 'Volunteer Sevak Application' : 'General Inquiry'}</span>
                </span>
                <span className="text-[10px] text-slate-400">
                  {new Date(item.createdAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>

              <div className="pt-3 space-y-1">
                <h3 className="font-heading font-bold text-sm text-slate-900">
                  {item.name}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-0.5">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3 text-orange-600" /> {item.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-emerald-600" /> {item.phone}
                  </span>
                  {item.city && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-blue-600" /> {item.city}
                    </span>
                  )}
                </div>

                {item.skills && (
                  <div className="mt-2 text-[11px] bg-slate-50 p-2 rounded-lg border border-slate-100 text-slate-700">
                    <strong>Skills / Interests:</strong> {item.skills}
                  </div>
                )}

                {item.subject && (
                  <p className="text-xs font-semibold text-slate-800 pt-1">
                    Subject: {item.subject}
                  </p>
                )}

                <p className="text-xs text-slate-600 italic bg-slate-50/50 p-3 rounded-xl border border-slate-100 mt-2">
                  &ldquo;{item.message}&rdquo;
                </p>
              </div>
            </div>

            <div className="pt-3 border-t flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold">
                <CheckCircle className="w-3.5 h-3.5" /> Received
              </span>
              <a
                href={`mailto:${item.email}?subject=Response from Samaj Kalyan Samiti regarding your ${item.type}`}
                className="text-xs font-bold text-orange-600 hover:text-orange-700"
              >
                Reply via Email →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
