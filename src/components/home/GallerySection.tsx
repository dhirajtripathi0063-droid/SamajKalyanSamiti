'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { initialGallery } from '@/lib/mockStore';
import { X, ZoomIn, Heart, Calendar, MapPin, Tag } from 'lucide-react';

interface GallerySectionProps {
  onOpenDonateModal?: (causeId?: string) => void;
}

const CATEGORIES = [
  { id: 'ALL', label: 'All Photos' },
  { id: 'cow_protection', label: 'गौ सेवा (Gaushala)' },
  { id: 'education', label: 'शिक्षा (Education)' },
  { id: 'healthcare', label: 'स्वास्थ्य (Healthcare)' },
  { id: 'rural_welfare', label: 'अन्नपूर्णा व स्वावलम्बन' },
];

export default function GallerySection({ onOpenDonateModal }: GallerySectionProps) {
  const [gallery, setGallery] = useState(initialGallery);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedImage, setSelectedImage] = useState<any>(null);

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setGallery(data.data);
        }
      })
      .catch(() => {});
  }, []);

  const filteredGallery =
    activeCategory === 'ALL'
      ? gallery
      : gallery.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/70 px-3.5 py-1.5 rounded-full inline-block">
            Moments of Seva & Ground Dedication
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Photo Gallery from Ground Zero
          </h2>
          <p className="text-slate-600 text-sm">
            Click on any photo to inspect full details from our Gaushalas, free community schools, hospital langars, and health camps.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat.id
                  ? 'bg-orange-600 text-white shadow-md scale-105'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredGallery.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedImage(item)}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 group cursor-pointer"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-3 bg-white/90 rounded-full text-orange-600 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <ZoomIn className="w-5 h-5" />
                    </span>
                  </div>
                  <div className="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
                    {item.date}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-heading font-bold text-sm text-slate-900 mb-1 group-hover:text-orange-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* INTERACTIVE LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl border border-slate-200"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-3.5 right-3.5 z-10 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-colors"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-80 sm:h-96 w-full">
                <Image
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wider flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" /> {selectedImage.category}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {selectedImage.date}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-slate-900 leading-tight">
                  {selectedImage.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {selectedImage.description}
                </p>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-emerald-700 font-semibold">
                    Samaj Kalyan Samiti Seva Mission
                  </span>
                  {onOpenDonateModal && (
                    <button
                      onClick={() => {
                        const causeId = selectedImage.category === 'cow_protection' ? 'cause-1' : 'cause-2';
                        setSelectedImage(null);
                        onOpenDonateModal(causeId);
                      }}
                      className="px-5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow"
                    >
                      <Heart className="w-3.5 h-3.5 fill-white" />
                      <span>Support This Seva</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
