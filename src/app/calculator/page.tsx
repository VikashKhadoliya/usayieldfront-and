import type { Metadata } from 'next';
import CompoundCalculator from '@/components/CompoundCalculator';
import { getLiveBankRates, getLiveMacroRates } from '@/lib/rates-service';
import {
  EmeraldSquiggle,
  RuleOf72Sketch,
  CompoundingFrequencyDoodle,
  NotebookAccordion,
} from '@/components/TactileWorkbookComponents';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Compound Interest & APY Calculator (Daily & Monthly) | USAYield',
  description:
    'Free compound interest and APY calculator. Calculate exact growth projections with custom initial deposits, monthly contributions, and compounding frequencies. 100% private and client-side.',
  keywords: [
    'compound interest calculator',
    'apy calculator',
    'savings interest calculator',
    'monthly contribution growth calculator',
    'daily compounding interest formula',
    'high yield savings interest calculator',
  ],
};

export default async function CalculatorPage() {
  const [liveBanks, macro] = await Promise.all([
    getLiveBankRates(),
    getLiveMacroRates(),
  ]);
  const topApy =
    liveBanks.length > 0 ? Math.max(...liveBanks.map((b) => Number(b.apy))) : 4.75;

  const faqs = [
    {
      q: 'How does daily compounding differ from monthly compounding?',
      a: 'Daily compounding applies the interest calculation 365 times per year, meaning each day’s earned interest immediately becomes part of the balance that earns interest tomorrow. Monthly compounding calculates interest 12 times per year. For typical consumer balances over 5 to 10 years, daily compounding produces a modestly higher effective return.',
    },
    {
      q: 'What is the formula behind this compound interest calculator?',
      a: 'The calculator models the standard compound interest formula: A = P(1 + r/n)^(nt) for the principal, plus the future value of a series of monthly contributions PMT × [((1 + r/n)^(nt) - 1) / (r/n)], where P is initial deposit, r is the annual interest rate, n is the compounding frequency per year, and t is time in years.',
    },
    {
      q: 'Are calculator inputs saved or stored on any server?',
      a: 'No. All calculations are executed strictly within your web browser using client-side JavaScript. USAYield does not record, log, or transmit your financial balances or personal scenarios.',
    },
    {
      q: 'How can I lock in the APY percentage used in my calculation?',
      a: 'To lock in a guaranteed fixed APY that cannot change, you can open a fixed-term Certificate of Deposit (CD). If you prefer complete liquidity to withdraw or deposit funds anytime, high-yield savings accounts offer floating variable APYs.',
    },
  ];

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
      <section className="pt-8 sm:pt-14 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-2 border-[#0F172A] bg-white text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A]">
            <span className="text-amber-500 font-bold -ml-1 text-[11px]">✨</span>
            <span>
              🔢 INTERACTIVE CALCULATOR &bull; TOP APY {topApy.toFixed(2)}% &bull; FED {macro.fedFundsRate.toFixed(2)}%
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight leading-tight">
            Compound Interest &amp;{' '}
            <span className="relative inline-block">
              APY Calculator
              <span className="absolute -bottom-1.5 left-0 w-full block">
                <EmeraldSquiggle />
              </span>
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Model your wealth accumulation over time. Adjust starting principal, monthly recurring additions, APY percentages, and compounding intervals to see real-time growth curves.
          </p>
        </div>
      </section>

      {/* MAIN INTERACTIVE CALCULATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <CompoundCalculator defaultApy={topApy} />
      </section>

      {/* EDUCATIONAL & SKETCHBOOK GUIDANCE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="max-w-5xl mx-auto space-y-10">
          <CompoundingFrequencyDoodle />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border-2 border-[#0F172A] bg-white p-6 shadow-[3px_3px_0px_#0F172A] space-y-3">
              <h3 className="text-base font-black text-[#0F172A] tracking-tight">
                The Compounding Flywheel
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Compound interest is often referred to as exponential growth. Unlike simple interest, which only pays returns on the original deposit, compound interest pays you interest on your accumulated interest. Over 5, 10, or 20 years, the interest portion of your balance eventually surpasses the original money you put in.
              </p>
              <div className="pt-2">
                <RuleOf72Sketch />
              </div>
            </div>

            <div className="rounded-2xl border-2 border-[#0F172A] bg-[#FEF9EE] p-6 shadow-[3px_3px_0px_#0F172A] space-y-3">
              <h3 className="text-base font-black text-[#0F172A] tracking-tight">
                Tips for Maximizing Annual Yield
              </h3>
              <ul className="space-y-2 text-xs font-semibold text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-black">✓</span>
                  <span>
                    <strong>Automate Payday Transfers:</strong> Even $100/mo creates a steeper curve over 5 years.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-black">✓</span>
                  <span>
                    <strong>Demand Daily Compounding:</strong> 365 daily calculations maximize total pennies credited.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-black">✓</span>
                  <span>
                    <strong>Lock In When Fed Cuts:</strong> Use fixed CDs to lock top yields before interest rates drop.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-200 border-2 border-[#0F172A] text-xs font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A] select-none">
                <span>❓</span>
                <span>Q&amp;A</span>
              </div>
              <h3 className="text-xl font-black text-[#0F172A] tracking-tight">
                Frequently Asked Questions About Compound Yield
              </h3>
            </div>

            <NotebookAccordion items={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
