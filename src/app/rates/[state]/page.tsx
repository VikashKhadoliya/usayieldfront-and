import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  US_STATES,
  calculateAnnualEarnings,
} from '@/data/usayieldData';
import {
  convertLiveBankToOffer,
  getLiveBankRates,
  getLiveMacroRates,
  getLiveStateRates,
  INITIAL_VERIFIED_BANKS,
} from '@/lib/rates-service';
import { getComplianceSettings } from '@/lib/cms-store';
import RateComparisonTable from '@/components/RateComparisonTable';
import QuickEstimator from '@/components/QuickEstimator';
import RateAlertBar from '@/components/RateAlertBar';
import {
  EmeraldSquiggle,
  NotebookAccordion,
  PaperclipDoodle,
} from '@/components/TactileWorkbookComponents';
import {
  MapPin,
  ArrowRight,
  Info,
} from 'lucide-react';

interface Props {
  params: {
    state: string;
  };
}

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return US_STATES.map((state) => ({
    state: state.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const state = US_STATES.find((s) => s.slug === params.state);
  if (!state) {
    return {
      title: 'State Rates Not Found | USAYield',
    };
  }

  const topApy = Math.max(...INITIAL_VERIFIED_BANKS.map((o) => o.apy));
  const title = `Best High-Yield Savings & CD Rates in ${state.name} (Nov 2026) | USAYield`;
  const description = `Compare the highest FDIC-insured bank rates available to ${state.name} residents. Discover APYs up to ${topApy.toFixed(2)}%, state tax rules, and local branch rate comparisons.`;

  return {
    title,
    description,
    keywords: [
      `best savings accounts ${state.name}`,
      `best cd rates ${state.name}`,
      `high yield savings ${state.name}`,
      `fdic bank rates ${state.abbreviation}`,
      `interest tax ${state.name}`,
    ],
    openGraph: {
      title,
      description,
      type: 'article',
      url: `https://usayield.com/rates/${state.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function StateRatePage({ params }: Props) {
  const state = US_STATES.find((s) => s.slug === params.state);

  if (!state) {
    notFound();
  }

  const [liveBanks, liveStates, macro, compliance] = await Promise.all([
    getLiveBankRates(),
    getLiveStateRates(),
    getLiveMacroRates(),
    getComplianceSettings(),
  ]);

  const liveState = liveStates.find((s) => s.slug === state.slug);
  const topApy =
    liveState?.top_available_apy ||
    (liveBanks.length > 0 ? Math.max(...liveBanks.map((o) => o.apy)) : 4.85);
  const localAvgApy =
    liveState?.local_avg_apy ?? state.localizedSummaryStats.avgLocalBranchApy;
  const stateTaxRate =
    liveState !== undefined
      ? liveState.state_tax_rate
      : state.hasStateIncomeTax
      ? parseFloat(state.topMarginalRate) || 4.5
      : 0;

  const earningsOn10k = calculateAnnualEarnings(10000, topApy);
  const localEarningsOn10k = calculateAnnualEarnings(10000, localAvgApy);
  const extraGain = earningsOn10k - localEarningsOn10k;

  // JSON-LD structured data for programmatic SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FinancialProduct',
    name: `High-Yield Savings & CD Rates in ${state.name}`,
    description: `Comparison of top FDIC-insured savings accounts and CDs for residents of ${state.name}.`,
    provider: {
      '@type': 'Organization',
      name: 'USAYield',
      url: 'https://usayield.com',
    },
    annualPercentageRate: topApy,
    areaServed: {
      '@type': 'State',
      name: state.name,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: state.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  // Convert state FAQs to NotebookAccordion format
  const accordionItems = state.faqs.map((f) => ({
    q: f.question,
    a: f.answer,
  }));

  // Nearby/related states from same region
  const siblingStates = US_STATES.filter(
    (s) => s.region === state.region && s.slug !== state.slug
  ).slice(0, 4);

  return (
    <div
      className="w-full min-h-screen bg-[#FAF8F5] pb-20 select-text"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* JSON-LD Script Tags */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ----------------------------------------------------------------- */}
      {/* BREADCRUMB & STATE HERO HEADER                                    */}
      {/* ----------------------------------------------------------------- */}
      <section className="pt-8 sm:pt-12 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Capsule */}
        <nav className="inline-flex items-center space-x-2 text-xs font-bold text-slate-500 bg-white/90 px-3.5 py-1.5 rounded-full border border-slate-200 mb-6 shadow-2xs">
          <Link href="/" className="hover:text-[#0F172A] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/rates" className="hover:text-[#0F172A] transition-colors">
            State Rates
          </Link>
          <span>/</span>
          <span className="text-[#0F172A] font-black">{state.name}</span>
        </nav>

        <div className="max-w-4xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#0F172A] text-xs font-black border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              <span>{state.name} ({state.abbreviation}) &bull; {state.region} Region</span>
            </span>
            {liveState?.custom_badge && (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 text-xs font-black border-2 border-[#0F172A]">
                {liveState.custom_badge}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
            Best High-Yield Savings &amp;{' '}
            <span className="relative inline-block">
              CD Rates in {state.name}
              <span className="absolute -bottom-1.5 left-0 w-full block">
                <EmeraldSquiggle />
              </span>
            </span>
          </h1>

          {/* Dynamic programmatic intro paragraph */}
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            For cash savers in {state.name}, today&apos;s top nationwide online banks offer yields up to{' '}
            <strong className="text-emerald-700 font-black">{topApy.toFixed(2)}% APY</strong>. Depositing $10,000 can generate approximately{' '}
            <strong className="text-[#0F172A] font-black">${earningsOn10k.toLocaleString()} in annual interest</strong>, compared to just{' '}
            ${localEarningsOn10k.toLocaleString()} at traditional {state.name} brick-and-mortar branches paying around {localAvgApy.toFixed(2)}% APY.
          </p>
        </div>

        {/* Local State Metrics Grid: Tactile Workbook Dossier Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          <div className="bg-white p-4.5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
              Top Online APY
            </span>
            <div className="text-2xl font-black text-emerald-600 mt-1">
              {topApy.toFixed(2)}%
            </div>
            <span className="text-[11px] text-slate-600 font-bold">100% FDIC Insured</span>
          </div>

          <div className="bg-white p-4.5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
              Local Branch Average
            </span>
            <div className="text-2xl font-black text-slate-700 mt-1">
              {localAvgApy.toFixed(2)}%
            </div>
            <span className="text-[11px] text-slate-600 font-bold">Brick &amp; Mortar</span>
          </div>

          <div className="bg-[#FEF9EE] p-4.5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#10B981]">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 block">
              Potential Extra Gain
            </span>
            <div className="text-2xl font-black text-[#0F172A] mt-1">
              +${extraGain}/yr
            </div>
            <span className="text-[11px] text-emerald-700 font-black">Based on $10k</span>
          </div>

          <div className="bg-white p-4.5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
              State Tax on Interest
            </span>
            <div className="text-2xl font-black text-[#0F172A] mt-1">
              {stateTaxRate > 0 ? `${stateTaxRate}%` : '0.0%'}
            </div>
            <span className="text-[11px] text-slate-600 font-bold">
              {stateTaxRate > 0 ? 'Taxable as Ordinary Income' : 'Zero State Income Tax'}
            </span>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* LIVE INTERACTIVE RATE COMPARISON TABLE                            */}
      {/* ----------------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RateComparisonTable
          initialStateSlug={state.slug}
          headline={`Verified Savings & CD Offers for ${state.name}`}
          subtitle={`All listed banks accept digital applications from residents of ${state.name} with full federal FDIC protection.`}
          initialOffers={liveBanks.map(convertLiveBankToOffer)}
          initialMacro={macro}
          initialCompliance={compliance}
        />
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* STATE SPECIFIC TAX & BANKING GUIDE (Tactile Notebook Dossier)     */}
      {/* ----------------------------------------------------------------- */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Detailed State Overview Card */}
          <div className="relative bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏛️</span>
              <h2 className="text-xl font-black text-[#0F172A] tracking-tight">
                Banking &amp; Cash Yields in {state.name}
              </h2>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">
              {state.overviewParagraph}
            </p>
            {state.localizedSummaryStats.financialHubs.length > 0 && (
              <div className="pt-2">
                <span className="text-xs font-black text-[#0F172A] uppercase tracking-wider">
                  Major Metropolitan Financial Centers:
                </span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {state.localizedSummaryStats.financialHubs.map((hub) => (
                    <span
                      key={hub}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 border border-[#0F172A]/30 text-[#0F172A] text-xs font-bold"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* State Tax Guidance Note Card with Paperclip */}
          <div className="relative bg-[#FEF9EE] p-6 sm:p-8 rounded-3xl border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] space-y-3">
            <div className="absolute -top-3.5 right-8 select-none">
              <PaperclipDoodle className="w-6 h-9 text-slate-800" />
            </div>

            <div className="flex items-center gap-2 text-[#0F172A]">
              <Info className="w-5 h-5 text-emerald-700" />
              <h3 className="text-lg font-black tracking-tight">
                {state.name} State Tax Treatment of Bank Interest
              </h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">
              {state.taxGuidance}
            </p>
            <div className="p-3.5 bg-white/80 rounded-xl border border-[#0F172A]/20 text-xs text-slate-600 font-medium">
              <strong>Federal vs State Reporting:</strong> Every January, your bank issues IRS Form 1099-INT detailing interest paid over $10. In {state.name}, this income is combined with federal adjusted gross income for state tax calculations.
            </div>
          </div>

          {/* Programmatic FAQ Accordion for State */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-200 border-2 border-[#0F172A] text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A] select-none">
                <span>❓</span>
                <span>Q&amp;A</span>
              </div>
              <h3 className="text-xl font-black text-[#0F172A] tracking-tight">
                Frequently Asked Questions for {state.name} Depositors
              </h3>
            </div>

            <NotebookAccordion items={accordionItems} />
          </div>

          {/* Sibling States from Same Region */}
          {siblingStates.length > 0 && (
            <div className="pt-6 border-t-2 border-[#0F172A]/10 space-y-3">
              <h4 className="text-xs font-black text-[#0F172A] uppercase tracking-wider">
                Compare Other {state.region} States
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {siblingStates.map((sib) => (
                  <Link
                    key={sib.slug}
                    href={`/rates/${sib.slug}`}
                    className="p-3 bg-white rounded-xl border-2 border-[#0F172A] shadow-xs hover:bg-[#10B981] hover:text-white transition-all text-xs font-black text-[#0F172A] flex items-center justify-between"
                  >
                    <span>{sib.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Localized State Rate Alerts Bar */}
          <div className="pt-4 border-t-2 border-[#0F172A]/10">
            <RateAlertBar
              stateName={state.name}
              stateSlug={state.slug}
              defaultApy={topApy}
            />
          </div>
        </div>
      </section>

      {/* Embedded Quick Estimator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <QuickEstimator />
      </div>
    </div>
  );
}
