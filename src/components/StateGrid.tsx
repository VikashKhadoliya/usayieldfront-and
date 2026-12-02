'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { US_STATES, StateInfo } from '@/data/usayieldData';
import { INITIAL_VERIFIED_STATES, LiveStateRate } from '@/lib/rates-shared';
import { Search, ArrowRight, Sparkles, Star } from 'lucide-react';

// Hand-Drawn Notebook Spiral Rings Component
function SpiralRings({ count = 8, color = '#0F172A' }: { count?: number; color?: string }) {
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

// Hand-Drawn Squiggle Underline SVG
function SquiggleUnderline({ color = '#10B981' }: { color?: string }) {
  return (
    <svg viewBox="0 0 140 12" className="w-full h-2.5 overflow-visible">
      <path
        d="M 2 8 Q 20 2 40 8 T 80 8 T 120 7 T 138 6"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Hand-Drawn Upward Curve Arrow SVG
function CurvedUpArrow({ color = '#10B981', className = 'w-6 h-6' }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={`${className} overflow-visible`} fill="none">
      <path
        d="M 4 22 C 10 20 18 16 22 6 M 22 6 L 15 6 M 22 6 L 21 13"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function StateGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<'All' | 'Northeast' | 'Midwest' | 'South' | 'West'>('All');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Live States Data from Supabase & FRED rates architecture
  const [liveStates, setLiveStates] = useState<LiveStateRate[]>(INITIAL_VERIFIED_STATES);

  useEffect(() => {
    let isMounted = true;
    async function fetchLiveStates() {
      try {
        const res = await fetch('/api/rates/live');
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && data.success && Array.isArray(data.states) && data.states.length > 0) {
          setLiveStates(data.states);
        }
      } catch {
        // Fall back to verified seed states
      }
    }
    fetchLiveStates();
    return () => {
      isMounted = false;
    };
  }, []);

  const liveStateMap = useMemo(() => {
    const map = new Map<string, LiveStateRate>();
    liveStates.forEach((s) => map.set(s.slug, s));
    return map;
  }, [liveStates]);

  const defaultTopApy = useMemo(() => {
    if (liveStates.length === 0) return 4.70;
    return Math.max(...liveStates.map((s) => s.top_available_apy));
  }, [liveStates]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    const el = containerRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const filteredStates = useMemo(() => {
    return US_STATES.filter((state) => {
      const matchesSearch =
        state.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        state.abbreviation.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRegion = selectedRegion === 'All' || state.region === selectedRegion;
      return matchesSearch && matchesRegion;
    });
  }, [searchQuery, selectedRegion]);

  // States Map for instant lookup
  const stateBySlug = useMemo(() => {
    const map = new Map<string, StateInfo>();
    US_STATES.forEach((s) => map.set(s.slug, s));
    return map;
  }, []);

  const isDefaultView = searchQuery === '' && selectedRegion === 'All' && !isExpanded;

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-24 border-y border-slate-200/90 relative overflow-hidden bg-[#FAF8F5]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      id="state-rates"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header & Controls Area */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          {/* Left Title & Editorial Subheadline */}
          <div className="relative max-w-2xl">
            {/* Sparkle Doodles */}
            <div className="absolute -top-6 -left-3 text-amber-500 animate-pulse pointer-events-none select-none">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-amber-400 stroke-amber-500 stroke-[1.5]">
                <path d="M 12 2 L 14.5 9.5 L 22 12 L 14.5 14.5 L 12 22 L 9.5 14.5 L 2 12 L 9.5 9.5 Z" />
              </svg>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight relative inline-block">
              Compare Savings Rates by US State
              {/* Hand-Sketched Squiggle Underline */}
              <div className="absolute -bottom-2 left-0 w-full">
                <SquiggleUnderline color="#0F172A" />
              </div>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Understand state-specific tax implications, compare local branch averages, and unlock the highest yields available in your home state.
            </p>
          </div>

          {/* Right Controls: Badge, Regionals Arrow, Search & Filters */}
          <div className="flex flex-col items-start lg:items-end gap-3">
            {/* Badges Row */}
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#0F172A] text-xs font-bold text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                <span>LIVE STATE ANALYSIS</span>
              </div>
            </div>

            {/* Regionals Pointer Sketch */}
            <div className="hidden sm:flex items-center gap-1 text-[11px] font-extrabold text-[#0F172A] select-none -mb-1 pr-3">
              <span>Regionals</span>
              <svg viewBox="0 0 24 16" className="w-4 h-3 stroke-[#0F172A] fill-none stroke-[2]">
                <path d="M 2 4 Q 12 12 20 10 M 20 10 L 15 7 M 20 10 L 17 14" strokeLinecap="round" />
              </svg>
            </div>

            {/* Search Capsule & Region Filters */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-60 group">
                <Search className="w-4 h-4 text-[#0F172A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search state or code..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 bg-white border-2 border-[#0F172A] rounded-xl text-xs sm:text-sm text-[#0F172A] placeholder-slate-400 font-semibold shadow-[2px_2px_0px_#0F172A] focus:outline-none focus:translate-x-0.5 focus:translate-y-0.5 focus:shadow-none transition-all"
                />
              </div>

              <div className="flex items-center rounded-xl bg-white border-2 border-[#0F172A] p-1 shadow-[2px_2px_0px_#0F172A] text-xs font-extrabold gap-1">
                {(['All', 'Northeast', 'Midwest', 'South', 'West'] as const).map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setSelectedRegion(reg)}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      selectedRegion === reg
                        ? 'bg-[#0F172A] text-white shadow-2xs'
                        : 'text-[#0F172A] hover:bg-slate-100'
                    }`}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TACTILE DECK OF CARDS: 5-COLUMN DESKTOP GRID                              */}
        {/* ========================================================================= */}

        {isDefaultView ? (
          /* DEFAULT CURATED 5-COLUMN TACTILE DECK (AS SHOWN IN REFERENCE IMAGE) */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
            {/* COLUMN 1 */}
            <div className="flex flex-col gap-4">
              {/* Alabama */}
              <StandardTactileCard
                state={stateBySlug.get('alabama')!}
                liveState={liveStateMap.get('alabama')}
                topApy={defaultTopApy}
                customDoodle={<CurvedUpArrow color="#10B981" className="w-8 h-8" />}
              />
              {/* Colorado */}
              <StandardTactileCard state={stateBySlug.get('colorado')!} liveState={liveStateMap.get('colorado')} topApy={defaultTopApy} />
              {/* Hawaii */}
              <StandardTactileCard state={stateBySlug.get('hawaii')!} liveState={liveStateMap.get('hawaii')} topApy={defaultTopApy} />
              {/* Kansas */}
              <StandardTactileCard state={stateBySlug.get('kansas')!} liveState={liveStateMap.get('kansas')} topApy={defaultTopApy} />
              {/* Massachusetts */}
              <StandardTactileCard state={stateBySlug.get('massachusetts')!} liveState={liveStateMap.get('massachusetts')} topApy={defaultTopApy} />
            </div>

            {/* COLUMN 2 */}
            <div className="flex flex-col gap-4">
              {/* HERO CARD 1: Alaska (TALL CURATED NOTEBOOK CARD) */}
              <Link
                href="/rates/alaska"
                className="group relative rounded-2xl border-2 border-[#0F172A] bg-[#059669] p-4 text-white shadow-[4px_4px_0px_#0F172A] hover:shadow-[6px_6px_0px_#0F172A] hover:-translate-y-2 hover:-rotate-0.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between"
                style={{ minHeight: '272px' }}
              >
                {/* Spiral Ring Binding at Top */}
                <SpiralRings count={7} color="#0F172A" />

                {/* Top Sticker Badge */}
                <div className="absolute top-1 right-3 z-10">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-400 text-[#0F172A] shadow-xs border border-[#0F172A]">
                    0% State Tax
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between mt-1 mb-2">
                    <span className="font-black text-lg text-white tracking-tight">Alaska</span>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-white/20 text-white border border-white/30">
                      AK
                    </span>
                  </div>

                  {/* Micro-Grid Graph Paper with 2D Alaska Map Sketch */}
                  <div
                    className="w-full h-24 rounded-lg bg-white/95 border-2 border-[#0F172A] p-2 relative overflow-hidden flex items-center justify-center shadow-inner"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(5, 150, 105, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(5, 150, 105, 0.15) 1px, transparent 1px)',
                      backgroundSize: '10px 10px',
                    }}
                  >
                    {/* Alaska Vector Outline */}
                    <svg
                      viewBox="0 0 100 70"
                      className="w-24 h-16 stroke-[#0F172A] fill-emerald-100/60 stroke-[1.8] stroke-linejoin-round"
                    >
                      <path d="M 20 28 C 30 15, 45 18, 60 16 C 75 14, 88 28, 82 42 C 78 52, 65 48, 55 52 C 48 56, 42 62, 34 56 C 26 50, 14 46, 18 35 Z M 48 56 C 45 64, 40 65, 36 60 M 24 50 C 16 54, 8 58, 2 62" />
                    </svg>

                    {/* Gold Star Doodle on the Right */}
                    <div className="absolute right-1.5 top-1.5 text-amber-500">
                      <Star className="w-5 h-5 fill-amber-400 stroke-[#0F172A] stroke-[1.5]" />
                    </div>
                  </div>
                </div>

                {/* Bottom Callout & Action */}
                <div className="mt-3 pt-2 border-t border-emerald-400/40">
                  <div className="text-xs font-bold text-white mb-1">
                    Tax: 0% (No Tax)
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-white">
                    <span className="relative">
                      Top APYs ~{liveStateMap.get('alaska')?.top_available_apy.toFixed(2) || '4.70'}%
                      <span className="absolute -bottom-1 left-0 w-full block">
                        <SquiggleUnderline color="#FDE047" />
                      </span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>

              {/* Idaho */}
              <StandardTactileCard state={stateBySlug.get('idaho')!} liveState={liveStateMap.get('idaho')} topApy={defaultTopApy} />
              {/* Kentucky */}
              <StandardTactileCard state={stateBySlug.get('kentucky')!} liveState={liveStateMap.get('kentucky')} topApy={defaultTopApy} />
              {/* Michigan */}
              <StandardTactileCard state={stateBySlug.get('michigan')!} liveState={liveStateMap.get('michigan')} topApy={defaultTopApy} />
            </div>

            {/* COLUMN 3 */}
            <div className="flex flex-col gap-4">
              {/* Arizona */}
              <StandardTactileCard
                state={stateBySlug.get('arizona')!}
                liveState={liveStateMap.get('arizona')}
                topApy={defaultTopApy}
                customDoodle={<CurvedUpArrow color="#F59E0B" className="w-8 h-8" />}
              />
              {/* Delaware */}
              <StandardTactileCard state={stateBySlug.get('delaware')!} liveState={liveStateMap.get('delaware')} topApy={defaultTopApy} />
              {/* Illinois */}
              <StandardTactileCard state={stateBySlug.get('illinois')!} liveState={liveStateMap.get('illinois')} topApy={defaultTopApy} />
              {/* Louisiana (With Notebook Spiral at Top) */}
              <StandardTactileCard
                state={stateBySlug.get('louisiana')!}
                liveState={liveStateMap.get('louisiana')}
                topApy={defaultTopApy}
                showSpiral
              />
              {/* Minnesota */}
              <StandardTactileCard state={stateBySlug.get('minnesota')!} liveState={liveStateMap.get('minnesota')} topApy={defaultTopApy} />
            </div>

            {/* COLUMN 4 */}
            <div className="flex flex-col gap-4">
              {/* HERO CARD 2: Florida (INTERACTIVE MINI PAPER FOLDER CARD) */}
              <Link
                href="/rates/florida"
                className="group relative rounded-2xl border-2 border-[#0F172A] bg-[#BFF3E7] p-4 text-[#0F172A] shadow-[4px_4px_0px_#0F172A] hover:shadow-[6px_6px_0px_#0F172A] hover:-translate-y-2 hover:rotate-0.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between"
                style={{ minHeight: '272px' }}
              >
                {/* Folder Top Tab Notch */}
                <div className="absolute -top-3.5 left-4 px-3 py-0.5 rounded-t-lg bg-[#99F6E4] border-t-2 border-x-2 border-[#0F172A] text-[10px] font-extrabold text-[#0F172A]">
                  0% Income Tax
                </div>

                {/* Stars and Sparkle Doodles on Left */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-black text-lg text-[#0F172A] tracking-tight block">
                        Florida
                      </span>
                      <span className="text-[11px] font-bold text-teal-900">
                        0% Income Tax
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-white border border-[#0F172A] text-[#0F172A]">
                      FL
                    </span>
                  </div>

                  {/* Warm State Advantage Sticky Note Badge */}
                  <div className="p-2.5 rounded-xl bg-amber-200 border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A] rotate-1 group-hover:rotate-0 transition-transform">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-[#0F172A]">
                        Warm State Advantage ☀️
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-slate-700 mt-0.5">
                      Zero income tax preserves 100% of earned interest yields.
                    </p>
                  </div>

                  {/* Star Doodles */}
                  <div className="flex items-center gap-1.5 text-amber-500 pt-1">
                    <Star className="w-4 h-4 fill-amber-400 stroke-[#0F172A]" />
                    <Star className="w-3.5 h-3.5 fill-amber-300 stroke-[#0F172A]" />
                  </div>
                </div>

                {/* Bottom Callout & Action */}
                <div className="mt-3 pt-2 border-t border-[#0F172A]/20">
                  <div className="text-xs font-bold text-slate-700 mb-1">
                    Tax: 0% (No Tax)
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#0F172A]">
                    <span className="relative">
                      Top APYs ~{liveStateMap.get('florida')?.top_available_apy.toFixed(2) || '4.70'}%
                      <span className="absolute -bottom-1 left-0 w-full block">
                        <SquiggleUnderline color="#F59E0B" />
                      </span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>

              {/* Indiana */}
              <StandardTactileCard state={stateBySlug.get('indiana')!} liveState={liveStateMap.get('indiana')} topApy={defaultTopApy} />
              {/* Maine */}
              <StandardTactileCard state={stateBySlug.get('maine')!} liveState={liveStateMap.get('maine')} topApy={defaultTopApy} />
              {/* Mississippi */}
              <StandardTactileCard state={stateBySlug.get('mississippi')!} liveState={liveStateMap.get('mississippi')} topApy={defaultTopApy} />
            </div>

            {/* COLUMN 5 */}
            <div className="flex flex-col gap-4">
              {/* HERO CARD 3: California (DYNAMIC DARK NOTEBOOK CARD) */}
              <Link
                href="/rates/california"
                className="group relative rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] p-4 text-white shadow-[4px_4px_0px_#0F172A] hover:shadow-[6px_6px_0px_#10B981] hover:-translate-y-2 hover:-rotate-0.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between"
                style={{ minHeight: '272px' }}
              >
                {/* Spiral Ring Binding at Top */}
                <SpiralRings count={7} color="#FFFFFF" />

                <div>
                  <div className="flex items-center justify-between mt-1 mb-2">
                    <span className="font-black text-lg text-white tracking-tight">California</span>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-white/10 text-white border border-white/20">
                      CA
                    </span>
                  </div>

                  {/* Dark Slate Blueprint Box with California Map Silhouette */}
                  <div className="w-full h-24 rounded-lg bg-slate-800/80 border border-slate-700 p-2 relative flex items-center justify-between overflow-hidden">
                    {/* California Vector Outline */}
                    <svg
                      viewBox="0 0 60 90"
                      className="w-14 h-20 stroke-slate-300 fill-slate-700/80 stroke-[1.8] stroke-linejoin-round"
                    >
                      <path d="M 12 8 L 38 12 L 32 46 L 52 75 L 38 84 L 18 56 L 14 32 Z" />
                    </svg>

                    {/* Growth Trend Tag with Directional Arrow */}
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-bold text-emerald-400">
                        <span>📈 Growth Trend</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1">
                        Tax vs Earnings
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Callout & Action */}
                <div className="mt-3 pt-2 border-t border-slate-700">
                  <div className="text-xs font-bold text-slate-300 mb-1">
                    Tax: 13.3%
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                    <span className="relative">
                      Top APYs ~{liveStateMap.get('california')?.top_available_apy.toFixed(2) || '4.70'}%
                      <span className="absolute -bottom-1 left-0 w-full block">
                        <SquiggleUnderline color="#10B981" />
                      </span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>

              {/* Iowa */}
              <StandardTactileCard state={stateBySlug.get('iowa')!} liveState={liveStateMap.get('iowa')} topApy={defaultTopApy} />
              {/* Maryland */}
              <StandardTactileCard state={stateBySlug.get('maryland')!} liveState={liveStateMap.get('maryland')} topApy={defaultTopApy} />
              {/* Missouri */}
              <StandardTactileCard state={stateBySlug.get('missouri')!} liveState={liveStateMap.get('missouri')} topApy={defaultTopApy} />
            </div>
          </div>
        ) : (
          /* FILTERED OR EXPANDED FULL TACTILE GRID */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4 items-stretch">
            {filteredStates.map((state) => (
              <StandardTactileCard
                key={state.slug}
                state={state}
                liveState={liveStateMap.get(state.slug)}
                topApy={defaultTopApy}
                showSpiral={state.slug === 'louisiana'}
              />
            ))}
          </div>
        )}

        {/* Empty State for Search */}
        {filteredStates.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] text-slate-600 max-w-lg mx-auto">
            <p className="font-extrabold text-base text-[#0F172A]">
              No states matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try searching by state abbreviation (e.g. &ldquo;TX&rdquo; or &ldquo;FL&rdquo;) or clear your region filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedRegion('All');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold shadow-xs transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Expand Toggle & Editorial Attribution */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#0F172A]/10">
          <div className="hidden sm:block text-xs font-bold text-slate-400">
            * Yields and FDIC certification verified daily
          </div>

          {/* Centered Explore More Dropdown / Expander Button */}
          <div className="flex-1 flex justify-center">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white border-2 border-[#0F172A] text-sm font-extrabold text-[#0F172A] shadow-[3px_3px_0px_#0F172A] hover:shadow-[1px_1px_0px_#0F172A] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              <span>{isExpanded ? 'Show Curated Top States ▴' : 'Explore More States & Territories ▾'}</span>
            </button>
          </div>

          <div className="text-xs font-bold text-slate-400 italic">
            Shown flat
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// STANDARD TACTILE STATE CARD COMPONENT
// =========================================================================
interface StandardTactileCardProps {
  state: StateInfo;
  liveState?: LiveStateRate;
  topApy?: number;
  customDoodle?: React.ReactNode;
  showSpiral?: boolean;
}

function StandardTactileCard({ state, liveState, topApy = 4.70, customDoodle, showSpiral = false }: StandardTactileCardProps) {
  if (!state) return null;

  const displayTopApy = liveState?.top_available_apy ?? topApy;
  const displayTax =
    liveState !== undefined
      ? liveState.state_tax_rate === 0
        ? '0% (No Tax)'
        : `${liveState.state_tax_rate}%`
      : state.hasStateIncomeTax
      ? state.topMarginalRate
      : '0% (No Tax)';

  return (
    <Link
      href={`/rates/${state.slug}`}
      className="group relative rounded-xl border-2 border-[#0F172A] bg-white p-3.5 shadow-[3px_3px_0px_#0F172A] hover:shadow-[5px_5px_0px_#10B981] hover:border-emerald-600 hover:-translate-y-1.5 hover:-rotate-0.5 transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between"
    >
      {/* Optional Spiral Binding at Top */}
      {showSpiral && <SpiralRings count={8} color="#0F172A" />}

      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="font-black text-[#0F172A] text-sm group-hover:text-emerald-700 transition-colors">
            {state.name}
          </span>
          <span className="text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-slate-100 text-[#0F172A] border border-[#0F172A]/20">
            {state.abbreviation}
          </span>
        </div>

        <div className="text-[11px] font-semibold text-slate-500 line-clamp-1">
          Tax: {liveState?.custom_badge || displayTax}
        </div>
      </div>

      {/* Optional Upward Curved Arrow Doodle */}
      {customDoodle && (
        <div className="my-1 flex justify-center">{customDoodle}</div>
      )}

      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-[#0F172A] font-extrabold group-hover:text-emerald-700 transition-colors">
        <span>Top APYs ~{displayTopApy.toFixed(2)}%</span>
        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
