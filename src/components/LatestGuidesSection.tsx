'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Calendar, Sparkles } from 'lucide-react';
import type { CmsArticle } from '@/lib/cms-types';

// Hand-Drawn Paperclip Doodle SVG
function PaperclipDoodle({ className = 'w-6 h-10 text-slate-700' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 40" className={className} fill="none">
      <path
        d="M 6 14 L 6 30 C 6 35, 18 35, 18 30 L 18 8 C 18 3, 10 3, 10 8 L 10 28 C 10 31, 14 31, 14 28 L 14 14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"

      />
    </svg>
  );
}

// Vertical Spiral Rings (Card 1 Left Margin)
function VerticalSpiralRings({ count = 8 }: { count?: number }) {
  return (
    <div className="absolute -left-3.5 top-6 bottom-6 flex flex-col justify-between select-none pointer-events-none z-10">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="w-5 h-2.5 rounded-full border-2 border-[#0F172A] bg-white shadow-2xs -rotate-12 block transition-transform group-hover:rotate-0"
        />
      ))}
    </div>
  );
}

// Custom Green Squiggle Underline
function EmeraldSquiggleUnderline() {
  return (
    <svg viewBox="0 0 140 12" className="w-full h-3 overflow-visible">
      <path
        d="M 2 8 Q 35 2 70 8 T 138 6"
        fill="none"
        stroke="#10B981"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Card 1 Doodle: Hand-drawn 10x Yield Boost Bar Chart
function YieldBoostDoodle() {
  return (
    <div className="w-24 h-24 bg-white rounded-xl border-2 border-[#0F172A] p-2 flex flex-col items-center justify-between shadow-[2px_2px_0px_#0F172A] relative select-none shrink-0">
      <div className="flex items-end justify-center gap-2.5 w-full h-14 pt-1">
        {/* Branch bank small bar */}
        <div className="flex flex-col items-center">
          <div className="w-3.5 h-3 bg-slate-200 border-2 border-[#0F172A] rounded-xs" />
          <span className="text-[7px] font-black text-slate-500 mt-0.5">0.4%</span>
        </div>
        {/* 10x Online bar */}
        <div className="flex flex-col items-center relative">
          <span className="absolute -top-3.5 text-[8px] font-black text-emerald-800">10x ↗</span>
          <div
            className="w-5 h-11 bg-[#10B981] border-2 border-[#0F172A] rounded-xs relative overflow-hidden"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(15, 23, 42, 0.25) 3px, rgba(15, 23, 42, 0.25) 5px)',
            }}
          />
          <span className="text-[7px] font-black text-[#0F172A] mt-0.5">Yield</span>
        </div>
      </div>
      <span className="text-[7px] font-black text-emerald-800 uppercase tracking-tight">
        10x Boost
      </span>
    </div>
  );
}

// Card 2 Doodle: Hand-drawn Decision Tree (HYSA vs CD)
function DecisionTreeDoodle() {
  return (
    <div className="w-24 h-24 bg-white rounded-xl border-2 border-[#0F172A] p-1.5 flex flex-col items-center justify-between shadow-[2px_2px_0px_#0F172A] select-none shrink-0">
      <span className="text-[8px] font-black text-[#0F172A] bg-amber-100 px-1.5 py-0.5 rounded border border-[#0F172A]">
        HYSA vs CD
      </span>
      <svg viewBox="0 0 60 36" className="w-16 h-8 stroke-[#0F172A] stroke-[2] fill-none overflow-visible">
        <path d="M 30 2 L 30 10 M 30 10 L 12 24 M 30 10 L 48 24 M 12 24 L 12 28 M 48 24 L 48 28" strokeLinecap="round" />
      </svg>
      <div className="flex items-center justify-between w-full px-0.5 text-[8px] font-black text-[#0F172A]">
        <span className="text-emerald-700">Liquid</span>
        <span className="text-amber-800">CD Lock</span>
      </div>
    </div>
  );
}

