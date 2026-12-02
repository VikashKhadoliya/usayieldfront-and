import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllArticles } from '@/lib/cms-store';
import { Clock, ArrowRight } from 'lucide-react';
import {
  EmeraldSquiggle,
  VerticalSpiralRings,
  PaperclipDoodle,
} from '@/components/TactileWorkbookComponents';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Personal Finance & Banking Guides | USAYield Learn',
  description:
    'Authoritative, educational guides on APY, compound interest, FDIC insurance rules, CD laddering, and choosing the best online banks in the United States.',
};

export default async function LearnHubPage() {
  const articles = await getAllArticles(false);

  return (
    <div
      className="w-full min-h-screen bg-[#FAF8F5] pb-20 select-text"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* HEADER & HERO */}
      <section className="pt-8 sm:pt-14 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-2 border-[#0F172A] bg-white text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
            <span className="text-amber-500 font-bold -ml-1 text-[11px]">✨</span>
            <span>📖 INDEPENDENT FINANCIAL EDUCATION</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
            Personal Finance &amp; High-Yield{' '}
            <span className="relative inline-block">
              Banking Guides
              <span className="absolute -bottom-1.5 left-0 w-full block">
                <EmeraldSquiggle />
              </span>
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Master the mechanics of cash preservation. From understanding daily compounding math and the Rule of 72 to maximizing multi-million dollar FDIC insurance coverage.
          </p>
        </div>
      </section>

      {/* ARTICLES TACTILE WORKBOOK GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {articles.map((article, idx) => {
            const isAlt = idx % 2 === 1;
            return (
              <article
                key={article.slug}
                className={`group relative rounded-2xl border-2 border-[#0F172A] p-6 sm:p-7 shadow-[4px_4px_0px_#0F172A] hover:-translate-y-1.5 hover:shadow-[6px_6px_0px_#10B981] transition-all duration-200 flex flex-col justify-between space-y-6 ${
                  isAlt ? 'bg-[#FEF9EE]' : 'bg-white'
                }`}
              >
                {!isAlt ? (
                  <VerticalSpiralRings count={8} />
                ) : (
                  <div className="absolute -top-3.5 right-6 z-10 select-none">
                    <PaperclipDoodle className="w-5 h-9 text-slate-700" />
                  </div>
                )}

                <div className={`space-y-4 ${!isAlt ? 'pl-2' : ''}`}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-0.5 rounded-full border border-[#0F172A] bg-white text-[#0F172A] font-black text-[10px] uppercase tracking-wider">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-600 font-bold text-xs">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{article.read_time} min read</span>
                    </div>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] leading-snug group-hover:text-emerald-700 transition-colors">
                    <Link href={`/learn/${article.slug}`}>{article.title}</Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {article.excerpt}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t-2 border-[#0F172A]/10 flex items-center justify-between ${
                    !isAlt ? 'pl-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-7 h-7 rounded-lg bg-white border border-[#0F172A] text-emerald-700 flex items-center justify-center font-black shadow-2xs">
                      ✓
                    </div>
                    <div>
                      <span className="font-black text-[#0F172A] text-xs block">
                        {article.author}
                      </span>
                      <span className="text-[10px] text-slate-500 font-bold block">
                        {article.author_role || 'Banking & Yield Analysts'}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/learn/${article.slug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-[#0F172A] bg-emerald-50 text-emerald-950 font-black text-xs shadow-2xs hover:bg-[#10B981] hover:text-white transition-all"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* TACTILE CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="rounded-3xl border-2 border-[#0F172A] bg-[#0F172A] p-7 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-[5px_5px_0px_#10B981] relative overflow-hidden">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-900/60 border border-emerald-500/40 text-[10px] font-black text-emerald-400">
              <span>★</span>
              <span>PUT KNOWLEDGE INTO PRACTICE</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Ready to Maximize Your Interest Earnings?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Compare today&apos;s highest yielding verified FDIC savings and CD accounts. 100% independent comparison with daily audits.
            </p>
          </div>

          <Link
            href="/#rates-table"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm border-2 border-white shadow-[3px_3px_0px_#FFFFFF] hover:translate-x-0.5 hover:translate-y-0.5 transition-all whitespace-nowrap shrink-0"
          >
            <span>Compare Live Rates</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
