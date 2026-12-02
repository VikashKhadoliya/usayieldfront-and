import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { EmeraldSquiggle } from '@/components/TactileWorkbookComponents';
import { Users, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About USAYield | Independent US Rate Comparison Platform',
  description:
    'Learn about USAYield’s mission to help American savers maximize FDIC-insured cash yields with daily rate tracking, unbiased algorithms, and financial education.',
};

export default function AboutPage() {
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
            <span>ABOUT USAYIELD</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
            Independent US Rate Comparison &amp;{' '}
            <span className="relative inline-block">
              Editorial Standards
              <span className="absolute -bottom-1.5 left-0 w-full block">
                <EmeraldSquiggle />
              </span>
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            We built USAYield with a single objective: to empower every American household to maximize safe, government-backed interest on their hard-earned cash reserves.
          </p>
        </div>

        {/* The Problem We Solve */}
        <section className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] space-y-3">
          <h2 className="text-xl font-black text-[#0F172A] tracking-tight">
            Why We Founded USAYield
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed font-normal">
            The traditional American banking system relies on customer inertia. Mega-banks pay an average of just 0.42% APY on standard checking and savings accounts, while simultaneously charging 7% to 9% on mortgages and 20%+ on credit cards.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed font-normal">
            Meanwhile, modern FDIC-insured digital institutions pay over 4.80% APY on identical deposits with zero fees. Over 100 million American savers leave billions in lost interest on the table every year simply because comparing rates has historically been opaque, tedious, or filled with misleading teaser rates.
          </p>
        </section>

        {/* Our Vetting Criteria */}
        <section className="space-y-6">
          <h2 className="text-xl font-black text-[#0F172A] tracking-tight">
            Our 4-Point Bank Vetting Criteria
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] space-y-2">
              <div className="w-8 h-8 rounded-xl bg-[#10B981] text-white border border-[#0F172A] flex items-center justify-center font-black text-xs shadow-2xs">
                1
              </div>
              <h3 className="font-black text-[#0F172A] text-sm">
                Active FDIC/NCUA Insurance
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                We independently verify that every listed institution holds a current federal deposit insurance certificate number. No unregulated crypto products or uninsured fintechs.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] space-y-2">
              <div className="w-8 h-8 rounded-xl bg-[#10B981] text-white border border-[#0F172A] flex items-center justify-center font-black text-xs shadow-2xs">
                2
              </div>
              <h3 className="font-black text-[#0F172A] text-sm">
                Zero Hidden Maintenance Fees
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                We prioritize accounts with $0 monthly maintenance fees and clear fee schedules, eliminating nuisance fees that erode compound growth.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] space-y-2">
              <div className="w-8 h-8 rounded-xl bg-[#10B981] text-white border border-[#0F172A] flex items-center justify-center font-black text-xs shadow-2xs">
                3
              </div>
              <h3 className="font-black text-[#0F172A] text-sm">
                Consistent Long-Term Rates
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                We distinguish between genuine, long-term competitive yields and temporary 30-day teaser gimmicks that crash after account opening.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] space-y-2">
              <div className="w-8 h-8 rounded-xl bg-[#10B981] text-white border border-[#0F172A] flex items-center justify-center font-black text-xs shadow-2xs">
                4
              </div>
              <h3 className="font-black text-[#0F172A] text-sm">
                High Liquidity &amp; Fast Transfers
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Emergency funds must be accessible. We assess ACH clearing speeds, withdrawal maximums, and customer support responsiveness.
              </p>
            </div>
          </div>
        </section>

        {/* Editorial Team */}
        <section className="bg-[#FEF9EE] p-6 sm:p-8 rounded-3xl border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] space-y-4">
          <div className="flex items-center gap-2 text-[#0F172A] font-black text-lg">
            <Users className="w-5 h-5 text-emerald-700" />
            <span>USAYield Research &amp; Editorial Board</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            Our editorial and research team comprises seasoned consumer banking analysts and financial technologists based across the United States. We track Federal Reserve FOMC rate decisions, analyze bank 10-K filings, and continuously verify Truth in Savings disclosures to ensure our readers have real-time rate clarity.
          </p>
          <div className="pt-2 flex items-center gap-4 text-xs font-black">
            <Link
              href="/contact"
              className="text-emerald-800 hover:text-emerald-950 underline underline-offset-2"
            >
              Contact Our Editorial Team &rarr;
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
