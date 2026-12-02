'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star, Check, HelpCircle, ChevronDown } from 'lucide-react';
import { BankOffer } from '@/data/usayieldData';
import { INITIAL_VERIFIED_BANKS, convertLiveBankToOffer } from '@/lib/rates-shared';

// ---------------------------------------------------------------------------
// 1. Hand-Drawn Emerald Squiggle Underline
// ---------------------------------------------------------------------------
export function EmeraldSquiggle({ className = 'w-full h-3' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 12" className={`${className} overflow-visible`} fill="none">
      <path
        d="M 2 8 Q 35 2 70 8 T 138 6"
        stroke="#10B981"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// 2. Paperclip Doodle SVG
// ---------------------------------------------------------------------------
export function PaperclipDoodle({ className = 'w-6 h-10 text-slate-700' }: { className?: string }) {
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

// ---------------------------------------------------------------------------
// 3. Vertical Spiral Rings (for left edge of notebooks)
// ---------------------------------------------------------------------------
export function VerticalSpiralRings({ count = 8, className = '' }: { count?: number; className?: string }) {
  return (
    <div className={`absolute -left-3 top-5 bottom-5 flex flex-col justify-between select-none pointer-events-none z-10 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="w-4.5 h-2 rounded-full border-2 border-[#0F172A] bg-white shadow-2xs -rotate-12 block"
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Horizontal Top Spiral Rings (for top edge of clipboard/binder)
// ---------------------------------------------------------------------------
export function HorizontalTopSpiralRings({ count = 7 }: { count?: number }) {
  return (
    <div className="flex items-center justify-around px-4 -mt-3.5 mb-2 select-none pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="w-2.5 h-5 rounded-full border-2 border-[#0F172A] bg-white shadow-2xs block"
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. Hand-Drawn Wooden Pencil SVG
// ---------------------------------------------------------------------------
export function PencilSketchSVG({ className = 'w-16 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 28" className={className} fill="none">
      {/* Pencil Lead */}
      <polygon points="10,14 2,14 10,10" fill="#0F172A" />
      {/* Sharpened Wood Tip */}
      <polygon points="26,4 10,10 10,18 26,24" fill="#FDE68A" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
      {/* Hexagonal Yellow Body */}
      <rect x="26" y="4" width="70" height="20" fill="#FBBF24" stroke="#0F172A" strokeWidth="2" />
      <line x1="26" y1="11" x2="96" y2="11" stroke="#F59E0B" strokeWidth="1.5" />
      <line x1="26" y1="17" x2="96" y2="17" stroke="#D97706" strokeWidth="1.5" />
      {/* Metal Ferrule */}
      <rect x="96" y="4" width="10" height="20" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
      <line x1="101" y1="4" x2="101" y2="24" stroke="#94A3B8" strokeWidth="1" />
      {/* Pink Eraser */}
      <path d="M 106 4 L 114 4 C 118 4, 118 24, 114 24 L 106 24 Z" fill="#F472B6" stroke="#0F172A" strokeWidth="2" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// 6. Target Dartboard Doodle (APY vs APR)
// ---------------------------------------------------------------------------
export function TargetDartboardDoodle({ className = 'w-18 h-18' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none">
      {/* Outer Rings */}
      <circle cx="40" cy="40" r="34" stroke="#0F172A" strokeWidth="2.5" strokeDasharray="3 2" />
      <circle cx="40" cy="40" r="26" stroke="#0F172A" strokeWidth="2" />
      <circle cx="40" cy="40" r="18" stroke="#10B981" strokeWidth="2" fill="rgba(16, 185, 129, 0.1)" />
      <circle cx="40" cy="40" r="10" stroke="#0F172A" strokeWidth="2" />
      <circle cx="40" cy="40" r="4" fill="#0F172A" />
      {/* Crosshairs */}
      <line x1="6" y1="40" x2="74" y2="40" stroke="#0F172A" strokeWidth="1.5" strokeDasharray="2 3" />
      <line x1="40" y1="6" x2="40" y2="74" stroke="#0F172A" strokeWidth="1.5" strokeDasharray="2 3" />
      {/* Dart hitting bullseye */}
      <path d="M 68 12 L 42 38" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
      {/* Dart flights */}
      <path d="M 68 12 L 76 6 L 68 8 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />
      <path d="M 68 12 L 74 18 L 66 16 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// 7. Rule of 72 Circled Math Sketch
// ---------------------------------------------------------------------------
export function RuleOf72Sketch() {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="relative w-16 h-16 rounded-full border-2 border-[#0F172A] bg-white flex flex-col items-center justify-center shadow-[2px_2px_0px_#0F172A] -rotate-3">
        <span className="text-sm font-black text-[#0F172A] leading-tight">72</span>
        <div className="w-8 h-0.5 bg-[#0F172A] my-0.5" />
        <span className="text-[11px] font-black text-emerald-700 leading-tight">APY</span>
      </div>
      <div className="text-xs font-black text-[#0F172A] flex items-center gap-1.5">
        <span className="text-base">=</span>
        <span className="italic bg-amber-100/90 px-2 py-0.5 rounded border border-[#0F172A]/40 text-[#0F172A]">
          Doubling Time
        </span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 8. Compounding Frequency Doodle (Daily > Monthly > Yearly)
// ---------------------------------------------------------------------------
export function CompoundingFrequencyDoodle() {
  return (
    <div className="rounded-2xl border-2 border-[#0F172A] bg-white p-5 shadow-[4px_4px_0px_#0F172A] select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
        <h4 className="font-black text-[#0F172A] text-sm tracking-tight">
          How Compounding Frequency Affects Your Balance
        </h4>
        <div className="text-xs font-extrabold text-emerald-800 flex items-center gap-1">
          <span>Daily</span>
          <span className="text-slate-400">&gt;</span>
          <span>Monthly</span>
          <span className="text-slate-400">&gt;</span>
          <span>Yearly</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 text-center">
        {/* Step 1: Daily */}
        <div className="flex flex-col items-center space-y-2">
          <div className="w-12 h-16 flex items-end justify-center">
            {/* Seedling plant doodle */}
            <svg viewBox="0 0 40 50" className="w-10 h-14 stroke-[#0F172A] fill-none stroke-[2]">
              {/* Soil line */}
              <line x1="4" y1="46" x2="36" y2="46" strokeWidth="2.5" strokeLinecap="round" />
              {/* Sprout stem */}
              <path d="M 20 46 Q 19 32 20 22" strokeLinecap="round" />
              {/* Left Leaf */}
              <path d="M 20 30 Q 10 26 12 18 C 16 18, 20 24, 20 30 Z" fill="#86EFAC" />
              {/* Right Leaf */}
              <path d="M 20 25 Q 30 20 28 14 C 24 14, 20 20, 20 25 Z" fill="#34D399" />
            </svg>
          </div>
          <div>
            <div className="text-xs font-black text-[#0F172A]">Daily Compounding</div>
            <div className="text-[10px] text-slate-500 font-bold">365x / year (Maximum)</div>
          </div>
        </div>

        {/* Step 2: Monthly */}
        <div className="flex flex-col items-center space-y-2">
          <div className="w-12 h-16 flex items-end justify-center">
            {/* Medium coin stack with plant */}
            <svg viewBox="0 0 40 50" className="w-10 h-14 stroke-[#0F172A] fill-none stroke-[2]">
              {/* Coin 1 */}
              <ellipse cx="20" cy="44" rx="14" ry="4" fill="#FDE68A" />
              {/* Coin 2 */}
              <ellipse cx="20" cy="38" rx="14" ry="4" fill="#FDE68A" />
              {/* Stem */}
              <path d="M 20 38 Q 22 24 20 16" strokeLinecap="round" />
              {/* Leaves */}
              <path d="M 20 26 Q 10 22 14 14 C 18 16, 20 22, 20 26 Z" fill="#34D399" />
              <path d="M 20 20 Q 30 16 26 8 C 22 10, 20 16, 20 20 Z" fill="#10B981" />
            </svg>
          </div>
          <div>
            <div className="text-xs font-black text-[#0F172A]">Monthly Credit</div>
            <div className="text-[10px] text-slate-500 font-bold">12x / year (Standard)</div>
          </div>
        </div>

        {/* Step 3: Yearly */}
        <div className="flex flex-col items-center space-y-2">
          <div className="w-12 h-16 flex items-end justify-center">
            {/* Tall coin stack with lush plant */}
            <svg viewBox="0 0 44 50" className="w-12 h-14 stroke-[#0F172A] fill-none stroke-[2]">
              {/* Coins stack */}
              <ellipse cx="16" cy="45" rx="12" ry="3.5" fill="#FDE68A" />
              <ellipse cx="16" cy="40" rx="12" ry="3.5" fill="#FDE68A" />
              <ellipse cx="16" cy="35" rx="12" ry="3.5" fill="#FDE68A" />
              <ellipse cx="32" cy="45" rx="10" ry="3" fill="#FDE68A" />
              <ellipse cx="32" cy="41" rx="10" ry="3" fill="#FDE68A" />
              {/* Lush Plant */}
              <path d="M 16 35 Q 18 18 24 10" strokeLinecap="round" />
              <path d="M 24 20 Q 12 16 16 6 C 22 8, 24 16, 24 20 Z" fill="#10B981" />
              <path d="M 24 14 Q 36 10 32 2 C 26 4, 24 10, 24 14 Z" fill="#059669" />
              {/* Dollar spark */}
              <text x="34" y="22" fontSize="9" fontWeight="900" fill="#047857" stroke="none">$</text>
            </svg>
          </div>
          <div>
            <div className="text-xs font-black text-[#0F172A]">Snowball Effect</div>
            <div className="text-[10px] text-emerald-700 font-black">+ Exponential Growth</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 9. Tactile Spiral Sidebar Widget ("Today's Top APY Accounts")
// ---------------------------------------------------------------------------
export function TactileSpiralSidebarWidget({ offers }: { offers?: BankOffer[] }) {
  const displayOffers =
    offers && offers.length > 0 ? offers : INITIAL_VERIFIED_BANKS.map(convertLiveBankToOffer);
  const topThree = displayOffers.slice(0, 3);

  return (
    <div className="relative select-none">
      {/* Outer Green Clipboard / Folder Frame */}
      <div className="rounded-3xl border-2 border-[#0F172A] bg-[#10B981] p-2.5 pt-4 shadow-[5px_5px_0px_#0F172A] relative overflow-visible">
        {/* Top Spiral Rings */}
        <HorizontalTopSpiralRings count={8} />

        {/* Inner Crisp White Sheet */}
        <div className="bg-white rounded-2xl border-2 border-[#0F172A] p-5 space-y-4 shadow-xs">
          <div>
            <h3 className="text-base font-black text-[#0F172A] tracking-tight">
              Today&apos;s Top APY Accounts
            </h3>
            <p className="text-[11px] text-slate-500 font-medium mt-1 leading-snug">
              FDIC accounts matching this guide&apos;s recommendations.
            </p>
          </div>

          {/* Bank Offer Cards */}
          <div className="space-y-2.5">
            {topThree.map((offer, idx) => (
              <div
                key={offer.id || idx}
                className="p-3 rounded-xl border-2 border-[#0F172A] bg-slate-50/70 hover:bg-white hover:shadow-[2px_2px_0px_#0F172A] transition-all flex items-center justify-between"
              >
                <div>
                  <span className="font-black text-[#0F172A] text-xs block">
                    {offer.bankName}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500 block">
                    {offer.accountName}
                  </span>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <span className="text-xs text-amber-500">★</span>
                    <span className="font-black text-emerald-600 text-base">
                      {offer.apy.toFixed(2)}%
                    </span>
                  </div>
                  <span className="text-[9px] font-black text-emerald-700 block">
                    ✓✓ Verified
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* 3D-Effect Emerald CTA Button */}
          <Link
            href="/#rates-table"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-xs border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-xs transition-all active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            <span>Compare Full Rate Table</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Handwritten Annotation underneath */}
      <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-black text-[#0F172A]">
        {/* Curved arrow pointing up */}
        <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-[#0F172A] fill-none stroke-[2.5]">
          <path d="M 6 18 Q 14 16 16 6 M 16 6 L 10 9 M 16 6 L 18 13" strokeLinecap="round" />
        </svg>
        <span className="italic">Our verified picks</span>
        <span className="text-amber-500">🌟</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 10. Expanding Notebook Accordion (Q&A)
// ---------------------------------------------------------------------------
export function NotebookAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border-2 border-[#0F172A] bg-white transition-all overflow-hidden ${
              isOpen ? 'shadow-[4px_4px_0px_#10B981]' : 'shadow-[2px_2px_0px_#0F172A]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full py-4 px-5 text-left flex items-center justify-between gap-3 focus:outline-none cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-md bg-emerald-100 border border-[#0F172A] text-emerald-800 flex items-center justify-center text-xs font-black shrink-0">
                  ✓
                </span>
                <span className="font-black text-sm text-[#0F172A]">
                  {item.q}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#0F172A] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-700 leading-relaxed border-t-2 border-slate-100 bg-[#FAF8F5]/50">
                <p>{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
