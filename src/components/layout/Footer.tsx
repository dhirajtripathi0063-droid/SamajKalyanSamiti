import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  QrCode,
  Building2,
  Lock,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Identity & Motto */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-amber-400 bg-white">
                <Image
                  src="/images/logo.jpg"
                  alt="Samaj Kalyan Samiti Official Emblem"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-heading font-bold text-white text-lg leading-tight">
                  समाज कल्याण समिति
                </h3>
                <p className="text-xs text-orange-400 font-semibold tracking-wider">
                  SAMAJ KALYAN SAMITI
                </p>
                <p className="text-[11px] text-emerald-400 font-medium">
                  समता • सेवा • विकास
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Committed to holistic social welfare, cow protection (Gaushala), child education,
              accessible healthcare, women livelihood, and cultural preservation across Uttar Pradesh and rural India.
            </p>
            <div className="flex items-center gap-2 text-xs bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                Reg. No: <strong>SKS/REG/1998/UP-4821</strong>
                <br />
                NITI Aayog Darpan UID: <strong>UP/2021/0284918</strong>
              </span>
            </div>
          </div>

          {/* Col 2: Key Initiatives */}
          <div className="space-y-3">
            <h4 className="text-white font-heading font-semibold text-base border-l-2 border-orange-500 pl-2.5">
              Core Initiatives
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/#initiatives" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Shri Krishna Gaushala & Fodder Seva
                </Link>
              </li>
              <li>
                <Link href="/#initiatives" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Shiksha Setu Child Education
                </Link>
              </li>
              <li>
                <Link href="/#initiatives" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Arogya Seva & Free Eye Camps
                </Link>
              </li>
              <li>
                <Link href="/#initiatives" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Swavalamban Women Self-Help
                </Link>
              </li>
              <li>
                <Link href="/#initiatives" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Daily Annapurna Langar
                </Link>
              </li>
              <li>
                <Link href="/#transparency" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  80G Tax Exemption Certificate
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Bank Details for NEFT/RTGS */}
          <div className="space-y-3">
            <h4 className="text-white font-heading font-semibold text-base border-l-2 border-emerald-500 pl-2.5 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-400" /> Bank Transfer (NEFT/IMPS)
            </h4>
            <div className="bg-slate-800/90 p-3.5 rounded-xl text-xs space-y-1.5 border border-slate-700 text-slate-300">
              <p>
                <span className="text-slate-400">Account Name:</span>{' '}
                <strong className="text-white">SAMAJ KALYAN SAMITI</strong>
              </p>
              <p>
                <span className="text-slate-400">Bank:</span> Axis Bank Ltd.
              </p>
              <p>
                <span className="text-slate-400">A/C Number:</span>{' '}
                <strong className="text-emerald-400 tracking-wider font-mono">
                  92102004819284
                </strong>
              </p>
              <p>
                <span className="text-slate-400">IFSC Code:</span>{' '}
                <strong className="text-white font-mono">UTIB0000492</strong>
              </p>
              <p>
                <span className="text-slate-400">Branch:</span> Civil Lines, Lucknow
              </p>
            </div>
            <p className="text-[11px] text-slate-400">
              *Please share your transaction UTR via our portal to receive your instant 80G tax receipt.
            </p>
          </div>

          {/* Col 4: Official Paytm UPI Donation */}
          <div className="space-y-3">
            <h4 className="text-white font-heading font-semibold text-base border-l-2 border-amber-500 pl-2.5 flex items-center gap-2">
              <QrCode className="w-4 h-4 text-amber-400" /> Scan to Donate via UPI
            </h4>
            <div className="bg-white p-3.5 rounded-2xl flex items-center gap-3.5 shadow-lg max-w-[280px] border border-slate-200">
              <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden">
                <Image
                  src="/images/paytm-qr.jpg"
                  alt="Official Paytm UPI QR Code"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="text-xs text-slate-800 leading-tight">
                <span className="font-bold block text-blue-900">Paytm • UPI</span>
                <span className="font-semibold block text-slate-900">Samaaj Kalyaan Samiti</span>
                <span className="font-mono text-[10px] text-emerald-700 break-all block mt-1">
                  samaajkalyaansamiti@ptaxis
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-orange-400" /> contact@samajkalyansamiti.org
            </p>
            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-orange-400" /> Civil Lines, Lucknow, UP - 226001
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Samaj Kalyan Samiti. All rights reserved. Registered Indian NGO.</p>
          <div className="flex items-center gap-5">
            <Link href="/#transparency" className="hover:text-slate-300">
              Tax Exemption (80G)
            </Link>
            <Link href="/#contact" className="hover:text-slate-300">
              Volunteer
            </Link>
            <Link href="/login" className="hover:text-slate-300">
              Sign In
            </Link>
            <Link href="/register" className="hover:text-orange-400 font-semibold">
              Register
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