// Card 3 Doodle: Hand-drawn FDIC Shield with Locks
function FdicShieldDoodle() {
  return (
    <div className="w-24 h-24 bg-white rounded-xl border-2 border-[#0F172A] p-2 flex flex-col items-center justify-center shadow-[2px_2px_0px_#0F172A] relative select-none shrink-0">
      {/* Sparkles */}
      <span className="absolute top-1 left-1.5 text-[8px] text-amber-500 font-bold">✨</span>
      <span className="absolute top-1 right-1.5 text-[8px] text-emerald-600 font-bold">✨</span>
      {/* Shield */}
      <div className="relative flex flex-col items-center">
        <svg viewBox="0 0 36 44" className="w-10 h-12 stroke-[#0F172A] stroke-[2.2] fill-emerald-100/70 overflow-visible">
          <path d="M 18 2 L 34 8 L 34 22 C 34 32 18 42 18 42 C 18 42 2 32 2 22 L 2 8 Z" strokeLinejoin="round" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[8px] font-black text-[#0F172A] leading-none">FDIC</span>
          <span className="text-[7px] font-extrabold text-emerald-800 leading-tight mt-0.5">$250K</span>
        </div>
      </div>
      {/* Little Padlocks */}
      <div className="flex items-center justify-between w-full px-1 -mt-1 text-[8px]">
        <span>🔒</span>
        <span>🔒</span>
      </div>
    </div>
  );
}

// Card 3 Postmark / Cancellation Stamp
function PostmarkStampDoodle() {
  return (
    <div className="relative select-none pointer-events-none">
      <div className="border-2 border-dashed border-[#0F172A] rounded bg-white px-2 py-0.5 text-[8px] font-black uppercase text-[#0F172A] rotate-3 shadow-2xs">
        Stamp
      </div>
      <svg viewBox="0 0 32 10" className="w-8 h-2.5 stroke-[#0F172A] stroke-[1.5] fill-none mt-0.5">
        <path d="M 0 2 Q 8 0 16 2 T 32 2 M 0 7 Q 8 5 16 7 T 32 7" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function LatestGuidesSection({ articles }: { articles?: CmsArticle[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const dynamicGuides = articles && articles.length > 0 ? articles.slice(0, 3) : null;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 border-t border-slate-200/90 relative overflow-hidden bg-[#FAF8F5]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      id="editorial-guides"
    >
      {/* Decorative Pencil Cross-Hatch Background Doodle */}
      <div className="hidden lg:block absolute left-4 top-24 text-slate-300 font-mono text-2xl select-none pointer-events-none opacity-40">
        ///<br />///<br />///
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* ========================================================================= */}
        {/* SECTION HEADER & CTA                                                      */}
        {/* ========================================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 max-w-2xl">
            {/* Top Pill Badge: Sparkle Doodle + Double Hand-Drawn Capsule */}
            <div className="inline-flex items-center gap-1.5 p-0.5 rounded-full border-2 border-[#0F172A] bg-white shadow-[2px_2px_0px_#0F172A]">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border border-[#0F172A]/40 text-xs font-black text-[#0F172A]">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                <span>📖 INDEPENDENT FINANCIAL EDUCATION</span>
              </div>
            </div>

            {/* Left-Aligned Headline with Squiggle Underline beneath "Market Insights" */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0F172A] tracking-tight leading-tight">
              Latest Savings Guides &amp;{' '}
              <span className="relative inline-block">
                Market Insights
                <span className="absolute -bottom-2 left-0 w-full block">
                  <EmeraldSquiggleUnderline />
                </span>
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl pt-1">
              Data-backed research, Fed interest rate breakdowns, and verified strategies to help you maximize every dollar saved.
            </p>
          </div>

          {/* Right-Aligned Sketchy Double-Outline Pill Button */}
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border-2 border-[#0F172A] font-black text-sm text-[#0F172A] shadow-[2px_2px_0px_#0F172A] hover:shadow-[4px_4px_0px_#10B981] hover:border-emerald-600 hover:-translate-y-0.5 transition-all duration-200 self-start sm:self-auto group"
          >
            <span>View All Guides</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ========================================================================= */}
        {/* THREE TACTILE EDITORIAL FIELD-GUIDE CARDS GRID                            */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* ----------------------------------------------------------------------- */}
          {/* CARD 1: Spiral-Bound Notebook Card (Savings Guide)                      */}
          {/* ----------------------------------------------------------------------- */}
          <Link
            href={dynamicGuides?.[0] ? `/learn/${dynamicGuides[0].slug}` : '/learn/what-is-apy-and-how-compound-interest-works'}
            className={`group relative rounded-2xl border-2 border-[#0F172A] bg-white pl-8 pr-6 py-6 sm:py-7 shadow-[4px_4px_0px_#0F172A] hover:shadow-[6px_6px_0px_#10B981] hover:border-emerald-600 hover:-translate-y-2 hover:-rotate-0.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between h-full ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            style={{ transitionDelay: '100ms' }}
          >
            {/* Left-Edge Vertical Spiral Rings */}
            <VerticalSpiralRings count={8} />

            {/* Paperclip Accent at Top Right */}
            <div className="absolute -top-3.5 right-6 z-10 rotate-12">
              <PaperclipDoodle className="w-6 h-9 text-[#0F172A]" />
            </div>

            <div className="space-y-4">
              {/* Top Row: Category Pill + Read Time */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-900 border border-[#0F172A]">
                  {dynamicGuides?.[0]?.category || 'Savings Guide'}
                </span>
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  🕒 {dynamicGuides?.[0]?.read_time || 5} min read
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-black text-[#0F172A] group-hover:text-emerald-700 transition-colors leading-snug">
                {dynamicGuides?.[0]?.title || 'How High-Yield Savings Accounts Work in 2026'}
              </h3>

              {/* 2-Column Split Content: Excerpt on Left, Bar Chart Doodle on Right */}
              <div className="flex items-start justify-between gap-3 pt-1">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {dynamicGuides?.[0]?.excerpt || 'Discover how online banks deliver up to 10x traditional branch yields without sacrificing daily liquidity or FDIC protection.'}
                </p>
                <YieldBoostDoodle />
              </div>
            </div>

            {/* Bottom Row Footer (Aligned at Baseline via mt-auto) */}
            <div className="mt-auto pt-4 border-t-2 border-[#0F172A]/10 flex items-center justify-between text-xs font-bold">
              <span className="text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                📅 Updated {dynamicGuides?.[0] ? new Date(dynamicGuides[0].updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Nov 2026'}
              </span>
              <span className="text-[#0F172A] group-hover:text-emerald-700 inline-flex items-center gap-1 transition-colors">
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* ----------------------------------------------------------------------- */}
          {/* CARD 2: Stacked Warm-Amber Index Note (Rate Strategy)                    */}
          {/* ----------------------------------------------------------------------- */}
          <Link
            href={dynamicGuides?.[1] ? `/learn/${dynamicGuides[1].slug}` : '/learn/high-yield-savings-vs-cd'}
            className={`group relative rounded-2xl border-2 border-[#0F172A] bg-[#FFFBEB] p-6 sm:p-7 shadow-[4px_4px_0px_#0F172A] hover:shadow-[6px_6px_0px_#F59E0B] hover:border-amber-600 hover:-translate-y-2 hover:rotate-0.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between h-full ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            style={{ transitionDelay: '200ms' }}
          >
            {/* Top Center Paperclip Accent */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 -rotate-6">
              <PaperclipDoodle className="w-6 h-9 text-[#0F172A]" />
            </div>

            {/* Dog-Eared Folded Corner at Top-Right */}
            <div className="absolute top-0 right-0 w-6 h-6 border-b-2 border-l-2 border-[#0F172A] bg-[#FAF8F5] rounded-bl-sm" />

            <div className="space-y-4">
              {/* Top Row: Category Pill + Read Time */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-extrabold bg-amber-200 text-amber-950 border border-[#0F172A]">
                  {dynamicGuides?.[1]?.category || 'Rate Strategy'}
                </span>
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  🕒 {dynamicGuides?.[1]?.read_time || 6} min read
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-black text-[#0F172A] group-hover:text-amber-800 transition-colors leading-snug">
                {dynamicGuides?.[1]?.title || 'HYSA vs. CD: Where Should You Park $10,000 Right Now?'}
              </h3>

              {/* 2-Column Split Content: Excerpt on Left, Decision Tree Doodle on Right */}
              <div className="flex items-start justify-between gap-3 pt-1">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {dynamicGuides?.[1]?.excerpt || 'Weigh the mathematical trade-offs between flexible variable yields and locked-in fixed CD terms ahead of Fed shifts.'}
                </p>
                <DecisionTreeDoodle />
              </div>
            </div>

            {/* Bottom Row Footer (Aligned at Baseline via mt-auto) */}
            <div className="mt-auto pt-4 border-t-2 border-[#0F172A]/10 flex items-center justify-between text-xs font-bold">
              <span className="text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                📅 Updated {dynamicGuides?.[1] ? new Date(dynamicGuides[1].updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Nov 2026'}
              </span>
              <span className="text-[#0F172A] group-hover:text-amber-800 inline-flex items-center gap-1 transition-colors">
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* ----------------------------------------------------------------------- */}
          {/* CARD 3: Soft-Mint Manila Folder Card (Safety & FDIC)                    */}
          {/* ----------------------------------------------------------------------- */}
          <Link
            href={dynamicGuides?.[2] ? `/learn/${dynamicGuides[2].slug}` : '/learn/how-fdic-insurance-protects-deposits'}
            className={`group relative rounded-2xl border-2 border-[#0F172A] bg-[#E8FAF4] p-6 sm:p-7 shadow-[4px_4px_0px_#0F172A] hover:shadow-[6px_6px_0px_#10B981] hover:border-emerald-600 hover:-translate-y-2 hover:-rotate-0.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between h-full ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            style={{ transitionDelay: '300ms' }}
          >
            {/* Top-Left Folder Tab */}
            <div className="absolute -top-3.5 left-5 px-3 py-0.5 rounded-t-lg bg-[#C6F3E4] border-t-2 border-x-2 border-[#0F172A] text-[10px] font-black uppercase text-[#0F172A]">
              {dynamicGuides?.[2]?.category || 'Safety & FDIC'}
            </div>

            {/* Top-Right Postage Stamp Doodle */}
            <div className="absolute top-2 right-4">
              <PostmarkStampDoodle />
            </div>

            <div className="space-y-4 pt-1">
              {/* Top Row: Category Pill + Read Time */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-extrabold bg-emerald-200 text-emerald-950 border border-[#0F172A]">
                  {dynamicGuides?.[2]?.category || 'Safety & FDIC'}
                </span>
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  🕒 {dynamicGuides?.[2]?.read_time || 4} min read
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-black text-[#0F172A] group-hover:text-emerald-800 transition-colors leading-snug">
                {dynamicGuides?.[2]?.title || 'Is Your Money Safe in Online Banks? FDIC Insurance Explained'}
              </h3>

              {/* 2-Column Split Content: Excerpt on Left, FDIC Shield Doodle on Right */}
              <div className="flex items-start justify-between gap-3 pt-1">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {dynamicGuides?.[2]?.excerpt || 'A complete investor breakdown of how federal deposit insurance guarantees your balances up to $250,000 per institution.'}
                </p>
                <FdicShieldDoodle />
              </div>
            </div>

            {/* Bottom Row Footer (Aligned at Baseline via mt-auto) */}
            <div className="mt-auto pt-4 border-t-2 border-[#0F172A]/10 flex items-center justify-between text-xs font-bold">
              <span className="text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                📅 Updated {dynamicGuides?.[2] ? new Date(dynamicGuides[2].updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Nov 2026'}
              </span>
              <span className="text-[#0F172A] group-hover:text-emerald-800 inline-flex items-center gap-1 transition-colors">
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
