'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  Menu,
  X,
  ShieldCheck,
  PhoneCall,
  ArrowRight,
  Instagram,
  Youtube,
  Facebook,
} from 'lucide-react';
import { defaultSettings } from '@/lib/mockStore';

interface NavbarProps {
  onOpenDonate?: (causeId?: string) => void;
}

export default function Navbar({ onOpenDonate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [socialLinks, setSocialLinks] = useState(defaultSettings.socialLinks);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data?.socialLinks) {
          setSocialLinks((prev) => ({ ...prev, ...data.data.socialLinks }));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {/* Top Notification / Tax Exemption Bar */}
      <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-emerald-700 text-white text-xs font-medium py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center">
            <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> 80G Certified
            </span>
            <span>All donations are 50% Tax Exempt under Section 80G of Income Tax Act.</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-normal">
            <span className="hidden md:inline">Darpan ID: UP/2021/0284918</span>
            <a href="tel:+919876543210" className="flex items-center gap-1 hover:underline">
              <PhoneCall className="w-3 h-3" /> Helpline: +91 98765 43210
            </a>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-white/25">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-amber-200 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-amber-200 transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-amber-200 transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5'
            : 'bg-white shadow-sm py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Emblem Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-amber-500 shadow-sm transition-transform duration-300 group-hover:scale-105 bg-white">
              <Image
                src="/images/logo.jpg"
                alt="Samaj Kalyan Samiti Emblem"
                fill
                sizes="56px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold font-heading text-slate-900 tracking-tight leading-tight group-hover:text-orange-600 transition-colors">
                समाज कल्याण समिति
              </span>
              <span className="text-xs sm:text-sm font-semibold text-orange-600 tracking-wide font-sans">
                SAMAJ KALYAN SAMITI
              </span>
              <span className="text-[10px] sm:text-xs text-emerald-700 font-medium tracking-wider">
                समता • सेवा • विकास
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
            <Link href="/#initiatives" className="hover:text-orange-600 transition-colors">
              Our Causes
            </Link>
            <Link href="/#impact" className="hover:text-orange-600 transition-colors">
              Impact
            </Link>
            <Link href="/#stories" className="hover:text-orange-600 transition-colors">
              Stories of Hope
            </Link>
            <Link href="/#transparency" className="hover:text-orange-600 transition-colors">
              80G & Trust
            </Link>
            <Link href="/#gallery" className="hover:text-orange-600 transition-colors">
              Gallery
            </Link>
            <Link href="/#contact" className="hover:text-orange-600 transition-colors">
              Contact
            </Link>
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <Link
                href="/login"
                className="text-xs font-semibold text-slate-700 hover:text-orange-600 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="text-xs font-bold text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg border border-orange-200 transition-colors"
              >
                Register
              </Link>
            </div>
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenDonate && onOpenDonate()}
              className="relative inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 group"
            >
              <Heart className="w-4 h-4 fill-white animate-pulse" />
              <span>Donate Now / दान करें</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenDonate && onOpenDonate()}
              className="inline-flex sm:hidden items-center gap-1.5 bg-orange-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow"
            >
              <Heart className="w-3.5 h-3.5 fill-white" /> Donate
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-orange-600 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-3 text-base font-medium text-slate-800">
              <Link
                href="/#initiatives"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded hover:bg-orange-50 hover:text-orange-600"
              >
                Our Causes & Initiatives
              </Link>
              <Link
                href="/#impact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded hover:bg-orange-50 hover:text-orange-600"
              >
                Impact & Reach
              </Link>
              <Link
                href="/#stories"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded hover:bg-orange-50 hover:text-orange-600"
              >
                Stories of Hope
              </Link>
              <Link
                href="/#transparency"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded hover:bg-orange-50 hover:text-orange-600"
              >
                80G Tax Exemption & Trust
              </Link>
              <Link
                href="/#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded hover:bg-orange-50 hover:text-orange-600"
              >
                Photo Gallery
              </Link>
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded hover:bg-orange-50 hover:text-orange-600"
              >
                Contact & Volunteer
              </Link>
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 text-slate-800 text-center text-xs font-bold hover:bg-slate-200 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-orange-50 text-orange-700 text-center text-xs font-bold border border-orange-200 hover:bg-orange-100 transition-colors"
                >
                  Register
                </Link>
              </div>

              <div className="flex items-center justify-center gap-4 pt-2 border-t border-slate-100">
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-pink-600"
                >
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
                <a
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-600"
                >
                  <Youtube className="w-4 h-4" /> YouTube
                </a>
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600"
                >
                  <Facebook className="w-4 h-4" /> Facebook
                </a>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenDonate) onOpenDonate();
                }}
                className="mt-2 w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md"
              >
                <Heart className="w-5 h-5 fill-white" />
                <span>Make a Donation Now</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
