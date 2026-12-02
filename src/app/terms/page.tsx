import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service | USAYield',
  description:
    'USAYield Terms of Service governing the use of our financial comparison platform, rate calculators, and editorial content.',
};

export default function TermsPage() {
  return (
    <div className="w-full bg-white py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
            <FileText className="w-3.5 h-3.5 text-emerald-600" />
            <span>Platform Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: November 27, 2026
          </p>
        </div>

        <div className="space-y-8 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or utilizing USAYield.com (&ldquo;the Site&rdquo;), you agree to be bound by these Terms of Service and all applicable federal and state laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">2. Intellectual Property Rights</h2>
            <p>
              The original content, visual layouts, comparison software interfaces, logos, computational algorithms, and graphics found on USAYield are the exclusive property of USAYield and are protected by United States and international copyright, trademark, and intellectual property laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">3. Permitted Personal Use</h2>
            <p>
              USAYield grants you a personal, non-exclusive, non-transferable license to access and use our rate comparison tools, calculator models, and personal finance articles for personal, non-commercial purposes. Automated scraping, data harvesting, or systematic extraction of rate datasets without prior written permission is strictly prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">4. Limitation of Liability</h2>
            <p>
              Under no circumstances shall USAYield, its officers, directors, employees, or editorial contributors be liable for any direct, indirect, incidental, consequential, or punitive damages resulting from your use of the site, including but not limited to financial losses incurred based on interest rate fluctuations, banking closures, or delayed ACH transfers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">5. Governing Law</h2>
            <p>
              These Terms of Service are governed by and construed in accordance with the laws of the United States and the State of Delaware, without regard to its conflict of law principles.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-navy-900">6. Contact Inquiries</h2>
            <p>
              Questions regarding these Terms of Service can be directed to <a href="mailto:legal@usayield.com" className="text-emerald-700 underline font-semibold">legal@usayield.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
