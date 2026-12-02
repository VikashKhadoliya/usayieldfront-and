import type { Metadata } from 'next';
import RateComparisonTable from '@/components/RateComparisonTable';
import QuickEstimator from '@/components/QuickEstimator';
import { EmeraldSquiggle } from '@/components/TactileWorkbookComponents';
import {
  convertLiveBankToOffer,
  getLiveBankRates,
  getLiveMacroRates,
} from '@/lib/rates-service';
import { getComplianceSettings } from '@/lib/cms-store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Best CD Rates (6-Month to 24-Month Terms) | USAYield',
  description:
    'Compare top fixed-rate Certificates of Deposit (CDs). Lock in guaranteed returns up to 4.90% APY before interest rate changes.',
};

export default async function CDRatesPage() {
  const [liveBanks, macro, compliance] = await Promise.all([
    getLiveBankRates(),
    getLiveMacroRates(),
    getComplianceSettings(),
  ]);
  const initialOffers = liveBanks.map(convertLiveBankToOffer);

  return (
    <div
      className="w-full min-h-screen bg-[#FAF8F5] pb-20 select-text"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <section className="pt-8 sm:pt-14 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-2 border-[#0F172A] bg-white text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
            <span className="text-amber-500 font-bold -ml-1 text-[11px]">✨</span>
            <span>📦 CERTIFICATES OF DEPOSIT (CDS)</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
            Best Certificate of{' '}
            <span className="relative inline-block">
              Deposit (CD) Rates
              <span className="absolute -bottom-1.5 left-0 w-full block">
                <EmeraldSquiggle />
              </span>
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Lock in guaranteed yields across 6-month, 1-year, and 2-year terms. Protect your savings against prospective Federal Reserve rate reductions.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <RateComparisonTable
          initialAccountType="CD"
          headline="Top Verified CD Rates Across America"
          subtitle="Filter by term duration (6 months, 12 months, 18 months, or 24 months)."
          initialOffers={initialOffers}
          initialMacro={macro}
          initialCompliance={compliance}
        />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <QuickEstimator />
      </div>
    </div>
  );
}
