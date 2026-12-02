import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, HelpCircle } from 'lucide-react';
import { getComplianceSettings } from '@/lib/cms-store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Financial & Affiliate Disclaimer | USAYield',
  description:
    'USAYield Financial Advice Disclaimer and Advertiser Disclosure. Explaining our editorial independence, affiliate compensation, and FDIC insurance guidelines.',
};

export default async function DisclaimerPage() {
  const compliance = await getComplianceSettings();
  return (
    <div className="w-full bg-white py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>Important Financial Disclosures</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            Financial &amp; Affiliate Disclaimer
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: November 27, 2026
          </p>
        </div>

        {/* Prominent Full Disclosure Callout */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-navy-900 font-bold text-base">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            <span>US Financial &amp; Advertiser Disclosure</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {compliance.ftcDisclosureFull}
          </p>
          <div className="pt-3 border-t border-slate-200">
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Not Financial, Legal, or Tax Advice:</strong> The rates, APY projections, compound interest estimates, and tax summaries presented across USAYield.com are for informational and educational purposes only. Rates are subject to change by financial institutions at any time without notice. Annual Percentage Yields (APYs) are variable for high-yield savings accounts and fixed for the stated duration of certificates of deposit. Bank deposits are FDIC-insured up to $250,000 per depositor, per insured institution, for each account ownership category. Always verify current terms and rates directly on the official website of the offering financial institution before opening an account.
            </p>
          </div>
        </div>

        {/* Detailed Disclaimer Sections */}
        <div className="space-y-8 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">
              1. Not Financial, Legal, or Tax Advice
            </h2>
            <p>
              USAYield is not an investment advisor, bank, broker-dealer, certified financial planner (CFP), or certified public accountant (CPA). The calculations and projections provided by our comparison tables and APY calculators do not constitute personalized financial planning, fiduciary advice, or tax consulting.
            </p>
            <p>
              Every individual’s financial situation, tax bracket, liquidity needs, and risk tolerance are unique. Before executing any financial decision or opening a banking account, you should conduct independent due diligence and consider consulting a qualified CPA or licensed financial advisor.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">
              2. Advertiser &amp; Affiliate Compensation Disclosure
            </h2>
            <p>
              How does USAYield stay 100% free for consumers? We may receive affiliate referral compensation from certain financial institutions and partner networks when a visitor clicks an &ldquo;Open Account&rdquo; link and completes an application.
            </p>
            <p>
              <strong>Impact on Placement:</strong> This compensation may impact the placement, ordering, or visual presentation of financial offers within our comparison tables. However, affiliate partnerships do not dictate our editorial ratings, APY calculations, or mathematical formulas. We do not include every financial institution or every deposit product available in the United States.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">
              3. Rate Accuracy &amp; Verification Notice
            </h2>
            <p>
              Annual Percentage Yields (APYs), minimum deposit thresholds, bonus terms, and fee structures change frequently based on macroeconomic conditions, Federal Reserve interest rate decisions, and institutional policy.
            </p>
            <p>
              While USAYield strives to maintain up-to-date and accurate data through daily audits, rates displayed on USAYield.com are subject to change without notice. Always verify current interest rates, fee disclosures, and deposit agreements directly on the official website of the offering financial institution prior to funding an account.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">
              4. FDIC &amp; NCUA Insurance Limits
            </h2>
            <p>
              Federal deposit insurance guarantees apply up to standard statutory limits (currently $250,000 per depositor, per insured institution, for each account ownership category) as administered by the Federal Deposit Insurance Corporation (FDIC) for banks, or the National Credit Union Administration (NCUA) for federal credit unions.
            </p>
            <p>
              Deposits exceeding statutory limits at a single institution are not federally guaranteed unless held through authorized deposit sweep networks or distributed among distinct legal ownership categories.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">5. Contact Information</h2>
            <p>
              For editorial corrections, rate discrepancy reports, or compliance inquiries:
            </p>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
              Email: <a href="mailto:editorial@usayield.com" className="text-emerald-700 underline font-semibold">editorial@usayield.com</a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
