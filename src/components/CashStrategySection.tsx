'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Percent,
  Clock,
  Calculator,
  ArrowRight,
  Check,
  Star,
} from 'lucide-react';

export default function CashStrategySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    const currentEl = sectionRef.current;
    if (currentEl) {
      observer.observe(currentEl);
    }

    return () => {
      if (currentEl) {
        observer.unobserve(currentEl);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Which Cash Strategy Fits Your Goals?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Whether you need instant cash access for surprises or want to lock in peak yields before interest rates drop.
          </p>
        </div>

        {/* 3-Column Equal Height Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* CARD 1: High-Yield Savings Accounts */}
          <div
            className={`flex flex-col justify-between h-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs hover:border-emerald-500/80 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out group ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="space-y-4">
              {/* Top Row: Circular Soft-Emerald Icon + Pill Tag */}
              <div className="flex items-center justify-between">
                <div className="relative w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 transition-transform duration-300 group-hover:scale-105">
                  <Percent className="w-5 h-5 stroke-[2.5]" />
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-emerald-600 rounded-full flex items-center justify-center border-2 border-white text-white">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100">
                  Best for: Instant Access
                </span>
              </div>

              {/* Title & Copy */}
              <div className="space-y-2 pt-1">
                <h3 className="text-xl font-bold text-[#0F172A] tracking-tight">
                  High-Yield Savings Accounts
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Total flexibility. Deposit and withdraw cash anytime with zero penalties while earning up to 4.85% APY. Ideal for emergency funds and everyday cash cushions.
                </p>
              </div>

              {/* Key Highlights Row */}
              <div className="flex items-center justify-between pt-3 pb-1 border-t border-slate-100 text-xs sm:text-sm font-semibold text-[#0F172A]">
                <span>$0 Minimum</span>
                <span className="text-slate-300">•</span>
                <span>No Monthly Fees</span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1 text-slate-800 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  4.8
                </span>
              </div>

              {/* Animated Visual Indicator: Instant Liquid Progress Bar */}
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                  <span>Instant Liquid</span>
                  <span className="text-emerald-700 font-bold">100% Accessible</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-[#10B981] transition-all duration-1000 ease-out"
                    style={{ width: isVisible ? '85%' : '0%' }}
                  />
                </div>
              </div>
            </div>

            {/* Bottom CTA Button */}
            <div className="pt-6 mt-auto">
              <Link
                href="/savings-rates"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-semibold text-sm shadow-xs hover:shadow-md transition-all duration-200 group/btn"
              >
                <span>Compare Top Savings Rates</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* CARD 2: Certificates of Deposit (CDs) */}
          <div
            className={`flex flex-col justify-between h-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs hover:border-emerald-500/80 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out group ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="space-y-4">
              {/* Top Row: Circular Warm-Amber Icon + Pill Tag */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 transition-transform duration-300 group-hover:scale-105">
                  <Clock className="w-5 h-5 stroke-[2.5]" />
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-100">
                  Best for: Locking Peak Yields
                </span>
              </div>

              {/* Title & Copy */}
              <div className="space-y-2 pt-1">
                <h3 className="text-xl font-bold text-[#0F172A] tracking-tight">
                  Certificates of Deposit (CDs)
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Guaranteed peace of mind. Lock in a fixed APY from 6 to 24 months. Protect your yield against future Federal Reserve rate cuts with government-backed certainty.
                </p>
              </div>

              {/* Key Highlights Row */}
              <div className="flex items-center justify-between pt-3 pb-1 border-t border-slate-100 text-xs sm:text-sm font-semibold">
                <span className="text-[#0F172A]">6-Month to 24-Month Term CD</span>
                <span className="text-slate-500 font-normal">
                  $1,000 min. <span className="text-amber-500 font-bold">★ 4.8</span>
                </span>
              </div>

              {/* Animated Visual Indicator: Fixed-Term Lock Timeline with Guaranteed Pin */}
              <div className="pt-2">
                <div className="relative h-6 flex items-center justify-center">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#0F172A] text-white shadow-xs transition-all duration-700 ease-out ${
                      isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                    }`}
                  >
                    Guaranteed Rate
                  </span>
                </div>
                <div className="relative w-full h-2 rounded-full bg-slate-100 overflow-hidden flex">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all duration-1000 ease-out"
                    style={{ width: isVisible ? '50%' : '0%' }}
                  />
                  <div
                    className="h-full bg-amber-400/80 transition-all duration-1000 ease-out delay-200"
                    style={{ width: isVisible ? '25%' : '0%' }}
                  />
                  <div className="h-full bg-slate-200 flex-1" />
                </div>
              </div>
            </div>

            {/* Bottom CTA Button */}
            <div className="pt-6 mt-auto">
              <Link
                href="/cd-rates"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-semibold text-sm shadow-xs hover:shadow-md transition-all duration-200 group/btn"
              >
                <span>Explore Guaranteed CD Terms</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* CARD 3: Compound APY Calculator */}
          <div
            className={`flex flex-col justify-between h-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs hover:border-emerald-500/80 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out group ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="space-y-4">
              {/* Top Row: Circular Soft-Teal Icon + Pill Tag */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 transition-transform duration-300 group-hover:scale-105">
                  <Calculator className="w-5 h-5 stroke-[2.5]" />
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-100">
                  Best for: Planning &amp; Modeling
                </span>
              </div>

              {/* Title & Copy */}
              <div className="space-y-2 pt-1">
                <h3 className="text-xl font-bold text-[#0F172A] tracking-tight">
                  Compound APY Calculator
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Watch your money multiply. Model monthly contribution scenarios, daily compounding effects, and multi-year wealth curves on an interactive growth chart.
                </p>
              </div>

              {/* Animated Visual Indicator: Exponential Growth Curve SVG */}
              <div className="pt-2">
                <div className="w-full h-14 rounded-lg bg-emerald-50/40 border border-emerald-100/60 p-1 flex items-end overflow-hidden">
                  <svg
                    viewBox="0 0 260 52"
                    className="w-full h-full overflow-visible"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="growthAreaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Gradient Area under Curve */}
                    <path
                      d="M 0 48 Q 130 46 260 6 L 260 52 L 0 52 Z"
                      fill="url(#growthAreaGradient)"
                      className={`transition-opacity duration-1000 ${
                        isVisible ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Exponential Line */}
                    <path
                      d="M 0 48 Q 130 46 260 6"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      style={{
                        strokeDasharray: 280,
                        strokeDashoffset: isVisible ? 0 : 280,
                        transition: 'stroke-dashoffset 1.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Bottom CTA Button */}
            <div className="pt-6 mt-auto">
              <Link
                href="/calculator"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-semibold text-sm shadow-xs hover:shadow-md transition-all duration-200 group/btn"
              >
                <span>Launch Interactive Calculator</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
