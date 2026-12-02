'use client';

import React, { useState } from 'react';
import { Bell, CheckCircle2, ArrowRight, ShieldCheck, Mail, Sparkles } from 'lucide-react';

interface RateAlertBarProps {
  stateName?: string;
  stateSlug?: string;
  defaultApy?: number;
  className?: string;
}

export default function RateAlertBar({
  stateName,
  stateSlug = 'all',
  defaultApy = 4.85,
  className = '',
}: RateAlertBarProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          target_apy: defaultApy,
          state_slug: stateSlug,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to subscribe to rate alerts');
      }

      setStatus('success');
      setMessage(data.message || "You're subscribed! We'll alert you the moment top yields move.");
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section className={`w-full ${className}`}>
      <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-900 rounded-3xl p-6 sm:p-10 border border-slate-800 text-white shadow-xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          {/* Left Text */}
          <div className="space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Bell className="w-3.5 h-3.5" />
              <span>Free Rate Tracker</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              {stateName
                ? `Get Notified When ${stateName} Rates Shift`
                : 'Never Miss a High-Yield Rate Hike'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
              When the Federal Reserve moves or online banks update their APYs, we alert subscribers with the highest verified offers. No spam, ever.
            </p>
          </div>

          {/* Right Form */}
          <div className="w-full lg:w-auto shrink-0 min-w-[320px] sm:min-w-[400px]">
            {status === 'success' ? (
              <div className="bg-emerald-950/60 border border-emerald-500/50 rounded-2xl p-5 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm text-emerald-300">You&apos;re Subscribed!</h4>
                <p className="text-xs text-emerald-100/80 leading-relaxed">
                  {message}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-grow">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-800/90 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-navy-950 font-bold text-sm shadow transition-all active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    {status === 'loading' ? (
                      <span>Saving...</span>
                    ) : (
                      <>
                        <span>Get Alerts</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {status === 'error' && (
                  <p className="text-xs text-red-400 font-medium text-center sm:text-left">
                    {message}
                  </p>
                )}

                <div className="flex items-center justify-center lg:justify-start gap-4 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    Zero spam promise
                  </span>
                  <span>&bull;</span>
                  <span>1-click unsubscribe</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
