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
  title: 'Best High-Yield Savings Accounts (2026) | USAYield',
  description:
    'Compare the highest yielding FDIC-insured online savings accounts in the US. Find APYs up to 4.85% with zero fees and no minimum deposit.',
};

export default async function SavingsRatesPage() {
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
            <span>🏛️ HIGH-YIELD SAVINGS ACCOUNTS</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
            Best High-Yield{' '}
            <span className="relative inline-block">
              Savings Accounts
              <span className="absolute -bottom-1.5 left-0 w-full block">
                <EmeraldSquiggle />
              </span>
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Compare top nationally chartered online savings accounts. Keep your emergency fund 100% liquid while outpacing inflation.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <RateComparisonTable
          initialAccountType="High-Yield Savings"
          headline="Top High-Yield Savings Accounts"
          subtitle="Ranked by verified APY, customer satisfaction, and low deposit hurdles."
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
