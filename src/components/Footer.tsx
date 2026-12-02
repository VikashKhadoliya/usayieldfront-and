import React from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';

export default function Footer({ footerDisclaimer }: { footerDisclaimer?: string }) {
  const currentYear = 2026;

  const popularStates = [
    { name: 'California', slug: 'california' },
    { name: 'Texas', slug: 'texas' },
    { name: 'Florida', slug: 'florida' },
    { name: 'New York', slug: 'new-york' },
    { name: 'Illinois', slug: 'illinois' },
    { name: 'Pennsylvania', slug: 'pennsylvania' },
    { name: 'Ohio', slug: 'ohio' },
    { name: 'Georgia', slug: 'georgia' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Mission column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block group" aria-label="USAYield Home">
              <BrandLogo variant="light" size="md" showSubtitle />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              USAYield is America’s dedicated rate comparison platform, helping consumers maximize safe yields on FDIC-insured High-Yield Savings Accounts and Certificates of Deposit.
            </p>
          </div>

          {/* Column 2: Rates & Comparisons */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Rate Comparisons
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/savings-rates" className="hover:text-white transition-colors">
                  High-Yield Savings
                </Link>
              </li>
              <li>
                <Link href="/cd-rates" className="hover:text-white transition-colors">
                  Best CD Rates (6-24 Mo)
                </Link>
              </li>
              <li>
                <Link href="/calculator" className="hover:text-white transition-colors">
                  Compound APY Calculator
                </Link>
              </li>
              <li>
                <Link href="/rates" className="hover:text-white transition-colors">
                  All 50 US State Rates
                </Link>
              </li>
              <li>
                <Link href="/#compare-estimator" className="hover:text-white transition-colors">
                  Yield Estimator
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: State Highlights */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              State High-Yield Rates
            </h3>
            <ul className="space-y-2 text-sm">
              {popularStates.map((st) => (
                <li key={st.slug}>
                  <Link
                    href={`/rates/${st.slug}`}
                    className="hover:text-white transition-colors text-slate-400"
                  >
                    {st.name} Savings Rates
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/rates"
                  className="text-emerald-400 hover:text-emerald-300 text-xs font-semibold inline-flex items-center gap-1"
                >
                  View All 50 States &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Editorial & Legal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Resources &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/learn" className="hover:text-white transition-colors">
                  Personal Finance Guides
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="hover:text-white transition-colors">
                  Editorial Policy &amp; Standards
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About USAYield
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Editorial Team
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy (CCPA/CPRA)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/advertiser-disclosure" className="hover:text-white transition-colors text-emerald-400">
                  Advertiser Disclosure
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-white transition-colors text-amber-400">
                  Financial Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean, Streamlined Bottom Bar with Dedicated Disclaimer & Educational Notice */}
        <div className="mt-12 pt-8 border-t border-slate-800 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <div className="space-y-1 text-center md:text-left">
              <p>
                &copy; {currentYear} USAYield (USAYield.com). All rights reserved.
              </p>
              <p className="text-[11px] text-slate-500">
                {footerDisclaimer ||
                  'Independent financial rate comparison platform. Deposits FDIC-insured up to $250,000 at partner banks.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400">
              <Link href="/editorial-policy" className="hover:text-white transition-colors">Editorial Policy</Link>
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
