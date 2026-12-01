import React from 'react';
import { ShieldCheck, FileText, CheckCircle2, Award, PieChart, Download } from 'lucide-react';

export default function TransparencySection() {
  return (
    <section id="transparency" className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100/70 px-3.5 py-1.5 rounded-full inline-block">
            Governance & Transparency
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Your Trust is Our Greatest Strength
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Samaj Kalyan Samiti adheres to the highest standards of financial discipline, annual external audits, and statutory compliance under Indian laws.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Card 1 */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 hover:border-emerald-300 transition-all">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900 mb-1">
              80G Tax Exemption
            </h3>
            <p className="text-xs text-slate-600 mb-3 leading-relaxed">
              50% deduction on your taxable income under Section 80G of Income Tax Act 1961.
            </p>
            <div className="bg-white p-2 rounded-lg border border-slate-200 text-[11px] font-mono text-slate-700">
              CIT(E)/80G/2021-22/A/10492
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 hover:border-orange-300 transition-all">
            <div className="w-12 h-12 bg-orange-100 text-orange-700 rounded-xl flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900 mb-1">
              Section 12A Certified
            </h3>
            <p className="text-xs text-slate-600 mb-3 leading-relaxed">
              Formally registered as an irrevocable Charitable Trust working exclusively for public welfare.
            </p>
            <div className="bg-white p-2 rounded-lg border border-slate-200 text-[11px] font-mono text-slate-700">
              CIT(E)/12A/2021-22/A/09214
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 hover:border-blue-300 transition-all">
            <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900 mb-1">
              NITI Aayog Darpan
            </h3>
            <p className="text-xs text-slate-600 mb-3 leading-relaxed">
              Registered on the Government of India portal for recognized, verified non-profit bodies.
            </p>
            <div className="bg-white p-2 rounded-lg border border-slate-200 text-[11px] font-mono text-slate-700">
              Darpan UID: UP/2021/0284918
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 hover:border-amber-300 transition-all">
            <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-4">
              <PieChart className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900 mb-1">
              92% Direct Program Spend
            </h3>
            <p className="text-xs text-slate-600 mb-3 leading-relaxed">
              92 paise of every rupee donated directly funds fodder, medical care, education, and meals.
            </p>
            <div className="bg-white p-2 rounded-lg border border-slate-200 text-[11px] font-semibold text-emerald-700">
              Top Tier Efficiency Standard
            </div>
          </div>
        </div>

        {/* Audited Financials Box */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
              Annual Audited Financial Statements & Reports
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              We publish our independent chartered accountants audit reports every fiscal year. Full transparency in every rupee utilized.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-5 py-3 rounded-xl font-bold text-xs shadow transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Request Audited Report</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
