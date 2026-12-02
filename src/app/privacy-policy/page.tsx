import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | USAYield',
  description:
    'USAYield Privacy Policy covering Google AdSense cookie usage, CCPA/CPRA California and US state consumer privacy rights, and our client-side data architecture.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full bg-white py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Legal &amp; Privacy Compliance</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: November 27, 2026 &bull; Effective Date: January 1, 2026
          </p>
        </div>

        {/* Executive Summary Callout */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
            <span>Key Privacy Principles at USAYield</span>
          </div>
          <ul className="space-y-1.5 text-xs text-emerald-900 leading-relaxed">
            <li>&bull; <strong>Zero Storage of Calculator Data:</strong> All deposit amounts, APY sliders, and financial calculations are processed purely client-side inside your browser and never sent to our servers.</li>
            <li>&bull; <strong>We Do Not Sell Personal Data:</strong> We never sell, rent, or trade your personal information to third-party data brokers.</li>
            <li>&bull; <strong>AdSense Compliance:</strong> We disclose third-party advertising partners (including Google) and provide direct links for opting out of interest-based ads.</li>
          </ul>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-8 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">1. Information We Collect</h2>
            <p>
              When you browse USAYield.com, we may collect standard internet log information, including your IP address, browser user agent, device operating system, referring URL, and pages visited.
            </p>
            <p>
              If you submit our contact or feedback forms, we collect your name, email address, and message content solely to respond to your inquiry.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">2. Financial Calculator Privacy Guarantee</h2>
            <p>
              USAYield features several interactive financial calculation tools, including the Deposit Rate Comparison filter bar, Quick APY Estimator, and Compound Interest Calculator.
            </p>
            <p className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
              <strong>Client-Side Processing Notice:</strong> All mathematical computations (compounding frequency, monthly contribution schedules, and projected future balances) run entirely within your local browser JavaScript runtime. USAYield does not transmit, log, record, or store the numeric figures, balance amounts, or scenario presets you enter.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">
              3. Google AdSense &amp; Third-Party Cookies Disclosure
            </h2>
            <p>
              We may utilize Google AdSense and third-party advertising partners to serve advertisements when you visit our website. These companies may use cookies, web beacons, and similar technologies to collect non-personally identifiable information about your visits to this and other websites in order to provide advertisements about goods and services of interest to you.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
              <li>
                Google, as a third-party vendor, uses cookies (including the DoubleClick / DART cookie) to serve ads on USAYield.com.
              </li>
              <li>
                Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visits to this site and/or other sites on the Internet.
              </li>
              <li>
                You may opt out of personalized advertising by visiting{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 underline font-semibold"
                >
                  Google Ads Settings
                </a>{' '}
                or the Network Advertising Initiative opt-out page at{' '}
                <a
                  href="https://optout.aboutads.info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 underline font-semibold"
                >
                  aboutads.info
                </a>.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">
              4. State Consumer Privacy Rights (CCPA / CPRA / VCDPA / CPA)
            </h2>
            <p>
              If you are a resident of California (under CCPA/CPRA), Virginia, Colorado, Connecticut, or other US states with comprehensive consumer privacy statutes, you have specific rights regarding your personal information:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
              <li><strong>Right to Know:</strong> You have the right to request disclosure of the categories and specific pieces of personal information we have collected.</li>
              <li><strong>Right to Delete:</strong> You have the right to request deletion of personal information we maintain about you.</li>
              <li><strong>Right to Correct:</strong> You have the right to request correction of inaccurate personal information.</li>
              <li><strong>Do Not Sell or Share My Personal Information:</strong> USAYield does not sell personal data for monetary consideration. Under CPRA definitions of &ldquo;sharing&rdquo; for cross-context behavioral advertising, you can opt out through our cookie settings or your browser&apos;s Global Privacy Control (GPC) signal.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">5. Affiliate Partner Links</h2>
            <p>
              USAYield contains links to partner financial institutions. When you click on an &ldquo;Open Account&rdquo; link or external rate link, you will be redirected to the official website of the banking institution. Once you leave our domain, your activities and data are governed by that third-party institution&apos;s privacy policy and terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">6. Contact Our Privacy Officer</h2>
            <p>
              If you have questions, comments, or requests regarding this Privacy Policy or wish to exercise statutory consumer privacy rights, please contact:
            </p>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
              <div><strong>USAYield Privacy &amp; Legal Compliance</strong></div>
              <div>Email: <a href="mailto:privacy@usayield.com" className="text-emerald-700 underline font-semibold">privacy@usayield.com</a></div>
              <div>Website: <Link href="/" className="text-emerald-700 underline">https://usayield.com</Link></div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
