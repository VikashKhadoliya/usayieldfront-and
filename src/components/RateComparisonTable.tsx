'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  US_STATES,
  BankOffer,
  calculateAnnualEarnings,
} from '@/data/usayieldData';
import {
  INITIAL_VERIFIED_BANKS,
  INITIAL_VERIFIED_STATES,
  MacroRates,
  convertLiveBankToOffer,
} from '@/lib/rates-shared';
import type { ComplianceSettings } from '@/lib/cms-types';
import BankLogo from '@/components/BankLogo';
import {
  ShieldCheck,
  ArrowUpDown,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Check,
  X,
  Info,
  Star,
} from 'lucide-react';

interface RateComparisonTableProps {
  initialAccountType?: 'All' | 'High-Yield Savings' | 'CD';
  initialStateSlug?: string;
  headline?: string;
  subtitle?: string;
  showFiltersHeader?: boolean;
  initialOffers?: BankOffer[];
  initialMacro?: MacroRates;
  initialCompliance?: ComplianceSettings;
}

// Hand-Drawn Single Word Squiggle Underline
function SingleSquiggle() {
  return (
    <svg viewBox="0 0 100 12" className="w-full h-2.5 overflow-visible">
      <path
        d="M 2 8 Q 25 2 50 8 T 98 6"
        fill="none"
        stroke="#10B981"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Hand-Drawn Capitol Dome Sketch SVG
function CapitolDomeSketchSVG({ className = 'w-9 h-9 text-slate-700' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 24 4 L 24 9 M 24 5 L 29 7 L 24 9" fill="#10B981" />
      <path d="M 21 9 L 27 9 L 25 14 L 23 14 Z" />
      <path d="M 18 20 C 18 14 30 14 30 20 Z" fill="rgba(16,185,129,0.12)" />
      <path d="M 16 20 L 32 20" />
      <path d="M 17 20 L 17 26 M 21 20 L 21 26 M 27 20 L 27 26 M 31 20 L 31 26" />
      <path d="M 14 26 L 34 26" />
      <path d="M 12 30 L 24 26 L 36 30 Z" />
      <path d="M 13 30 L 13 40 M 18 30 L 18 40 M 24 30 L 24 40 M 30 30 L 30 40 M 35 30 L 35 40" />
      <path d="M 10 40 L 38 40 M 8 43 L 40 43" />
    </svg>
  );
}

// Hand-Drawn Cute Piggy Bank Sketch Card
function PiggyBankSketchCard() {
  return (
    <div className="w-24 h-24 rounded-2xl bg-white border-2 border-[#0F172A] p-2 shadow-[3px_3px_0px_#0F172A] flex flex-col items-center justify-center select-none rotate-6">
      <div className="flex items-center gap-1 -mt-1 text-amber-500 font-black text-xs">
        <span>🪙</span>
        <span className="text-[9px] text-emerald-600 font-bold">$</span>
      </div>
      <svg viewBox="0 0 64 48" className="w-14 h-10 stroke-[#0F172A] stroke-[2.2] fill-pink-50">
        <ellipse cx="14" cy="24" rx="4" ry="6" fill="#FCE7F3" />
        <ellipse cx="36" cy="26" rx="20" ry="16" />
        <path d="M 22 14 Q 24 6 28 12 Z" fill="#FCE7F3" />
        <line x1="32" y1="12" x2="40" y2="12" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="22" cy="20" r="1.8" fill="#0F172A" />
        <path d="M 24 40 L 24 46 M 46 40 L 46 46" stroke="#0F172A" strokeWidth="3" />
        <path d="M 56 24 C 62 20 62 30 58 28" fill="none" />
      </svg>
      <span className="text-[7px] font-black text-slate-700 tracking-tight mt-0.5">SAVINGS GROWS</span>
    </div>
  );
}

// Stamped Block Member FDIC Badge
function MemberFdicStamp() {
  return (
    <div className="inline-block border-2 border-[#0F172A] rounded-md px-2 py-0.5 bg-white shadow-[2px_2px_0px_#0F172A] rotate-2 select-none">
      <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest text-center leading-none">MEMBER</div>
      <div className="text-sm font-black text-[#0F172A] tracking-wider text-center leading-tight">FDIC</div>
    </div>
  );
}

export default function RateComparisonTable({
  initialAccountType = 'All',
  initialStateSlug = 'all',
  headline,
  subtitle,
  showFiltersHeader = true,
  initialOffers,
  initialMacro,
  initialCompliance,
}: RateComparisonTableProps) {
  const [depositAmount, setDepositAmount] = useState<number>(10000);
  const [depositInputStr, setDepositInputStr] = useState<string>('10,000');
  const [accountType, setAccountType] = useState<'All' | 'High-Yield Savings' | 'CD'>(
    initialAccountType
  );
  const [selectedTerm, setSelectedTerm] = useState<string>('all');
  const [selectedStateSlug, setSelectedStateSlug] = useState<string>(initialStateSlug);
  const [sortBy, setSortBy] = useState<'apy' | 'earnings' | 'minDeposit' | 'name'>('apy');
  const [expandedOfferId, setExpandedOfferId] = useState<string | null>(null);
  const [showDisclosureModal, setShowDisclosureModal] = useState(false);

  // Quick preset deposit amounts
  const depositPresets = [5000, 10000, 25000, 50000];

  const handleDepositChange = (value: string) => {
    const rawVal = value.replace(/[^0-9]/g, '');
    if (rawVal === '') {
      setDepositInputStr('');
      setDepositAmount(0);
      return;
    }
    const num = parseInt(rawVal, 10);
    setDepositAmount(num);
    setDepositInputStr(num.toLocaleString());
  };

  const handlePresetClick = (amount: number) => {
    setDepositAmount(amount);
    setDepositInputStr(amount.toLocaleString());
  };

  // Live Bank Offers, Macro Rates & Compliance from Supabase & FRED API
  const [rawOffers, setRawOffers] = useState<BankOffer[]>(() =>
    initialOffers && initialOffers.length > 0
      ? initialOffers
      : INITIAL_VERIFIED_BANKS.map(convertLiveBankToOffer)
  );
  const [macroRates, setMacroRates] = useState<MacroRates>(
    initialMacro || {
      fedFundsRate: 4.58,
      nationalSavingsAvg: 0.44,
      nationalCd12Avg: 1.81,
      syncedAt: new Date().toISOString(),
      isLive: true,
      source: 'Federal Reserve Official Benchmark',
    }
  );
  const [compliance, setCompliance] = useState<ComplianceSettings>({
    ftcDisclosureShort:
      initialCompliance?.ftcDisclosureShort ||
      'USAYield is an independent comparison service. We may receive partner compensation which keeps our tools free.',
    ftcDisclosureFull:
      initialCompliance?.ftcDisclosureFull ||
      'USAYield.com is an independent rate comparison platform and publisher. We may receive compensation from the financial institutions, banks, or partner platforms that appear on this site. However, this compensation does not influence our objective calculations, mathematical models, editorial integrity, or the rate data reported.',
    verificationAuditTimestamp:
      initialCompliance?.verificationAuditTimestamp || 'Audited Daily',
    footerLegalDisclaimer: initialCompliance?.footerLegalDisclaimer || '',
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lastSyncedLabel, setLastSyncedLabel] = useState<string>('Live Today');

  // Fetch real-time bank and FRED macro rates
  useEffect(() => {
    let isMounted = true;
    async function fetchLive() {
      try {
        setIsLoading(true);
        const res = await fetch('/api/rates/live');
        if (!res.ok) throw new Error('Live rate sync failed');
        const data = await res.json();
        if (isMounted && data.success) {
          if (Array.isArray(data.banks) && data.banks.length > 0) {
            setRawOffers(data.banks.map(convertLiveBankToOffer));
          }
          if (data.macro) {
            setMacroRates(data.macro);
          }
          if (data.compliance) {
            setCompliance(data.compliance);
          }
          if (data.updatedAt) {
            const d = new Date(data.updatedAt);
            setLastSyncedLabel(
              d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
            );
          }
        }
      } catch (err) {
        console.warn('Real-time rates fetch fell back to verified FDIC seeds:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    fetchLive();
    return () => {
      isMounted = false;
    };
  }, []);

  // Filter and sort offers
  const filteredOffers = useMemo(() => {
    let offers = [...rawOffers];

    if (accountType !== 'All') {
      offers = offers.filter((o) => o.accountType === accountType);
    }

    if (selectedTerm !== 'all') {
      const termMonths = parseInt(selectedTerm, 10);
      offers = offers.filter((o) => o.termMonths === termMonths);
    }

    // Sort
    offers.sort((a, b) => {
      if (sortBy === 'apy') {
        return b.apy - a.apy;
      }
      if (sortBy === 'earnings') {
        const earningsA = calculateAnnualEarnings(depositAmount, a.apy);
        const earningsB = calculateAnnualEarnings(depositAmount, b.apy);
        return earningsB - earningsA;
      }
      if (sortBy === 'minDeposit') {
        return a.minDeposit - b.minDeposit;
      }
      if (sortBy === 'name') {
        return a.bankName.localeCompare(b.bankName);
      }
      return 0;
    });

    return offers;
  }, [rawOffers, accountType, selectedTerm, sortBy, depositAmount]);

  // Split into Top 3 Spotlight Cards (preferring featured offers when sorting by APY) and Remaining Rows
  const spotlightOffers = useMemo(() => {
    if (sortBy === 'apy') {
      const featured = filteredOffers.filter((o) => o.isFeatured);
      if (featured.length >= 3) return featured.slice(0, 3);
      const rest = filteredOffers.filter((o) => !o.isFeatured);
      return [...featured, ...rest].slice(0, 3);
    }
    return filteredOffers.slice(0, 3);
  }, [filteredOffers, sortBy]);

  const tableOffers = useMemo(() => {
    const spotlightIds = new Set(spotlightOffers.map((o) => o.id));
    return filteredOffers.filter((o) => !spotlightIds.has(o.id));
  }, [filteredOffers, spotlightOffers]);

  const currentState = useMemo(() => {
    return US_STATES.find((s) => s.slug === selectedStateSlug);
  }, [selectedStateSlug]);

  const toggleExpand = (id: string) => {
    setExpandedOfferId((prev) => (prev === id ? null : id));
  };

  // Helper for formatted deposit string (e.g. $10k or $500)
  const depositLabel = depositAmount >= 1000 ? `$${(depositAmount / 1000).toFixed(0)}k` : `$${depositAmount}`;

  // Default featured tags if not provided by editorial badge
  const getFeaturedTag = (offer: BankOffer, index: number) => {
    if (offer.editorialBadge) return `Featured Offer | ${offer.editorialBadge}`;
    if (index === 0) return 'Featured Offer | Top Overall CD';
    if (index === 1) return 'Featured Offer | Top High-Yield';
    return 'Featured Offer | Best Everyday Account';
  };

  return (
    <div className="w-full space-y-8" id="rates-table">
      {/* 1. Authentic American Fintech Tactile Hero Experience */}
      {showFiltersHeader && (
        <div className="space-y-6 relative">
          {/* Main Hero Header Row with Floating Polaroids on Left & Right Flanks */}
          <div className="relative">
            {/* ------------------------------------------------------------- */}
            {/* LEFT FLANK: Tilted Polaroid & US Trust Badges (Desktop)       */}
            {/* ------------------------------------------------------------- */}
            <div className="hidden 2xl:block absolute -left-4 -top-8 w-60 select-none z-10 pointer-events-none">
              {/* Tag Pill Above Photo */}
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border-2 border-[#0F172A] text-[10px] font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A] mb-2 -rotate-1">
                <span>🇺🇸 AMERICA&apos;S RATE DATABASE</span>
                <span className="text-amber-500">★</span>
              </div>

              {/* Tilted Polaroid Frame */}
              <div className="relative bg-white p-2.5 pb-4 rounded-xl border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] -rotate-3 transition-transform hover:rotate-0 duration-300 pointer-events-auto">
                {/* Mini US Flag Stamp Sticker on Top-Left Corner */}
                <div className="absolute -top-3 -left-3 z-20">
                  <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white border-2 border-[#0F172A] shadow-xs rotate-6">
                    <span className="text-sm leading-none">🇺🇸</span>
                    <span className="text-[9px] font-black text-[#0F172A]">USA</span>
                  </div>
                </div>

                {/* Photo: Couple Reviewing Finances on Laptop */}
                <div className="w-full h-32 rounded-lg bg-slate-100 overflow-hidden border border-slate-200 relative">
                  <img
                    src="https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=400&q=80"
                    alt="American family reviewing household finances on laptop"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center p-2 text-center text-[10px] font-bold text-slate-500 bg-slate-100 -z-10">
                    American Household Savings Review
                  </div>
                </div>

                <div className="mt-2 text-center">
                  <span className="text-[11px] font-black text-[#0F172A] tracking-tight">
                    Audited Daily for Savers
                  </span>
                </div>
              </div>

              {/* Hand-Drawn Curved Arrow pointing to Headline */}
              <div className="absolute -right-6 top-16 w-8 h-8 text-emerald-600 rotate-12">
                <svg viewBox="0 0 32 32" className="w-full h-full stroke-emerald-600 fill-none stroke-[2.5]">
                  <path d="M 4 24 Q 16 10 28 8 M 28 8 L 20 8 M 28 8 L 26 15" strokeLinecap="round" />
                </svg>
              </div>

              {/* Floating Sticker Badge Below Photo */}
              <div className="mt-3 inline-flex items-center gap-2 p-2 rounded-xl bg-white border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] rotate-2">
                <CapitolDomeSketchSVG className="w-8 h-8 text-slate-800 shrink-0" />
                <div>
                  <div className="text-[11px] font-black text-[#0F172A] leading-tight">
                    🛡️ FDIC $250K Backed
                  </div>
                  <div className="text-[9px] font-bold text-emerald-700">
                    National Government Backing
                  </div>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* CENTER HEADLINE & SUBHEADLINE                                 */}
            {/* ------------------------------------------------------------- */}
            <div className="text-center max-w-3xl mx-auto space-y-3 relative z-10">
              {/* Live Fed Benchmark Status Pill */}
              <div className="flex items-center justify-center gap-2 pt-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border-2 border-[#0F172A] text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  <span>Fed Benchmark: {macroRates.fedFundsRate.toFixed(2)}% • Synced Live</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
                Compare Today&apos;s Best US High-Yield{' '}
                <span className="relative inline-block">
                  Savings
                  <span className="absolute -bottom-1.5 left-0 w-full block">
                    <SingleSquiggle />
                  </span>
                </span>{' '}
                &amp;{' '}
                <span className="relative inline-block">
                  CD Rates
                  <span className="absolute -bottom-1.5 left-0 w-full block">
                    <SingleSquiggle />
                  </span>
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed">
                {subtitle || "We audit and rank FDIC-insured accounts daily to help you maximize your interest."}
              </p>

              {/* FTC-Compliant Advertiser Disclosure */}
              <div className="pt-1 flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-500 leading-normal max-w-xl mx-auto">
                <span>
                  <strong className="font-semibold text-slate-700">Advertiser Disclosure:</strong>{' '}
                  {compliance.ftcDisclosureShort}
                </span>
                <button
                  type="button"
                  onClick={() => setShowDisclosureModal(true)}
                  className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold underline underline-offset-2 ml-1 cursor-pointer focus:outline-none transition-colors"
                  aria-label="Read full advertiser disclosure modal"
                >
                  <Info className="w-3.5 h-3.5 inline" />
                  <span>How We Make Money</span>
                </button>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* RIGHT FLANK: Layered Polaroids & FDIC Stamps (Desktop)        */}
            {/* ------------------------------------------------------------- */}
            <div className="hidden 2xl:block absolute -right-4 -top-8 w-60 select-none z-10 pointer-events-none">
              {/* Layered Polaroids Container */}
              <div className="relative h-48 pointer-events-auto">
                {/* Back Polaroid: US Bank Interior */}
                <div className="absolute right-6 top-0 w-36 bg-white p-2 pb-3 rounded-lg border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] rotate-3 hover:rotate-0 transition-transform">
                  <div className="w-full h-20 rounded bg-slate-100 overflow-hidden border border-slate-200">
                    <img
                      src="https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?auto=format&fit=crop&w=300&q=80"
                      alt="US Bank Branch"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="text-[9px] font-black text-center text-[#0F172A] mt-1">
                    Verified US Banks
                  </div>
                </div>

                {/* Front Top Polaroid: Crisp Cash Bills */}
                <div className="absolute right-0 top-8 w-34 bg-white p-2 pb-3 rounded-lg border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] -rotate-3 hover:rotate-0 transition-transform z-10">
                  <div className="w-full h-18 rounded bg-slate-100 overflow-hidden border border-slate-200">
                    <img
                      src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=300&q=80"
                      alt="US Dollar Currency"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="text-[9px] font-black text-center text-emerald-800 mt-1">
                    Direct Cash Growth
                  </div>
                </div>

                {/* Piggy Bank Sketch Card */}
                <div className="absolute -left-2 top-20 z-20">
                  <PiggyBankSketchCard />
                </div>
              </div>

              {/* Bold Stamped Member FDIC Badge */}
              <div className="mt-4 flex items-center justify-between">
                <MemberFdicStamp />
                {/* Curved arrow pointing down to sticky note */}
                <div className="w-7 h-7 text-emerald-600 rotate-45 mr-4">
                  <svg viewBox="0 0 24 24" className="w-full h-full stroke-[#0F172A] fill-none stroke-[2.5]">
                    <path d="M 4 4 Q 18 6 18 20 M 18 20 L 12 16 M 18 20 L 22 15" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Advertiser Disclosure Popover Modal */}
          {showDisclosureModal && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-xs animate-in fade-in duration-200"
              onClick={() => setShowDisclosureModal(false)}
            >
              <div
                className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative space-y-4"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="disclosure-title"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <h3 id="disclosure-title" className="text-base font-bold text-[#0F172A]">
                      Advertiser Disclosure &amp; Editorial Ethics
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowDisclosureModal(false)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>{compliance.ftcDisclosureFull}</p>
                  <p>
                    <strong>How we earn revenue:</strong> We may receive affiliate compensation from certain partner financial institutions when a user clicks &ldquo;Open Account&rdquo; and completes an application.
                  </p>
                  <p className="text-slate-500 text-xs">
                    Rates and terms are verified daily directly from official institutional disclosures ({compliance.verificationAuditTimestamp}). Bank deposits are FDIC-insured up to $250,000 per depositor, per institution.
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href="/disclaimer"
                    onClick={() => setShowDisclosureModal(false)}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 underline underline-offset-2"
                  >
                    Read Full Financial &amp; Affiliate Disclosure &rarr;
                  </Link>
                  <button
                    type="button"
                    onClick={() => setShowDisclosureModal(false)}
                    className="px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                  >
                    Got It
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* INTERACTIVE TACTILE CALCULATOR & RATE FILTER BOX                  */}
          {/* ================================================================= */}
          <div className="relative max-w-5xl mx-auto mt-6">
            <div className="rounded-3xl border-2 border-[#0F172A] bg-white p-5 sm:p-7 shadow-[5px_5px_0px_#10B981] relative overflow-visible">
              {/* Box Top Header: Title on Left, Target on Right */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b-2 border-slate-100 gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💵</span>
                  <h3 className="text-base sm:text-lg font-black text-[#0F172A] tracking-tight">
                    Estimate Your Exact Annual Earnings
                  </h3>
                </div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Target: All High-Yield &amp; CD Rates
                </div>
              </div>

              {/* Grid: Left Controls (Deposit, Slider, Type, State) + Right Live Sticky Note */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left & Middle Controls (Col 1-8) */}
                <div className="lg:col-span-8 space-y-5">
                  {/* Row 1: Deposit Amount Input + Preset Pills */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <label htmlFor="hero-deposit-input" className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                        Deposit Amount
                      </label>
                      <div className="relative inline-block">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm">
                          $
                        </span>
                        <input
                          id="hero-deposit-input"
                          type="text"
                          value={depositInputStr}
                          onChange={(e) => handleDepositChange(e.target.value)}
                          className="w-32 pl-7 pr-3 py-2 border-2 border-[#0F172A] rounded-xl text-sm font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A] focus:outline-none focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none transition-all"
                          placeholder="10,000"
                        />
                      </div>
                    </div>

                    {/* Quick Preset Pills */}
                    <div className="space-y-1">
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Quick Select
                      </span>
                      <div className="inline-flex items-center gap-1.5 text-xs">
                        {depositPresets.map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => handlePresetClick(amount)}
                            className={`px-2.5 py-1.5 rounded-lg border-2 font-black transition-all ${
                              depositAmount === amount
                                ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-xs'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0F172A]'
                            }`}
                          >
                            ${(amount / 1000).toFixed(0)}k
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Range Slider */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-xs font-extrabold text-[#0F172A]">
                      <span className="flex items-center gap-1">
                        <span>Drag Your Deposit Slider</span>
                        <span className="text-emerald-700">➔</span>
                      </span>
                      <span className="text-slate-500 font-bold">${depositAmount.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min={1000}
                      max={100000}
                      step={1000}
                      value={depositAmount}
                      onChange={(e) => handleDepositChange(e.target.value)}
                      className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#10B981]"
                    />
                  </div>

                  {/* Row 3: Account Type Toggle + State Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    {/* Account Type Toggle */}
                    <div className="space-y-1">
                      <span className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                        Account Type
                      </span>
                      <div className="inline-flex rounded-xl bg-slate-100 p-1 border-2 border-[#0F172A] w-full shadow-[2px_2px_0px_#0F172A]">
                        {(['All', 'High-Yield Savings', 'CD'] as const).map((type) => {
                          const isSelected = accountType === type;
                          const label =
                            type === 'High-Yield Savings'
                              ? 'Savings Only 🏛️'
                              : type === 'CD'
                              ? 'CDs Only 📦'
                              : 'All';
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => {
                                setAccountType(type);
                                if (type === 'High-Yield Savings') setSelectedTerm('all');
                              }}
                              className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all text-center ${
                                isSelected
                                  ? 'bg-[#0F172A] text-white shadow-2xs'
                                  : 'text-slate-700 hover:text-[#0F172A]'
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                      <div className="text-[10px] font-black text-amber-700 italic text-center pt-0.5">
                        Lock It In!
                      </div>
                    </div>

                    {/* State Selector */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <label htmlFor="hero-state-select" className="text-xs font-black text-slate-700 uppercase tracking-wider">
                          State
                        </label>
                        <span className="text-[10px] font-black text-emerald-700 italic">
                          Liquid!
                        </span>
                      </div>
                      <select
                        id="hero-state-select"
                        value={selectedStateSlug}
                        onChange={(e) => setSelectedStateSlug(e.target.value)}
                        className="w-full bg-white border-2 border-[#0F172A] text-[#0F172A] text-xs sm:text-sm rounded-xl px-3 py-2 font-bold focus:outline-none shadow-[2px_2px_0px_#0F172A]"
                      >
                        <option value="all">All USA States</option>
                        {US_STATES.map((state) => (
                          <option key={state.slug} value={state.slug}>
                            {state.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* CD Term Filter Sub-Bar */}
                  {(accountType === 'CD' || accountType === 'All') && (
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-700">Filter CD Term:</span>
                        {[
                          { label: 'All Terms', val: 'all' },
                          { label: '6 Mo', val: '6' },
                          { label: '12 Mo (1 Yr)', val: '12' },
                          { label: '18 Mo', val: '18' },
                          { label: '24 Mo (2 Yr)', val: '24' },
                        ].map((term) => (
                          <button
                            key={term.val}
                            type="button"
                            onClick={() => setSelectedTerm(term.val)}
                            className={`px-2 py-0.5 rounded-md text-xs font-bold transition-all ${
                              selectedTerm === term.val
                                ? 'bg-emerald-600 text-white shadow-2xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {term.label}
                          </button>
                        ))}
                      </div>
                      <span className="text-[11px] font-bold text-slate-400">
                        {filteredOffers.length} Verified Offers
                      </span>
                    </div>
                  )}
                </div>

                {/* Right Sticky Note: ESTIMATED RETURN (Col 9-12) */}
                <div className="lg:col-span-4 flex flex-col justify-center">
                  {(() => {
                    const topOffer = spotlightOffers[0] || filteredOffers[0] || rawOffers[0];
                    const annualReturn = calculateAnnualEarnings(depositAmount, topOffer.apy);
                    return (
                      <div className="relative rounded-2xl border-2 border-[#0F172A] bg-[#FEF9EE] p-5 shadow-[4px_4px_0px_#0F172A] rotate-1 hover:rotate-0 transition-transform">
                        {/* Curled Paper Corner Accent at Bottom Right */}
                        <div className="absolute bottom-0 right-0 w-6 h-6 border-t-2 border-l-2 border-[#0F172A] bg-[#FAF8F5] rounded-tl-sm select-none" />

                        {/* Top Header Pill */}
                        <div className="flex items-center justify-between mb-2">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-black bg-amber-200 text-amber-950 border border-[#0F172A]">
                            📈 ESTIMATED RETURN
                          </span>
                          <span className="text-amber-500 font-bold text-xs">✨</span>
                        </div>

                        {/* Dynamic Live Earnings */}
                        <div className="space-y-1">
                          <div className="text-3xl sm:text-4xl font-black text-emerald-600 tracking-tight">
                            ${annualReturn.toLocaleString()}{' '}
                            <span className="text-xs sm:text-sm font-bold text-[#0F172A]">/ year</span>
                          </div>
                          <div className="text-xs font-bold text-slate-700">
                            on {topOffer.bankName} @ {topOffer.apy.toFixed(2)}% APY
                          </div>
                        </div>

                        {/* Bottom Badge */}
                        <div className="mt-4 pt-3 border-t border-[#0F172A]/10 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-[#0F172A] text-[10px] font-black text-[#0F172A]">
                            <span>🛡️ FDIC Protected</span>
                            <span>🔒</span>
                          </span>
                          <span className="text-amber-500 text-xs">★</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Bottom Sketch Annotation beneath box */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500">
                <span className="hidden sm:inline">Calculated via daily official bank filings</span>
                <span className="text-emerald-700 font-black inline-flex items-center gap-1">
                  <span>Drag slider to calculate custom rates in real-time</span>
                  <span>➔</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Top 3 Featured Spotlight Cards Grid (3-Column Desktop Grid) */}
      {spotlightOffers.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {spotlightOffers.map((offer, idx) => {
            const annualEarnings = calculateAnnualEarnings(depositAmount, offer.apy);
            const isExpanded = expandedOfferId === offer.id;

            return (
              <div
                key={offer.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                {/* Top Row: Framed Bank Logo & Editorial Tag */}
                <div className="flex items-center justify-between gap-3">
                  <BankLogo
                    bankSlug={offer.slug}
                    bankName={offer.bankName}
                    logoUrl={offer.logoUrl}
                    initials={offer.initials}
                    size="md"
                  />
                  <span className="text-xs font-semibold text-slate-500 text-right leading-tight">
                    {getFeaturedTag(offer, idx)}
                  </span>
                </div>

                {/* Primary Metrics Row: Large Tabular APY & Calculated Earnings */}
                <div className="pt-2">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <div className="text-3xl sm:text-[34px] font-black text-emerald-600 tracking-tight leading-none">
                        {offer.apy.toFixed(2)}%
                      </div>
                      <span className="text-xs font-bold text-slate-500 mt-1 block">
                        APY &bull; {offer.compoundingFrequency}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-navy-900 block">
                        Earns ${annualEarnings.toLocaleString()}/yr
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium block">
                        on {depositLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Third Row: Min Deposit & 2 Checkmark Highlights */}
                <div className="pt-3 border-t border-slate-100 flex items-start justify-between gap-3">
                  <div className="text-xs font-bold text-slate-800 whitespace-nowrap">
                    {offer.minDeposit === 0 ? '$0 minimum' : `$${offer.minDeposit.toLocaleString()} min.`}
                  </div>
                  <ul className="space-y-1 text-xs text-slate-600 flex-1">
                    {offer.keyFeatures.slice(0, 2).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5 leading-snug">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Full-width Solid Emerald Button & Review Link */}
                <div className="pt-2 space-y-1.5">
                  <a
                    href={`/go/${offer.slug}?from=${encodeURIComponent(selectedStateSlug !== 'all' ? `/rates/${selectedStateSlug}` : '/')}`}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xs transition-colors text-center"
                  >
                    Open Account
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleExpand(offer.id)}
                    className="w-full text-xs font-semibold text-slate-500 hover:text-navy-900 transition-colors text-center py-1 flex items-center justify-center gap-1"
                  >
                    <span>{isExpanded ? 'Hide Details' : 'Read Review'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3 h-3" />
                    ) : (
                      <ChevronDown className="w-3 h-3" />
                    )}
                  </button>
                </div>

                {/* Expanded Review Drawer inside card */}
                {isExpanded && (
                  <div className="pt-3 border-t border-slate-100 text-xs space-y-3 bg-slate-50 -mx-6 -mb-6 p-4 rounded-b-2xl">
                    <p className="text-slate-700 leading-relaxed font-medium">
                      <strong className="text-navy-900">Verdict:</strong> {offer.promoNote}
                    </p>
                    <div className="space-y-1.5 text-slate-600">
                      <div>
                        <strong>Support:</strong> {offer.customerSupport}
                      </div>
                      <div>
                        <strong>FDIC Cert:</strong> #{offer.fdicCertNumber}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 3. Structured Comparison Table for Remaining Accounts */}
      {tableOffers.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  <th scope="col" className="py-3.5 pl-6 pr-4">
                    Bank &amp; Account
                  </th>
                  <th scope="col" className="py-3.5 px-4">
                    <div
                      className="flex items-center gap-1 cursor-pointer hover:text-navy-900"
                      onClick={() => setSortBy('apy')}
                    >
                      <span>APY</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th scope="col" className="py-3.5 px-4">
                    <div
                      className="flex items-center gap-1 cursor-pointer hover:text-navy-900"
                      onClick={() => setSortBy('earnings')}
                    >
                      <span>Est. Annual Earnings</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </th>
                  <th scope="col" className="py-3.5 px-4">
                    Min. Deposit
                  </th>
                  <th scope="col" className="py-3.5 px-4">
                    Key Features
                  </th>
                  <th scope="col" className="py-3.5 pl-4 pr-6 text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {tableOffers.map((offer) => {
                  const isExpanded = expandedOfferId === offer.id;
                  const annualEarnings = calculateAnnualEarnings(depositAmount, offer.apy);

                  return (
                    <React.Fragment key={offer.id}>
                      <tr
                        className={`transition-colors hover:bg-slate-50/80 ${
                          isExpanded ? 'bg-slate-50/90' : 'bg-white'
                        }`}
                      >
                        {/* Bank & Account with Framed Logo */}
                        <td className="py-4 pl-6 pr-4 align-top">
                          <div className="flex items-center gap-3.5">
                            <BankLogo
                    bankSlug={offer.slug}
                    bankName={offer.bankName}
                    logoUrl={offer.logoUrl}
                    initials={offer.initials}
                    size="md"
                  />
                            <div>
                              <div className="font-bold text-navy-900 text-base leading-snug">
                                {offer.bankName}
                              </div>
                              <p className="text-xs text-slate-500 font-medium">
                                {offer.accountName}
                                {offer.termMonths && (
                                  <span className="ml-1 text-slate-400 font-normal">
                                    ({offer.termMonths}-Month Term)
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* APY */}
                        <td className="py-4 px-4 align-top">
                          <div className="space-y-0.5">
                            <div className="text-xl sm:text-2xl font-black text-emerald-600 tracking-tight">
                              {offer.apy.toFixed(2)}%
                            </div>
                            <span className="text-xs font-medium text-slate-500 block">
                              APY &bull; {offer.compoundingFrequency}
                            </span>
                          </div>
                        </td>

                        {/* Est Annual Earnings */}
                        <td className="py-4 px-4 align-top">
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                              Earns
                            </span>
                            <div className="text-base sm:text-lg font-black text-navy-900">
                              ${annualEarnings.toLocaleString()}/yr
                            </div>
                            <span className="text-[11px] text-slate-400 block">
                              on {depositLabel}
                            </span>
                          </div>
                        </td>

                        {/* Min Deposit */}
                        <td className="py-4 px-4 align-top">
                          <div className="space-y-1 text-xs">
                            <div className="font-bold text-slate-800 text-sm">
                              {offer.minDeposit === 0
                                ? '$0 minimum'
                                : `$${offer.minDeposit.toLocaleString()} min.`}
                            </div>
                            <div className="text-slate-400 text-[11px]">
                              {offer.monthlyFee === 0 ? 'No monthly fees' : `$${offer.monthlyFee}/mo fee`}
                            </div>
                          </div>
                        </td>

                        {/* Key Features & Details Toggle */}
                        <td className="py-4 px-4 align-top">
                          <ul className="space-y-1 text-xs text-slate-600">
                            {offer.keyFeatures.slice(0, 1).map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-1.5 leading-snug">
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => toggleExpand(offer.id)}
                            className="mt-2 text-xs font-semibold text-slate-500 hover:text-navy-900 flex items-center gap-1 transition-colors"
                          >
                            <span>{isExpanded ? 'Hide Details' : 'Review & Details'}</span>
                            {isExpanded ? (
                              <ChevronUp className="w-3 h-3" />
                            ) : (
                              <ChevronDown className="w-3 h-3" />
                            )}
                          </button>
                        </td>

                        {/* CTA button */}
                        <td className="py-4 pl-4 pr-6 align-top text-right">
                          <div className="space-y-1 inline-block text-center">
                            <a
                              href={`/go/${offer.slug}?from=${encodeURIComponent(
                                selectedStateSlug !== 'all' ? `/rates/${selectedStateSlug}` : '/'
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer sponsored"
                              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all whitespace-nowrap"
                            >
                              <span>Open Account</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <button
                              type="button"
                              onClick={() => toggleExpand(offer.id)}
                              className="block w-full text-[11px] font-semibold text-slate-500 hover:text-navy-900 transition-colors text-center"
                            >
                              Review &darr;
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* Expandable Review Details Drawer */}
                      {isExpanded && (
                        <tr className="bg-slate-50/90 border-b border-slate-200">
                          <td colSpan={6} className="py-5 px-6">
                            <div className="max-w-4xl space-y-4 text-xs">
                              <div className="p-3.5 bg-white rounded-xl border border-slate-200">
                                <p className="font-medium text-slate-700 leading-relaxed">
                                  <strong className="text-navy-900">Editorial Verdict:</strong> {offer.promoNote}
                                </p>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Pros */}
                                <div className="bg-white p-4 rounded-xl border border-slate-200">
                                  <h4 className="font-bold text-xs mb-2 flex items-center gap-1 text-emerald-800">
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    <span>Pros &amp; Standout Advantages</span>
                                  </h4>
                                  <ul className="space-y-1.5 text-slate-600">
                                    {offer.pros.map((pro, pIdx) => (
                                      <li key={pIdx} className="flex items-start gap-1.5">
                                        <span className="text-emerald-500 font-bold">&bull;</span>
                                        <span>{pro}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Cons */}
                                <div className="bg-white p-4 rounded-xl border border-slate-200">
                                  <h4 className="font-bold text-xs mb-2 flex items-center gap-1 text-amber-800">
                                    <Info className="w-3.5 h-3.5 text-amber-600" />
                                    <span>Considerations &amp; Trade-offs</span>
                                  </h4>
                                  <ul className="space-y-1.5 text-slate-600">
                                    {offer.cons.map((con, cIdx) => (
                                      <li key={cIdx} className="flex items-start gap-1.5">
                                        <span className="text-amber-500 font-bold">&bull;</span>
                                        <span>{con}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center justify-between text-slate-500 pt-2 border-t border-slate-200">
                                <div>
                                  <span>Support: <strong className="text-slate-700">{offer.customerSupport}</strong></span>
                                  <span className="mx-2">&bull;</span>
                                  <span>FDIC Certificate: <strong className="text-slate-700">#{offer.fdicCertNumber}</strong></span>
                                </div>
                                <a
                                  href={`/go/${offer.slug}?from=${encodeURIComponent(
                                    selectedStateSlug !== 'all' ? `/rates/${selectedStateSlug}` : '/'
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer sponsored"
                                  className="text-emerald-700 font-bold hover:underline flex items-center gap-1"
                                >
                                  <span>Visit {offer.bankName} Official Site ({offer.brandDomain})</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Footer Methodology Callout */}
          <div className="bg-slate-50 border-t border-slate-200 p-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                We verify rates every morning directly with each bank. Every account listed is protected by US Government deposit insurance (FDIC or NCUA) up to $250,000.
              </span>
            </div>
            <Link
              href="/disclaimer"
              className="text-slate-600 hover:text-navy-900 font-semibold underline shrink-0"
            >
              Advertising Disclosure
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
