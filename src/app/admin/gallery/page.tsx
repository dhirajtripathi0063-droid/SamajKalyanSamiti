'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Image as ImageIcon, PlusCircle, X } from 'lucide-react';
import { initialGallery } from '@/lib/mockStore';

export default function AdminGalleryPage() {
  const [gallery, setGallery] = useState(initialGallery);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newItem, setNewItem] = useState({
    title: '',
    category: 'education' as any,
    imageUrl: '',
    description: '',
    date: 'Nov 2024',
  });

  const fetchGallery = async () => {
    try {
      const res = await fetch('/api/gallery');
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setGallery(data.data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title || !newItem.imageUrl) return;

    setSaving(true);
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });

      if (res.ok) {
        await fetchGallery();
        setModalOpen(false);
        setNewItem({
          title: '',
          category: 'education',
          imageUrl: '',
          description: '',
          date: 'Nov 2024',
        });
      }
    } catch (e) {
      console.error(e);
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
            Photo Gallery & Ground Media Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage media showcases displaying ground-level activities for donors and public transparency.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Media Photo</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden group"
          >
            <div className="relative h-48 w-full">
              <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
              <div className="absolute top-2.5 right-2.5 bg-black/60 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                {item.date}
              </div>
            </div>
            <div className="p-4 space-y-1">
              <h3 className="font-heading font-bold text-xs text-slate-900 truncate">
                {item.title}
              </h3>
              <p className="text-[11px] text-slate-500 line-clamp-2">
                {item.description}
              </p>
              <div className="pt-2 text-[10px] font-bold uppercase text-orange-600 tracking-wider">
                Category: {item.category}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADD PHOTO MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4 border border-slate-100">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-heading font-bold text-base text-slate-900">
                Add Photo to Gallery
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Photo Title / Event *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Free Eye Screening Camp"
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Category *
                </label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value as any })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none bg-white"
                >
                  <option value="cow_protection">गौ सेवा (Gaushala)</option>
                  <option value="education">शिक्षा (Education)</option>
                  <option value="healthcare">चिकित्सा (Healthcare)</option>
                  <option value="rural_welfare">अन्नपूर्णा व स्वावलम्बन</option>
                  <option value="events">विशेष कार्यक्रम (Events)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Image URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={newItem.imageUrl}
                  onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Brief note about the picture..."
                  value={newItem.description}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold text-xs shadow transition-all"
              >
                Save Photo
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
