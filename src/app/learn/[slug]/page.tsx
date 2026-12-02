import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug } from '@/lib/cms-store';
import { getLiveBankRates, convertLiveBankToOffer } from '@/lib/rates-service';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import {
  EmeraldSquiggle,
  PaperclipDoodle,
  VerticalSpiralRings,
  PencilSketchSVG,
  TargetDartboardDoodle,
  RuleOf72Sketch,
  CompoundingFrequencyDoodle,
  TactileSpiralSidebarWidget,
  NotebookAccordion,
} from '@/components/TactileWorkbookComponents';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug, false);
  if (!article) {
    return {
      title: 'Article Not Found | USAYield',
    };
  }

  return {
    title: article.meta_title || `${article.title} | USAYield Guide`,
    description: article.meta_description || article.excerpt,
    keywords: [
      article.title,
      article.category,
      'personal finance guide',
      'high yield savings guide',
      'bankrate comparison',
    ],
    openGraph: {
      title: article.meta_title || article.title,
      description: article.meta_description || article.excerpt,
      type: 'article',
      publishedTime: article.published_at,
      authors: [article.author],
      url: `https://usayield.com/learn/${article.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.meta_title || article.title,
      description: article.meta_description || article.excerpt,
    },
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const article = await getArticleBySlug(params.slug, false);

  if (!article) {
    notFound();
  }

  const liveBanks = await getLiveBankRates();
  const liveOffers = liveBanks.map(convertLiveBankToOffer);

  const titleWords = article.title.split(' ');
  const mainTitlePrefix = titleWords.slice(0, -3).join(' ');
  const mainTitleSquiggle = titleWords.slice(-3).join(' ');

  const defaultFaqs = [
    {
      q: 'Does APY change on a high-yield savings account?',
      a: 'Yes. Unlike fixed-rate Certificates of Deposit (CDs), high-yield savings accounts carry variable APYs that move in response to changes in the Federal Reserve Federal Funds Target Rate.',
    },
    {
      q: 'How do I calculate my estimated monthly savings yield?',
      a: 'To calculate your monthly yield, multiply your current deposit balance by the APY, then divide by 12. Alternatively, our interactive APY Calculator models daily compounding with zero manual math.',
    },
    {
      q: 'Are interest earnings on savings accounts federally taxable?',
      a: 'Yes. In the United States, bank interest earned is treated as ordinary income and is taxable at both federal and applicable state income tax rates. Banks issue a Form 1099-INT if you earn $10 or more in interest annually.',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Organization',
      name: article.author,
      url: 'https://usayield.com/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'USAYield',
      logo: {
        '@type': 'ImageObject',
        url: 'https://usayield.com/logo.png',
      },
    },
    datePublished: article.published_at,
    dateModified: article.updated_at,
    mainEntityOfPage: `https://usayield.com/learn/${article.slug}`,
  };

  return (
    <div
      className="w-full min-h-screen bg-[#FAF8F5] pb-20 select-text"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ARTICLE HEADER & HERO */}
      <header className="pt-8 sm:pt-12 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-2 border-[#0F172A] bg-white text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
              <span className="text-amber-500 font-bold -ml-1 text-[11px]">✨</span>
              <span>✏️ {article.category.toUpperCase()}</span>
            </div>

            <nav className="flex items-center space-x-2 text-xs font-bold text-slate-500 bg-white/80 px-3 py-1 rounded-full border border-slate-200">
              <Link href="/" className="hover:text-[#0F172A] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/learn" className="hover:text-[#0F172A] transition-colors">
                Learn
              </Link>
              <span>/</span>
              <span className="text-[#0F172A] truncate max-w-[220px] sm:max-w-xs">
                {article.title}
              </span>
            </nav>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
              {mainTitlePrefix ? `${mainTitlePrefix} ` : ''}
              <span className="relative inline-block">
                {mainTitleSquiggle || article.title}
                <span className="absolute -bottom-1.5 left-0 w-full block">
                  <EmeraldSquiggle />
                </span>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal max-w-3xl">
              {article.excerpt}
            </p>
          </div>

          <div className="relative inline-flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3.5 sm:px-5 sm:py-3 rounded-2xl bg-white border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] max-w-2xl">
            <div className="space-y-0.5">
              <div className="text-xs sm:text-sm font-black text-[#0F172A] flex items-center gap-1.5">
                <span>{article.author}</span>
                <span className="text-slate-400 font-normal">&bull;</span>
                <span className="text-emerald-700 font-bold text-xs">
                  ✓ Reviewed by {article.reviewed_by || 'Independent Rate Review Board'}
                </span>
              </div>
              <div className="text-[11px] font-bold text-slate-500 flex items-center gap-2">
                <span>
                  Updated{' '}
                  {new Date(article.updated_at).toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
                <span>&bull;</span>
                <span>🕒 {article.read_time} min read</span>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 select-none shrink-0 pr-1">
              <PencilSketchSVG className="w-20 h-6 -rotate-3" />
              <span className="text-amber-500 font-bold text-xs">✨</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN TWO-COLUMN CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <main className="lg:col-span-8 space-y-10">
            {/* Top Manila Post-it Card */}
            <div className="relative rounded-2xl border-2 border-[#0F172A] bg-[#FEF9EE] p-6 shadow-[4px_4px_0px_#0F172A] -rotate-0.5 hover:rotate-0 transition-transform">
              <div className="absolute -top-4 left-6 z-20 select-none">
                <PaperclipDoodle className="w-6 h-10 text-slate-800" />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-1">
                <div className="space-y-2 max-w-md">
                  <h3 className="text-lg font-black text-[#0F172A] tracking-tight">
                    Always Compare APY, Not APR
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    When evaluating high-yield savings accounts and CDs, always insist on{' '}
                    <strong>APY (Annual Percentage Yield)</strong>. Unlike nominal APR, APY accounts
                    for the exponential power of compounding interest over a full 365-day year.
                  </p>
                </div>

                <div className="shrink-0 flex flex-col items-center select-none">
                  <TargetDartboardDoodle className="w-20 h-20 -rotate-6" />
                  <span className="text-[10px] font-black text-[#0F172A] mt-1 italic">
                    Compound Target 🎯
                  </span>
                </div>
              </div>
            </div>

            {/* Dynamic CMS Markdown Content */}
            <article className="bg-white rounded-3xl border-2 border-[#0F172A] p-6 sm:p-8 shadow-[4px_4px_0px_#0F172A]">
              <MarkdownRenderer content={article.content} />
            </article>

            {/* Two-Column Tactile Index Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="relative rounded-2xl border-2 border-[#0F172A] bg-white p-6 shadow-[3px_3px_0px_#0F172A] overflow-hidden">
                <VerticalSpiralRings count={7} />
                <div className="pl-3 space-y-3">
                  <h3 className="text-base font-black text-[#0F172A] tracking-tight">
                    The Rule of 72
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    A quick mathematical shortcut to calculate how many years it takes for your deposit balance to double at a given APY.
                  </p>
                  <div className="pt-2">
                    <RuleOf72Sketch />
                  </div>
                  <div className="text-[11px] font-bold text-slate-500 pt-1">
                    At 4.50% APY: 72 &divide; 4.5 = <strong>16 years to double</strong>.
                  </div>
                </div>
              </div>

              <div className="relative rounded-2xl border-2 border-[#0F172A] bg-white p-6 shadow-[3px_3px_0px_#0F172A] overflow-hidden">
                <VerticalSpiralRings count={7} />
                <div className="pl-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black text-[#0F172A] tracking-tight">
                      Key Takeaways
                    </h3>
                    <span className="text-amber-500 font-bold text-xs select-none">⭐ ✨</span>
                  </div>
                  <ul className="space-y-2 text-xs font-semibold text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-black shrink-0">☑</span>
                      <span>Daily Compounding: Earn interest every 24 hours on your balance.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-black shrink-0">☑</span>
                      <span>Zero Penalty Liquidity: Online HYSAs allow flexible withdrawals.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-black shrink-0">☑</span>
                      <span>FDIC Protection: Up to $250,000 guaranteed per institution.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <CompoundingFrequencyDoodle />
            </div>

            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-200 border-2 border-[#0F172A] text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A] select-none">
                  <span>❓</span>
                  <span>Q&amp;A</span>
                </div>
                <h3 className="text-xl font-black text-[#0F172A] tracking-tight">
                  Frequently Asked Questions
                </h3>
              </div>

              <NotebookAccordion items={defaultFaqs} />
            </div>

            <div className="pt-8 border-t-2 border-[#0F172A]/10 flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
              <Link
                href="/learn"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border-2 border-[#0F172A] text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-xs transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Guides</span>
              </Link>

              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border-2 border-[#0F172A] text-xs font-black text-emerald-950 shadow-[2px_2px_0px_#0F172A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-xs transition-all"
              >
                <span className="relative inline-block">
                  Try APY Calculator
                  <span className="absolute -bottom-1 left-0 w-full block">
                    <EmeraldSquiggle className="w-full h-2" />
                  </span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-700" />
              </Link>
            </div>
          </main>

          <aside className="lg:col-span-4 sticky top-24">
            <TactileSpiralSidebarWidget offers={liveOffers} />
          </aside>
        </div>
      </div>
    </div>
  );
}
