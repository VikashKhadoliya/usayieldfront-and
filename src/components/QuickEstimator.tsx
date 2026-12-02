'use client';

import React, { useState, useId, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function QuickEstimator() {
  const [deposit, setDeposit] = useState<number>(20000);
  const [timeline, setTimeline] = useState<1 | 3 | 5>(1);

  // Live Rates from FRED & Verified High-Yield Database
  const [nationalAvgRate, setNationalAvgRate] = useState<number>(0.0044); // 0.44% St. Louis Fed Baseline
  const [topOnlineRate, setTopOnlineRate] = useState<number>(0.0470); // 4.70% Top Online APY

  useEffect(() => {
    let isMounted = true;
    async function fetchLive() {
      try {
        const res = await fetch('/api/rates/live');
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && data.success) {
          if (data.macro?.nationalSavingsAvg) {
            setNationalAvgRate(data.macro.nationalSavingsAvg / 100);
          }
          if (Array.isArray(data.banks) && data.banks.length > 0) {
            const maxRate = Math.max(...data.banks.map((b: { apy: number }) => b.apy));
            setTopOnlineRate(maxRate / 100);
          }
        }
      } catch {
        // Fall back to verified defaults
      }
    }
    fetchLive();
    return () => {
      isMounted = false;
    };
  }, []);

  const minDeposit = 1000;
  const maxDeposit = 100000;

  // Preset options
  const presets = [
    { label: '$1k', value: 1000 },
    { label: '$5k', value: 5000 },
    { label: '$10k', value: 10000 },
    { label: '$20k', value: 20000 },
    { label: '$50k', value: 50000 },
    { label: '$100k', value: 100000 },
  ];

  // Calculations across timeline
  // Traditional branch bank earnings
  const nationalEarnings = Math.round(
    deposit * (Math.pow(1 + nationalAvgRate, timeline) - 1)
  );

  // Top Online HYSA compound earnings (daily compounding)
  const topOnlineEarnings = Math.round(
    deposit * (Math.pow(1 + topOnlineRate / 365, 365 * timeline) - 1)
  );

  // Extra money in pocket
  const extraGain = topOnlineEarnings - nationalEarnings;

  // Gauge Angle Calculation
  // Arc spans 240 degrees (from 150 deg to 390 deg / -30 deg)
  const percentage = Math.min(
    Math.max((deposit - minDeposit) / (maxDeposit - minDeposit), 0),
    1
  );

  // SVG Gauge dimensions
  const radius = 80;
  const strokeWidth = 14;
  const center = 100;
  const startAngle = 140; // in degrees
  const endAngle = 400; // in degrees (total 260 degrees arc)
  const totalSweep = endAngle - startAngle;

  // Coordinate math for arc and handle
  const currentAngle = startAngle + percentage * totalSweep;
  const currentRad = (currentAngle * Math.PI) / 180;
  const handleX = center + radius * Math.cos(currentRad);
  const handleY = center + radius * Math.sin(currentRad);

  // SVG Arc Path helper
  const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const describeArc = (cx: number, cy: number, r: number, start: number, end: number) => {
    const p1 = polarToCartesian(cx, cy, r, start);
    const p2 = polarToCartesian(cx, cy, r, end);
    const largeArcFlag = end - start <= 180 ? '0' : '1';
    return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${largeArcFlag} 1 ${p2.x} ${p2.y}`;
  };

  const bgArc = describeArc(center, center, radius, startAngle, endAngle);
  const activeArc = describeArc(center, center, radius, startAngle, currentAngle);

  const gradientId = useId();

  return (
    <section
      className="w-full bg-[#FAFBFD] py-14 sm:py-20 px-4 sm:px-6 lg:px-10 rounded-3xl border border-slate-200/70 shadow-xs"
      id="compare-estimator"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Centered Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-[#0F172A] tracking-tight leading-tight">
            How much are you leaving on the table?
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm md:text-base leading-relaxed font-normal max-w-2xl mx-auto">
            traditional brick-and-mortar banks pay almost nothing. see your potential growth over time when you switch to a top online yield.
          </p>

          {/* Centered Trust Badge: Reviewed by Sarah Jenkins, CFA */}
          <div className="pt-1 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs">
              {/* Rounded Avatar with initials/portrait styling */}
              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-amber-500 to-rose-400 p-0.5 shrink-0 overflow-hidden shadow-2xs">
                <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-white">
                  <path
                    d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <span className="text-slate-500 font-normal">
                Reviewed by{' '}
                <strong className="text-slate-800 font-semibold">Sarah Jenkins, CFA</strong>
              </span>
            </div>
          </div>
        </div>

        {/* 3-Card Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* ======================================================== */}
          {/* CARD 1: Step 1: Your Savings Balance */}
          {/* ======================================================== */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-100 flex flex-col justify-between space-y-6">
            <h3 className="font-bold text-[#0F172A] text-lg sm:text-xl text-center">
              Step 1: Your Savings Balance
            </h3>

            {/* Gauge Dial Container */}
            <div className="relative flex flex-col items-center justify-center py-2">
              <div className="relative w-56 h-48 flex items-center justify-center">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full overflow-visible select-none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id={gradientId}
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#FB7185" />
                      <stop offset="30%" stopColor="#F97316" />
                      <stop offset="60%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>

                  {/* Background Arc Track */}
                  <path
                    d={bgArc}
                    fill="none"
                    stroke="#F1F5F9"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                  />

                  {/* Active Gradient Arc Track */}
                  {percentage > 0.01 && (
                    <path
                      d={activeArc}
                      fill="none"
                      stroke={`url(#${gradientId})`}
                      strokeWidth={strokeWidth}
                      strokeLinecap="round"
                    />
                  )}

                  {/* Handle Knob on Current Value */}
                  <circle
                    cx={handleX}
                    cy={handleY}
                    r={11}
                    fill="#10B981"
                    stroke="#FFFFFF"
                    strokeWidth={3.5}
                    className="shadow-md transition-all duration-75 cursor-grab active:cursor-grabbing"
                  />
                </svg>

                {/* Balance Center Typography */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-5 pointer-events-none">
                  <span className="text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight">
                    ${deposit.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Seamless Hidden Drag Input */}
              <input
                type="range"
                min={minDeposit}
                max={maxDeposit}
                step={1000}
                value={deposit}
                onChange={(e) => setDeposit(Number(e.target.value))}
                className="w-full max-w-[220px] h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500 mt-2"
                aria-label="Adjust savings balance"
              />
            </div>

            {/* Quick Preset Pills */}
            <div className="space-y-4">
              <div className="grid grid-cols-6 gap-1.5">
                {presets.map((preset) => {
                  const isActive = deposit === preset.value;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setDeposit(preset.value)}
                      className={`py-1.5 px-1 rounded-xl text-xs font-bold transition-all text-center ${
                        isActive
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/60'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Timeline Segmented Switch */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Timeline</span>
                <div className="inline-flex rounded-xl p-1 bg-slate-100 border border-slate-200/80 gap-1 text-xs font-semibold">
                  {([1, 3, 5] as const).map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setTimeline(yr)}
                      className={`px-3 py-1 rounded-lg transition-all ${
                        timeline === yr
                          ? 'bg-[#10B981] text-white font-bold shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {yr} {yr === 1 ? 'Year' : 'Years'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* CARD 2: Step 2: The Outcome */}
          {/* ======================================================== */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-100 flex flex-col justify-between space-y-4">
            <h3 className="font-bold text-[#0F172A] text-lg sm:text-xl text-center">
              Step 2: The Outcome
            </h3>

            {/* Split Comparison Boxes with Floating "VS" badge */}
            <div className="relative grid grid-cols-2 gap-3 h-full min-h-[260px]">
              {/* Floating "VS" Badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white shadow-md border border-slate-200/90 flex items-center justify-center font-black text-xs text-[#0F172A]">
                VS
              </div>

              {/* Left Box: Traditional Branch Bank */}
              <div className="bg-[#FDF2EC] rounded-2xl p-4 border border-[#FADCD0] flex flex-col justify-between text-center space-y-3">
                <div>
                  <div className="text-[11px] font-bold text-slate-700 leading-tight">
                    Traditional Branch Bank
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium">
                    ({(nationalAvgRate * 100).toFixed(2)}% APY)
                  </div>
                </div>

                {/* Piggy Bank Vector Illustration with Downward Loss Arrow */}
                <div className="py-1 flex items-center justify-center">
                  <svg
                    viewBox="0 0 100 80"
                    fill="none"
                    className="w-24 h-20 overflow-visible"
                    aria-hidden="true"
                  >
                    {/* Gold Coin above slot */}
                    <ellipse cx="48" cy="18" rx="8" ry="4" fill="#F59E0B" />
                    <ellipse cx="48" cy="16" rx="8" ry="4" fill="#FBBF24" />

                    {/* Piggy Body */}
                    <ellipse cx="50" cy="48" rx="32" ry="24" fill="#FCA5A5" />
                    {/* Ear */}
                    <path
                      d="M32 30 C30 20 40 24 42 32 Z"
                      fill="#F87171"
                    />
                    {/* Snout */}
                    <ellipse cx="22" cy="48" rx="8" ry="11" fill="#F87171" />
                    <ellipse cx="20" cy="46" rx="1.5" ry="2.5" fill="#B91C1C" />
                    <ellipse cx="20" cy="51" rx="1.5" ry="2.5" fill="#B91C1C" />
                    {/* Eye */}
                    <circle cx="34" cy="42" r="2.5" fill="#0F172A" />
                    <circle cx="35" cy="41" r="0.8" fill="#FFFFFF" />
                    {/* Legs */}
                    <rect x="36" y="64" width="7" height="10" rx="3.5" fill="#F87171" />
                    <rect x="58" y="64" width="7" height="10" rx="3.5" fill="#F87171" />
                    {/* Coin Slot */}
                    <line
                      x1="44"
                      y1="28"
                      x2="56"
                      y2="28"
                      stroke="#B91C1C"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Downward Red Loss Arrow */}
                    <path
                      d="M62 44 L78 58 M78 58 L68 58 M78 58 L78 48"
                      stroke="#EF4444"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Earnings & Progress sliver */}
                <div className="space-y-2">
                  <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    ${nationalEarnings.toLocaleString()}
                    <span className="text-[11px] font-normal text-slate-500 ml-1">
                      {timeline === 1 ? '/ year' : `in ${timeline}y`}
                    </span>
                  </div>

                  {/* Tiny progress sliver */}
                  <div className="w-full bg-[#F5D5C6] h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-rose-500 h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(
                          (nationalEarnings / (topOnlineEarnings || 1)) * 100,
                          8
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Right Box: Top Online High-Yield */}
              <div className="bg-[#059669] rounded-2xl p-4 border border-emerald-600 text-white flex flex-col justify-between text-center space-y-3 relative overflow-hidden">
                <div>
                  <div className="text-[11px] font-bold text-white leading-tight">
                    Top Online High-Yield
                  </div>
                  <div className="text-[10px] text-emerald-100 font-medium">
                    ({(topOnlineRate * 100).toFixed(2)}% APY)
                  </div>
                </div>

                {/* Growing Seedling Vector Illustration with Upward Arrow */}
                <div className="py-1 flex items-center justify-center">
                  <svg
                    viewBox="0 0 100 80"
                    fill="none"
                    className="w-24 h-20 overflow-visible"
                    aria-hidden="true"
                  >
                    {/* Soil mound */}
                    <path
                      d="M20 68 C35 58 65 58 80 68 Z"
                      fill="#047857"
                    />

                    {/* Seedling Stem */}
                    <path
                      d="M50 62 Q52 42 48 30"
                      stroke="#A7F3D0"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />

                    {/* Left Leaf */}
                    <path
                      d="M48 42 C40 40 38 48 48 46 Z"
                      fill="#34D399"
                    />
                    {/* Right Leaf */}
                    <path
                      d="M50 36 C58 34 62 42 50 42 Z"
                      fill="#6EE7B7"
                    />
                    {/* Top Bud */}
                    <ellipse cx="48" cy="28" rx="3.5" ry="5" fill="#34D399" />

                    {/* Upward Climbing Green Arrow */}
                    <path
                      d="M38 52 L68 22 M68 22 L56 22 M68 22 L68 34"
                      stroke="#34D399"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Earnings & Tall Rising Progress Bar */}
                <div className="space-y-2">
                  <div className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    ${topOnlineEarnings.toLocaleString()}
                    <span className="text-[11px] font-normal text-emerald-100 ml-1">
                      {timeline === 1 ? '/ year' : `in ${timeline}y`}
                    </span>
                  </div>

                  {/* Tall Rising Progress Bar */}
                  <div className="w-full bg-emerald-800/60 h-2 rounded-full overflow-hidden p-0.5">
                    <div
                      className="bg-white h-full rounded-full transition-all duration-300"
                      style={{ width: '94%' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* CARD 3: The Cost of Waiting */}
          {/* ======================================================== */}
          <div className="bg-[#0B132B] rounded-3xl p-6 sm:p-7 shadow-lg border border-slate-800 text-white flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-bold text-white text-lg sm:text-xl">
                The Cost of Waiting
              </h3>

              {/* Dynamic Big Typography */}
              <div className="mt-3 space-y-1">
                <div className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  +${extraGain.toLocaleString()} More
                </div>
                <div className="text-base sm:text-lg font-bold text-emerald-400">
                  in Your Pocket {timeline === 1 ? 'Every Year' : `over ${timeline} Years`}
                </div>
              </div>
            </div>

            {/* Flying Money into Open Wallet Vector Illustration */}
            <div className="py-2 flex items-center justify-center">
              <svg
                viewBox="0 0 160 110"
                fill="none"
                className="w-44 h-32 overflow-visible select-none"
                aria-hidden="true"
              >
                {/* Floating Dollar Bills / Banknotes with motion */}
                {/* Bill 1 (top left) */}
                <g transform="rotate(-15 35 25)">
                  <rect
                    x="20"
                    y="15"
                    width="44"
                    height="24"
                    rx="4"
                    fill="#10B981"
                    stroke="#34D399"
                    strokeWidth="1.5"
                  />
                  <circle cx="42" cy="27" r="6" stroke="#A7F3D0" strokeWidth="1.5" />
                  <text
                    x="42"
                    y="31"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="bold"
                    fill="#FFFFFF"
                  >
                    $
                  </text>
                </g>

                {/* Bill 2 (higher center) */}
                <g transform="rotate(18 85 20)">
                  <rect
                    x="65"
                    y="10"
                    width="44"
                    height="24"
                    rx="4"
                    fill="#059669"
                    stroke="#6EE7B7"
                    strokeWidth="1.5"
                  />
                  <circle cx="87" cy="22" r="6" stroke="#D1FAE5" strokeWidth="1.5" />
                  <text
                    x="87"
                    y="26"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="bold"
                    fill="#FFFFFF"
                  >
                    $
                  </text>
                </g>

                {/* Upward green growth arrow behind wallet */}
                <path
                  d="M100 65 L135 25 M135 25 L120 25 M135 25 L135 40"
                  stroke="#10B981"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Floating Gold Coin */}
                <circle cx="36" cy="65" r="7" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1.5" />
                <text
                  x="36"
                  y="69"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="bold"
                  fill="#78350F"
                >
                  $
                </text>

                {/* Open Leather Wallet */}
                {/* Wallet Back Flap */}
                <path
                  d="M48 52 C50 48 118 48 122 52 L126 95 C126 98 44 98 44 95 Z"
                  fill="#92400E"
                />
                {/* Wallet Front Pouch */}
                <path
                  d="M42 60 C42 56 128 56 128 60 L126 96 C126 100 44 100 44 96 Z"
                  fill="#B45309"
                  stroke="#78350F"
                  strokeWidth="2"
                />
                {/* Wallet Card Slot detail */}
                <path
                  d="M46 72 Q85 76 124 72"
                  stroke="#92400E"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Clasp button */}
                <circle cx="85" cy="84" r="4.5" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Vibrant Emerald CTA Button */}
            <a
              href="#rates-table"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-navy-950 hover:text-white font-black text-sm shadow-md transition-all active:scale-98 text-center"
            >
              <span>Lock In Your High Yield</span>
              <span className="text-base">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
