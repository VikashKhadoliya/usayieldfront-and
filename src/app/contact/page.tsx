'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import { EmeraldSquiggle } from '@/components/TactileWorkbookComponents';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Question',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="w-full min-h-screen bg-[#FAF8F5] pb-20 select-text"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 space-y-12">
        {/* Header */}
        <div className="space-y-4 border-b-2 border-[#0F172A]/10 pb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-2 border-[#0F172A] bg-white text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
            <span className="text-amber-500 font-bold -ml-1 text-[11px]">✨</span>
            <span>READER SUPPORT &amp; INQUIRIES</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
            Contact{' '}
            <span className="relative inline-block">
              USAYield
              <span className="absolute -bottom-1.5 left-0 w-full block">
                <EmeraldSquiggle />
              </span>
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Have a question about a rate listing, bank review, or partnership? Reach out to our editorial and reader support team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <h2 className="text-lg font-black text-[#0F172A]">
                Editorial &amp; Business Inquiries
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                We review all emails and rate correction submissions within 1 to 2 business days.
              </p>
            </div>

            <div className="space-y-3.5 text-xs text-slate-700">
              <div className="flex items-start gap-3 p-4 bg-white rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
                <Mail className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-[#0F172A] block">Editorial Support</span>
                  <a href="mailto:support@usayield.com" className="text-emerald-700 font-black hover:underline">
                    support@usayield.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
                <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-[#0F172A] block">Response Time</span>
                  <span className="font-medium text-slate-600">Monday &ndash; Friday, 9am &ndash; 5pm Eastern Time</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
                <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-[#0F172A] block">Headquarters</span>
                  <span className="font-medium text-slate-600">USAYield Media Group, 1201 N Orange St, Wilmington, DE 19801</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#0F172A] shadow-[5px_5px_0px_#0F172A]">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 border-2 border-[#0F172A] text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black text-[#0F172A]">
                  Message Sent Successfully
                </h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed font-normal">
                  Thank you for contacting USAYield. An editorial researcher will review your note and respond to <strong>{formData.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: 'General Question', message: '' });
                  }}
                  className="mt-4 px-4 py-2 bg-[#0F172A] text-white border-2 border-[#0F172A] rounded-xl text-xs font-black shadow-xs hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="contact-name" className="text-xs font-black uppercase tracking-wider text-[#0F172A]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border-2 border-[#0F172A] rounded-xl text-sm font-black text-[#0F172A] shadow-xs focus:outline-none focus:bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-email" className="text-xs font-black uppercase tracking-wider text-[#0F172A]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border-2 border-[#0F172A] rounded-xl text-sm font-black text-[#0F172A] shadow-xs focus:outline-none focus:bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-subject" className="text-xs font-black uppercase tracking-wider text-[#0F172A]">
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border-2 border-[#0F172A] rounded-xl text-sm font-black text-[#0F172A] shadow-xs focus:outline-none focus:bg-white"
                  >
                    <option>General Question</option>
                    <option>Report a Rate Change</option>
                    <option>Editorial Suggestion</option>
                    <option>Commercial Partnership</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-message" className="text-xs font-black uppercase tracking-wider text-[#0F172A]">
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border-2 border-[#0F172A] rounded-xl text-sm font-black text-[#0F172A] shadow-xs focus:outline-none focus:bg-white"
                  />
                </div>

                {errorMessage && (
                  <div className="text-xs font-black text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-200">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
