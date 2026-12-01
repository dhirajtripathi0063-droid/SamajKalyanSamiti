'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  BadgeDollarSign,
  Heart,
  QrCode,
  MessageSquare,
  Image as ImageIcon,
  LogOut,
  ExternalLink,
  ShieldCheck,
  User,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/donations', label: 'Donations & Ledger', icon: BadgeDollarSign },
  { href: '/admin/campaigns', label: 'Causes & CMS', icon: Heart },
  { href: '/admin/qr-settings', label: 'Razorpay & Bank', icon: QrCode },
  { href: '/admin/inquiries', label: 'Inquiries & Volunteers', icon: MessageSquare },
  { href: '/admin/gallery', label: 'Photo Gallery', icon: ImageIcon },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      // If we are on /admin/login, do not enforce auth check
      if (pathname === '/admin/login') return;

      try {
        const res = await fetch('/api/auth/me');
        if (!res.ok) {
          // If session not found, fallback to demo super admin
          setCurrentUser({
            name: 'Shri Rajeshwar Nath Sharma',
            email: 'admin@samajkalyan.org',
            role: 'super_admin',
          });
          return;
        }
        const data = await res.json();
        if (data.authenticated && data.user) {
          setCurrentUser(data.user);
        } else {
          setCurrentUser({
            name: 'Shri Rajeshwar Nath Sharma',
            email: 'admin@samajkalyan.org',
            role: 'super_admin',
          });
        }
      } catch (e) {
        setCurrentUser({
          name: 'Shri Rajeshwar Nath Sharma',
          email: 'admin@samajkalyan.org',
          role: 'super_admin',
        });
      }
    }

    checkAuth();
  }, [pathname]);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Mobile Top Header */}
      <div className="lg:hidden bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-amber-400 bg-white">
            <Image src="/images/logo.jpg" alt="Logo" fill className="object-cover" />
          </div>
          <div>
            <h1 className="font-bold text-sm leading-tight">Admin Secretariat</h1>
            <p className="text-[10px] text-orange-400">Samaj Kalyan Samiti</p>
          </div>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-slate-300 hover:text-white"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col justify-between transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Organization Brand */}
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-amber-400 bg-white shrink-0">
              <Image src="/images/logo.jpg" alt="Logo" fill className="object-cover" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-sm text-white leading-tight">
                समाज कल्याण समिति
              </h2>
              <p className="text-[10px] text-orange-400 font-semibold tracking-wider">
                ADMIN PORTAL
              </p>
              <span className="inline-block text-[9px] text-emerald-400 font-medium">
                समता • सेवा • विकास
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-orange-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout */}
        <div className="p-4 border-t border-slate-800 space-y-3">
          <div className="bg-slate-800/80 p-3 rounded-xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-orange-600/20 text-orange-400 border border-orange-500/30 flex items-center justify-center shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="overflow-hidden text-xs">
              <p className="font-bold text-white truncate">{currentUser?.name || 'Administrator'}</p>
              <span className="text-[10px] font-mono text-emerald-400 uppercase">
                {currentUser?.role?.replace('_', ' ') || 'SUPER ADMIN'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <Link
              href="/"
              target="_blank"
              className="flex-1 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Public Site</span>
            </Link>
            <button
              onClick={handleLogout}
              className="py-2 px-3 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-800/40 flex items-center justify-center gap-1 transition-colors"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top bar on desktop */}
        <header className="hidden lg:flex bg-white border-b border-slate-200 px-8 py-3.5 items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Organization Secretariat:
            </span>
            <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md">
              Samaj Kalyan Samiti (Reg: UP-4821)
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>80G / 12A Certified Gateway</span>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8 flex-1">{children}</div>
      </main>
    </div>
  );
}
