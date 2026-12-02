'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Are online high-yield savings accounts FDIC insured and safe?',
    answer:
      'Yes, absolutely. Every high-yield savings account featured on USAYield is held at a bank chartered and insured by the Federal Deposit Insurance Corporation (FDIC) or National Credit Union Administration (NCUA). Your deposits are automatically protected up to $250,000 per depositor, per insured institution, for each account ownership category. This protection is backed by the full faith and credit of the United States Government. Even if an institution were to fail, your principal balance and accumulated interest are guaranteed.',
  },
  {
    question: 'How often do APY rates change on high-yield savings accounts?',
    answer:
      'Unlike Certificates of Deposit (CDs) which lock in your rate for a fixed duration, high-yield savings accounts have variable Annual Percentage Yields (APYs). Financial institutions may adjust these rates at any time without advance notice, typically in response to Federal Reserve benchmark rate changes (the Federal Funds Rate) and broader economic conditions. Top online banks consistently offer yields 8 to 12 times higher than the national traditional branch average.',
  },
  {
    question: 'Does opening a high-yield savings account or CD affect my credit score?',
    answer:
      'No. Applying for or opening a deposit account (HYSA or CD) does not hurt your credit score. Financial institutions perform a identity verification check or a soft inquiry through services like ChexSystems or Early Warning Services (EWS) to confirm your legal identity and banking history. Because you are depositing funds rather than borrowing credit, this inquiry does not appear on your credit report or impact your FICO score.',
  },
  {
    question: 'What is the difference between a High-Yield Savings Account and a CD?',
    answer:
      'The primary distinction is liquidity versus rate certainty. A High-Yield Savings Account gives you complete access to your money at any time with zero penalties, but its interest rate is variable and may float over time. A Certificate of Deposit (CD) locks in a guaranteed, fixed APY for a designated timeframe (such as 6, 12, or 24 months), insulating you against Federal Reserve rate cuts. In exchange, withdrawing your funds before the term matures usually incurs an early withdrawal penalty.',
  },
  {
    question: 'Are there any hidden monthly maintenance fees or withdrawal limits?',
    answer:
      'Every premier high-yield savings account evaluated and recommended by USAYield features $0 monthly maintenance fees and zero account opening charges. Following changes to Federal Reserve Regulation D, many institutions now allow unlimited or generous monthly transfers (typically up to 6–10 per billing cycle) at zero cost. Standard electronic ACH transfers between your high-yield account and your local checking account are always free.',
  },
];

export default function HomepageFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Structured Data Schema for Google Rich Snippets
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-200/90" id="faq">
      {/* Google FAQPage JSON-LD Structured Data Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Essential facts on FDIC deposit insurance, variable APYs, credit checks, and savings strategy.
          </p>
        </div>

        {/* Interactive Accordion */}
        <div className="space-y-3 max-w-3xl mx-auto">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-emerald-500/80 bg-slate-50/60 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full py-4 sm:py-5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-2xl"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-sm sm:text-base text-[#0F172A] leading-snug">
                    {item.question}
                  </span>
                  <div
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-200 ${
                      isOpen
                        ? 'bg-emerald-100 text-emerald-800 rotate-180'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-in fade-in slide-in-from-top-1 duration-200">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
