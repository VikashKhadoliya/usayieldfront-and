import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getLiveBankRates, getLiveStateRates } from '@/lib/rates-service';
import StateGrid from '@/components/StateGrid';
import { EmeraldSquiggle } from '@/components/TactileWorkbookComponents';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'All 50 US State High-Yield Savings & CD Rates Directory | USAYield',
  description:
    'Compare top FDIC-insured high-yield savings and CD rates across all 50 US states. Review state income tax rules, local branch averages, and unlock maximum cash yield.',
};

export default async function AllStatesRatesIndexPage() {
  const [liveBanks, liveStates] = await Promise.all([
    getLiveBankRates(),
    getLiveStateRates(),
  ]);

  const topApy =
    liveBanks.length > 0 ? Math.max(...liveBanks.map((o) => Number(o.apy))) : 4.85;
  const noIncomeTaxStates = liveStates.filter((s) => Number(s.state_tax_rate) === 0);

  return (
    <div
      className="w-full min-h-screen bg-[#FAF8F5] pb-20 select-text"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* DIRECTORY HERO HEADER */}
      <section className="pt-8 sm:pt-14 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-2 border-[#0F172A] bg-white text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
            <span className="text-amber-500 font-bold -ml-1 text-[11px]">✨</span>
            <span>📦 50 STATES DIRECTORY</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
            State-by-State{' '}
            <span className="relative inline-block">
              Savings &amp; CD Rates
              <span className="absolute -bottom-1.5 left-0 w-full block">
                <EmeraldSquiggle />
              </span>
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            While top online banks offer national availability with rates up to {topApy.toFixed(2)}% APY, state tax rules and local brick-and-mortar averages vary widely. Select your state below to review localized earnings projections.
          </p>
        </div>
      </section>

      {/* NO STATE INCOME TAX CALLOUT CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="bg-[#FEF9EE] border-2 border-[#0F172A] rounded-2xl p-6 sm:p-7 shadow-[4px_4px_0px_#0F172A] space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏛️</span>
            <h2 className="text-base font-black text-[#0F172A]">
              Tax-Free Yields: States with No Personal Income Tax on Bank Interest
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            Residents in these states owe <strong>0% in state income tax</strong> on bank savings and CD yields (federal taxes still apply):
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {noIncomeTaxStates.map((st) => (
              <Link
                key={st.slug}
                href={`/rates/${st.slug}`}
                className="px-3 py-1.5 bg-white border-2 border-[#0F172A] rounded-xl text-xs font-black text-[#0F172A] shadow-xs hover:bg-[#10B981] hover:text-white hover:border-[#0F172A] transition-all"
              >
                {st.state_name} ({st.state_code})
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StateGrid />
    </div>
  );
}
