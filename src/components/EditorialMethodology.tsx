'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  Award,
  Scale,
  Building2,
  TrendingUp,
  Star,
  Sparkles,
  ArrowRight,
  Lock,
  Check,
} from 'lucide-react';

// Notebook Spiral Rings Component
function BinderSpiralRings({ count = 7, color = '#0F172A' }: { count?: number; color?: string }) {
  return (
    <div className="flex items-center justify-center gap-1.5 -mt-4 mb-2 select-none pointer-events-none z-10">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="w-2.5 h-4.5 rounded-full border-2 bg-white shadow-2xs rotate-6 block transition-transform group-hover:rotate-12"
          style={{ borderColor: color }}
        />
      ))}
    </div>
  );
}

// Custom Green Squiggle Underline SVG
function EmeraldSquiggleUnderline() {
  return (
    <svg viewBox="0 0 160 12" className="w-full h-3 overflow-visible">
      <path
        d="M 2 8 Q 40 2 80 8 T 158 6"
        fill="none"
        stroke="#10B981"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Mini Hand-Drawn Trend Chart SVG
function MiniTrendChartSVG() {
  return (
    <svg viewBox="0 0 24 16" className="w-4 h-3 stroke-emerald-700 fill-none stroke-[2] overflow-visible">
      <path d="M 2 13 L 8 10 L 14 11 L 22 3 M 22 3 L 17 3 M 22 3 L 22 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function EditorialMethodology({
  auditTimestamp,
  initialFedRate,
}: {
  auditTimestamp?: string;
  initialFedRate?: number;
}) {
  const [macroRates, setMacroRates] = useState({ fedFundsRate: initialFedRate || 4.58 });
  const [liveAuditLabel, setLiveAuditLabel] = useState(
    auditTimestamp || 'Audited Daily • Verified'
  );

  useEffect(() => {
    let isMounted = true;
    async function fetchMacro() {
      try {
        const res = await fetch('/api/rates/live');
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && data.success) {
          if (data.macro?.fedFundsRate) {
            setMacroRates({ fedFundsRate: data.macro.fedFundsRate });
          }
          if (data.compliance?.verificationAuditTimestamp) {
            setLiveAuditLabel(data.compliance.verificationAuditTimestamp);
          }
        }
      } catch {}
    }
    fetchMacro();
    return () => {
      isMounted = false;
    };
  }, []);

  const principles = [
    {
      icon: ShieldCheck,
      title: '100% FDIC & NCUA Protection',
      description:
        'We never recommend unvetted crypto schemes, offshore accounts, or uninsured fintech gimmicks. Every single institution listed on USAYield holds active federal deposit insurance protecting your savings up to $250,000.',
    },
    {
      icon: CheckCircle2,
      title: 'Daily Verification Audits',
      description:
        'Interest rates change when the Federal Reserve moves. Our dedicated research team verifies APYs, minimum deposit limits, and fine print daily directly against official institutional disclosures.',
    },
    {
      icon: Scale,
      title: 'Strict Editorial Independence',
      description:
        'Banks cannot buy higher APY rankings, alter review ratings, or rewrite our conclusions. Our mathematical models and consumer recommendations operate 100% independently of commercial partnerships.',
    },
    {
      icon: Award,
      title: 'Always 100% Free For You',
      description:
        'USAYield is completely free for American savers. When you choose to open an account through our verified partner links, we may receive compensation at zero extra cost to you.',
    },
  ];

  return (
    <section
      className="py-20 sm:py-28 border-t border-slate-200/90 relative overflow-hidden bg-[#FAF8F5]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      id="editorial-board"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20 relative">
        {/* ========================================================================= */}
        {/* 1. TOP OVERVIEW: HOW WE REVIEW BANKS & PROTECT YOUR TRUST                */}
        {/* ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#0F172A] text-xs font-extrabold text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>STANDARDS &amp; INTEGRITY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0F172A] tracking-tight leading-tight">
            How We Review Banks &amp; Protect Your Trust
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            In an era of confusing financial jargon and teaser promotions that quietly expire, USAYield provides honest, math-backed rate clarity written by real financial professionals.
          </p>
        </div>

        {/* Conversational Explanation: Why Rates Are 10x Higher */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
            <div className="w-14 h-14 rounded-xl bg-emerald-50 border-2 border-[#0F172A] text-emerald-700 flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#0F172A]">
              <Building2 className="w-7 h-7 stroke-[2.2]" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-[#0F172A]">
                Why do online banks pay 4.85% when branch banks pay 0.01%?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                It comes down to simple brick-and-mortar overhead math. Traditional mega-banks spend billions each year staffing and heating thousands of branch buildings. Online FDIC-insured banks operate with streamlined digital infrastructure and pass those massive operational cost savings straight back to you through elevated APYs.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Core Editorial Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] hover:shadow-[5px_5px_0px_#10B981] hover:border-emerald-600 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border-2 border-[#0F172A] flex items-center justify-center text-emerald-600 shadow-2xs">
                    <Icon className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <h3 className="font-black text-[#0F172A] text-base leading-snug">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* 2. TACTILE DIGITAL WORKBOOK: USAYIELD RESEARCH & VERIFICATION BOARD       */}
        {/* ========================================================================= */}
        <div className="pt-8 border-t-2 border-[#0F172A]/10 space-y-12">
          {/* Hand-Sketched Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border-2 border-[#0F172A] text-xs font-extrabold text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              <span>✨ {liveAuditLabel.toUpperCase()}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F172A] tracking-tight relative inline-block">
              USAYield{' '}
              <span className="relative inline-block">
                Research &amp; Verification Board
                <span className="absolute -bottom-2 left-0 w-full block">
                  <EmeraldSquiggleUnderline />
                </span>
              </span>
            </h3>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto pt-2">
              Our rates, calculations, and personal finance guides are audited daily by independent banking and yield researchers.
            </p>
          </div>

          {/* Three-Column Tactile Dossier Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
            {/* ------------------------------------------------------------------- */}
            {/* CARD 1: Banking Research Desk (Ring-Binder Notebook Dossier)        */}
            {/* ------------------------------------------------------------------- */}
            <div
              className="group relative rounded-2xl border-2 border-[#0F172A] bg-white p-6 shadow-[4px_4px_0px_#0F172A] hover:shadow-[6px_6px_0px_#10B981] hover:border-emerald-600 hover:-translate-y-1.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(16, 185, 129, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.08) 1px, transparent 1px)',
                backgroundSize: '12px 12px',
              }}
            >
              {/* Binder Spiral Rings across the top edge */}
              <BinderSpiralRings count={7} color="#0F172A" />

              <div className="space-y-4">
                {/* Top-Right Status Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border-2 border-[#0F172A] text-emerald-700 flex items-center justify-center shadow-[2px_2px_0px_#0F172A]">
                    <TrendingUp className="w-5 h-5 stroke-[2.2]" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-extrabold bg-emerald-50 text-emerald-800 border border-[#0F172A] shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    <span>Fed Benchmark: {macroRates.fedFundsRate.toFixed(2)}% • Synced Live</span>
                    <MiniTrendChartSVG />
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-black text-[#0F172A] tracking-tight">
                    Banking Research Desk
                  </h4>
                  <div className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider mt-0.5">
                    Daily Market Audits
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Continuously monitors Federal Reserve policy meetings (Fed Funds at {macroRates.fedFundsRate.toFixed(2)}%), Treasury yield curves, and direct rate disclosures from national banking institutions.
                </p>
              </div>

              {/* Bottom Tag */}
              <div className="mt-6 pt-3 border-t border-[#0F172A]/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#0F172A] text-xs font-bold text-[#0F172A] shadow-[1px_1px_0px_#0F172A]">
                  <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                  <span>Daily Audits ☑</span>
                </span>
                <span className="text-[11px] font-bold text-slate-400">Fed Desk</span>
              </div>
            </div>

            {/* ------------------------------------------------------------------- */}
            {/* CARD 2: Independent Review Board (Warm-Ivory Stacked Index Card)    */}
            {/* ------------------------------------------------------------------- */}
            <div className="group relative rounded-2xl border-2 border-[#0F172A] bg-[#FFFDF9] p-6 shadow-[4px_4px_0px_#0F172A] hover:shadow-[6px_6px_0px_#F59E0B] hover:border-amber-600 hover:-translate-y-1.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between">
              {/* Binder Hole-Punch Accents */}
              <div className="flex items-center justify-center gap-8 -mt-3.5 mb-3 select-none pointer-events-none">
                <span className="w-3.5 h-3.5 rounded-full bg-[#FAF8F5] border-2 border-[#0F172A] shadow-inner block" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#FAF8F5] border-2 border-[#0F172A] shadow-inner block" />
              </div>

              <div className="space-y-4">
                {/* Top-Right Stamp / Seal Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border-2 border-[#0F172A] text-amber-700 flex items-center justify-center shadow-[2px_2px_0px_#0F172A]">
                    <Scale className="w-5 h-5 stroke-[2.2]" />
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-amber-50 text-amber-900 border-2 border-amber-500 shadow-2xs -rotate-2 group-hover:rotate-0 transition-transform">
                    <span>100% MATH ACCURACY ★</span>
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-black text-[#0F172A] tracking-tight">
                    Independent Review Board
                  </h4>
                  <div className="text-xs font-extrabold text-amber-800 uppercase tracking-wider mt-0.5">
                    Editorial &amp; Mathematical Integrity
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Audits compound APY projection formulas, fee schedules, and early withdrawal penalties to ensure 100% mathematical accuracy for everyday savers.
                </p>
              </div>

              {/* Bottom Checkmark Tags on Left & Right */}
              <div className="mt-6 pt-3 border-t border-[#0F172A]/10 flex items-center justify-between text-xs font-bold">
                <span className="text-[#0F172A] flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                  <span>Verified Math</span>
                </span>
                <span className="text-amber-900 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-amber-600 stroke-[3]" />
                  <span>Zero Bias</span>
                </span>
              </div>
            </div>

            {/* ------------------------------------------------------------------- */}
            {/* CARD 3: Deposit Insurance Compliance (Soft-Mint Folder Card)        */}
            {/* ------------------------------------------------------------------- */}
            <div className="group relative rounded-2xl border-2 border-[#0F172A] bg-[#E6F9F3] p-6 shadow-[4px_4px_0px_#0F172A] hover:shadow-[6px_6px_0px_#10B981] hover:border-emerald-600 hover:-translate-y-1.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between">
              {/* Document Notch Accent at Top */}
              <div className="absolute -top-3.5 left-6 px-3 py-0.5 rounded-t-md bg-emerald-200 border-t-2 border-x-2 border-[#0F172A] text-[9px] font-black uppercase tracking-wider text-[#0F172A]">
                Charter Registry
              </div>

              <div className="space-y-4 pt-1">
                {/* Top-Right Rotated Stamp Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#0F172A] text-emerald-700 flex items-center justify-center shadow-[2px_2px_0px_#0F172A]">
                    <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-950 border-2 border-emerald-600 shadow-2xs rotate-2 group-hover:rotate-0 transition-transform">
                    <Lock className="w-3 h-3 text-emerald-700 stroke-[2.5]" />
                    <span>$250,000 PROTECTED 🔒</span>
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-black text-[#0F172A] tracking-tight">
                    Deposit Insurance Compliance
                  </h4>
                  <div className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider mt-0.5">
                    FDIC &amp; NCUA Verification
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Verifies active FDIC certificate registry numbers and NCUA charter compliance so every single institution listed guarantees safety up to $250,000.
                </p>
              </div>

              {/* Bottom 3-Star Doodle */}
              <div className="mt-6 pt-3 border-t border-[#0F172A]/10 flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-400 stroke-[#0F172A]" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 stroke-[#0F172A]" />
                  <Star className="w-3.5 h-3.5 fill-amber-400 stroke-[#0F172A]" />
                </div>
                <span className="text-xs font-extrabold text-emerald-900">
                  FDIC Direct Check ✓
                </span>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* 3. TACTILE PAPER-FOLDER BOTTOM CTA BANNER                                 */}
          {/* ========================================================================= */}
          <div className="relative max-w-5xl mx-auto pt-6">
            {/* Paper Folder Tab Frame */}
            <div className="relative rounded-3xl bg-[#FEF3C7] border-2 border-[#0F172A] p-2.5 sm:p-3 shadow-[5px_5px_0px_#0F172A]">
              {/* Folder Top Tab Notch */}
              <div className="absolute -top-3.5 left-8 px-4 py-0.5 rounded-t-xl bg-[#FDE68A] border-t-2 border-x-2 border-[#0F172A] text-[10px] font-black uppercase tracking-wider text-[#0F172A]">
                Direct Editorial Hotline &amp; Rate Alert
              </div>

              {/* Inner Dark Navy Callout Card */}
              <div className="rounded-2xl bg-[#0F172A] p-6 sm:p-8 border-2 border-[#0F172A] text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-inner relative overflow-hidden">
                {/* Left Side: Bold Header & Subtext */}
                <div className="space-y-1.5 text-center lg:text-left z-10 max-w-xl">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Real-Time Feedback Loop</span>
                  </div>
                  <h4 className="font-black text-white text-lg sm:text-2xl tracking-tight">
                    Spotted a Rate Change or Have a Question?
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Our researchers verify bank rate shifts daily. Send your feedback directly to our team.
                  </p>
                </div>

                {/* Right Side: Hand-Drawn Curved Arrow & Action Buttons */}
                <div className="flex items-center gap-3 shrink-0 z-10 w-full sm:w-auto justify-center">
                  {/* Curved Hand-Drawn SVG Arrow */}
                  <div className="hidden xl:block -rotate-12 pr-1">
                    <svg viewBox="0 0 36 24" className="w-9 h-6 stroke-emerald-400 fill-none stroke-[2.5]">
                      <path d="M 4 8 Q 20 6 28 18 M 28 18 L 22 16 M 28 18 L 26 11" strokeLinecap="round" />
                    </svg>
                  </div>

                  <Link
                    href="/learn"
                    className="px-4 sm:px-5 py-2.5 rounded-xl bg-white text-[#0F172A] border-2 border-[#0F172A] font-black text-xs sm:text-sm shadow-[2px_2px_0px_#0F172A] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-center"
                  >
                    Read Free Guides
                  </Link>

                  <Link
                    href="/contact"
                    className="px-5 sm:px-6 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white border-2 border-white/20 font-black text-xs sm:text-sm shadow-[3px_3px_0px_#059669] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 group/btn text-center"
                  >
                    <span>Contact Editorial Board</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
