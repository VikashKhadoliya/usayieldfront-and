import React from 'react';
import RateComparisonTable from '@/components/RateComparisonTable';
import QuickEstimator from '@/components/QuickEstimator';
import StateGrid from '@/components/StateGrid';
import EditorialMethodology from '@/components/EditorialMethodology';
import RateAlertBar from '@/components/RateAlertBar';
import CashStrategySection from '@/components/CashStrategySection';
import LatestGuidesSection from '@/components/LatestGuidesSection';
import HomepageFAQ from '@/components/HomepageFAQ';
import {
  convertLiveBankToOffer,
  getLiveBankRates,
  getLiveMacroRates,
} from '@/lib/rates-service';
import { getAllArticles, getComplianceSettings } from '@/lib/cms-store';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [liveBanks, macro, compliance, articles] = await Promise.all([
    getLiveBankRates(),
    getLiveMacroRates(),
    getComplianceSettings(),
    getAllArticles(false),
  ]);

  const initialOffers = liveBanks.map(convertLiveBankToOffer);

  return (
    <div className="w-full">
      {/* Authentic American Fintech Tactile Hero Section */}
      <section
        className="pt-6 sm:pt-10 pb-16 sm:pb-24 border-b border-slate-200/90 relative overflow-hidden bg-[#FAF8F5]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <RateComparisonTable
            headline="Compare Today's Best US High-Yield Savings &amp; CD Rates"
            subtitle="We audit and rank FDIC-insured accounts daily to help you maximize your interest."
            initialOffers={initialOffers}
            initialMacro={macro}
            initialCompliance={compliance}
          />
        </div>
      </section>

      {/* Embedded Quick APY Estimator Widget */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <QuickEstimator />
      </div>

      {/* Free Rate Alert Email Subscription Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <RateAlertBar />
      </div>

      {/* Cash Strategy Cards Section */}
      <CashStrategySection />

      {/* State Rates Directory Grid */}
      <StateGrid />

      {/* Editorial Methodology Section */}
      <EditorialMethodology
        auditTimestamp={compliance.verificationAuditTimestamp}
        initialFedRate={macro.fedFundsRate}
      />

      {/* Latest Savings Guides & Market Insights */}
      <LatestGuidesSection articles={articles} />

      {/* Frequently Asked Questions with JSON-LD Schema */}
      <HomepageFAQ />
    </div>
  );
}
