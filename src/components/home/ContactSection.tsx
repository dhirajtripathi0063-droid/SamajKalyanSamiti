'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  ShieldCheck,
  Heart,
  UserPlus,
  MessageSquare,
  CreditCard,
  Lock,
  ArrowRight,
  Instagram,
  Youtube,
  Facebook,
} from 'lucide-react';
import { defaultSettings } from '@/lib/mockStore';

export default function ContactSection() {
  const [socialLinks, setSocialLinks] = useState(defaultSettings.socialLinks);
  const [formType, setFormType] = useState<'contact' | 'volunteer'>('contact');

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
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [city, setCity] = useState('');
  const [skills, setSkills] = useState('');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: formType,
          name,
          email,
          phone,
          subject: formType === 'contact' ? subject : 'Volunteer Application',
          city: formType === 'volunteer' ? city : undefined,
          skills: formType === 'volunteer' ? skills : undefined,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit form');
      }

      setIsSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setCity('');
      setSkills('');
      setMessage('');
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/70 px-3.5 py-1.5 rounded-full inline-block">
            Connect With Us • संपर्क सूत्र
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Get in Touch or Join as a Volunteer
          </h2>
          <p className="text-slate-600 text-sm">
            Whether you want to organize a local camp, volunteer your time, or verify a donation, our team is at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Contact info & QR */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 space-y-4">
              <h3 className="font-heading font-bold text-lg text-slate-900 border-b pb-2">
                Central Secretariat & Seva Kendra
              </h3>

              <div className="flex items-start gap-3 text-sm text-slate-700">
                <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 font-semibold">Head Office:</strong>
                  <span>Central Seva Kendra, Civil Lines, Lucknow, Uttar Pradesh - 226001</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-700">
                <Phone className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 font-semibold">Toll-Free Helpline:</strong>
                  <span>+91 98765 43210 / +91 522 289410</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-700">
                <Mail className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 font-semibold">Official Email:</strong>
                  <span>contact@samajkalyansamiti.org</span>
                </div>
              </div>

              <div className="pt-2 border-t text-xs text-slate-500 space-y-3">
                <p>Working Hours: Monday to Saturday, 9:00 AM – 6:30 PM</p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 text-xs font-bold transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition-colors"
                  >
                    <Youtube className="w-3.5 h-3.5" />
                    <span>YouTube</span>
                  </a>
                  <a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold transition-colors"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Official Razorpay Online Seva Card */}
            <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-6 rounded-3xl shadow-xl border border-blue-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Razorpay Secured Gateway</span>
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-semibold">
                  80G Auto-Verified
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shrink-0 shadow-lg">
                  <CreditCard className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white leading-tight">Samaaj Kalyaan Samiti</h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Pay instantly via Razorpay using UPI QR, Google Pay, PhonePe, Paytm, Cards, or NetBanking.
                  </p>
                </div>
              </div>

              <a
                href="#razorpay-donate"
                className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Donate Online via Razorpay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
            {/* Form Mode Toggle */}
            <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl mb-6 text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setFormType('contact');
                  setIsSuccess(false);
                }}
                className={`flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all ${
                  formType === 'contact'
                    ? 'bg-white text-orange-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>General Inquiry</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormType('volunteer');
                  setIsSuccess(false);
                }}
                className={`flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all ${
                  formType === 'volunteer'
                    ? 'bg-white text-orange-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>Join As A Volunteer (Sevak)</span>
              </button>
            </div>

            {isSuccess ? (
              <div className="p-8 text-center space-y-3 bg-emerald-50 rounded-2xl border border-emerald-200">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-heading font-bold text-xl text-emerald-900">
                  Thank You for Reaching Out!
                </h3>
                <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                  {formType === 'volunteer'
                    ? 'Your volunteer application has been received. Our Seva coordinator will contact you shortly.'
                    : 'Your message has been received. Our team will get back to you within 24 hours.'}
                </p>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="mt-4 px-6 py-2 bg-emerald-700 text-white rounded-xl text-xs font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                    {errorMessage}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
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
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                {formType === 'contact' ? (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Subject / Topic *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Inquiry about 80G receipt / Organizing local camp"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Your City / District *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Lucknow, Barabanki, Kanpur"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Skills / Area of Interest
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Teaching, Gaushala seva, Medical, IT"
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {formType === 'volunteer' ? 'Why would you like to volunteer with us?' : 'Your Message / Details *'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={
                      formType === 'volunteer'
                        ? 'Tell us about your background, available time, and how you wish to contribute...'
                        : 'Write your query or message here...'
                    }
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isSubmitting
                      ? 'Submitting...'
                      : formType === 'volunteer'
                      ? 'Submit Volunteer Application'
                      : 'Send Message'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
