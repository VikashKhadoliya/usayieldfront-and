'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Lock,
} from 'lucide-react';
import { calculateCompoundInterest } from '@/data/usayieldData';

export default function CompoundCalculator({
  defaultApy = 4.75,
}: {
  defaultApy?: number;
}) {
  const [initialDeposit, setInitialDeposit] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(300);
  const [interestRate, setInterestRate] = useState<number>(defaultApy);
  const [frequency, setFrequency] = useState<number>(365); // 365 = daily, 12 = monthly, 1 = annually
  const [years, setYears] = useState<number>(5);
  const [showSchedule, setShowSchedule] = useState<boolean>(false);
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  // Compute year-by-year progression
  const schedule = useMemo(() => {
    return calculateCompoundInterest(
      initialDeposit,
      monthlyContribution,
      interestRate,
      frequency,
      years
    );
  }, [initialDeposit, monthlyContribution, interestRate, frequency, years]);

  const finalResult = schedule[schedule.length - 1] || {
    totalBalance: initialDeposit,
    totalContributions: initialDeposit,
    totalInterest: 0,
    year: years,
  };

  const totalDeposited = finalResult.totalContributions;
  const totalInterestEarned = finalResult.totalInterest;
  const finalBalance = finalResult.totalBalance;

  // Preset scenarios
  const applyPreset = (deposit: number, monthly: number, rate: number, yrs: number) => {
    setInitialDeposit(deposit);
    setMonthlyContribution(monthly);
    setInterestRate(rate);
    setYears(yrs);
  };

  // Chart dimensions & scaling
  const maxBalance = Math.max(...schedule.map((s) => s.totalBalance), 1);

  return (
    <div className="w-full space-y-8 select-text">
      {/* Preset Scenario Pills in Tactile Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0F172A]">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>Quick Financial Scenarios:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyPreset(10000, 200, 4.85, 2)}
              className="px-3 py-1.5 rounded-lg text-xs font-black bg-slate-50 hover:bg-[#0F172A] hover:text-white text-slate-700 border-2 border-[#0F172A] shadow-xs hover:shadow-none transition-all"
            >
              Emergency Buffer (2 Yrs &bull; $10k)
            </button>
            <button
              type="button"
              onClick={() => applyPreset(25000, 500, 4.75, 5)}
              className="px-3 py-1.5 rounded-lg text-xs font-black bg-slate-50 hover:bg-[#0F172A] hover:text-white text-slate-700 border-2 border-[#0F172A] shadow-xs hover:shadow-none transition-all"
            >
              House Down Payment (5 Yrs &bull; $25k)
            </button>
            <button
              type="button"
              onClick={() => applyPreset(50000, 1000, 4.50, 10)}
              className="px-3 py-1.5 rounded-lg text-xs font-black bg-slate-50 hover:bg-[#0F172A] hover:text-white text-slate-700 border-2 border-[#0F172A] shadow-xs hover:shadow-none transition-all"
            >
              Long-Term Wealth (10 Yrs &bull; $50k)
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Controls on Left, Live Results & Chart on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-3xl border-2 border-[#0F172A] shadow-[5px_5px_0px_#0F172A] space-y-6">
          <div className="border-b-2 border-slate-100 pb-3">
            <h2 className="text-lg font-black text-[#0F172A] tracking-tight">Calculator Parameters</h2>
            <p className="text-xs font-bold text-slate-500 mt-0.5">
              Adjust variables to view instant compound growth projections.
            </p>
          </div>

          {/* 1. Initial Deposit */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="init-deposit-input" className="font-black uppercase tracking-wider text-[#0F172A]">
                Initial Deposit
              </label>
              <span className="font-black text-[#0F172A] text-sm">
                ${initialDeposit.toLocaleString()}
              </span>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm">
                $
              </span>
              <input
                id="init-deposit-input"
                type="number"
                min={0}
                max={250000}
                step={500}
                value={initialDeposit}
                onChange={(e) => setInitialDeposit(Math.max(0, Number(e.target.value)))}
                className="w-full pl-8 pr-3 py-2 border-2 border-[#0F172A] rounded-xl text-sm font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A] focus:outline-none"
              />
            </div>
            <input
              type="range"
              min={1000}
              max={250000}
              step={1000}
              value={initialDeposit}
              onChange={(e) => setInitialDeposit(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer accent-[#10B981]"
            />
          </div>

          {/* 2. Monthly Contribution */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="monthly-contrib-input" className="font-black uppercase tracking-wider text-[#0F172A]">
                Monthly Contribution
              </label>
              <span className="font-black text-[#0F172A] text-sm">
                ${monthlyContribution.toLocaleString()}
              </span>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm">
                $
              </span>
              <input
                id="monthly-contrib-input"
                type="number"
                min={0}
                max={5000}
                step={50}
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value)))}
                className="w-full pl-8 pr-3 py-2 border-2 border-[#0F172A] rounded-xl text-sm font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A] focus:outline-none"
              />
            </div>
            <input
              type="range"
              min={0}
              max={5000}
              step={50}
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer accent-[#10B981]"
            />
          </div>

          {/* 3. Interest Rate / APY */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="interest-rate-input" className="font-black uppercase tracking-wider text-[#0F172A]">
                Interest Rate (APY %)
              </label>
              <span className="font-black text-emerald-700 text-sm">
                {interestRate.toFixed(2)}% APY
              </span>
            </div>
            <div className="relative">
              <input
                id="interest-rate-input"
                type="number"
                min={0.1}
                max={15}
                step={0.05}
                value={interestRate}
                onChange={(e) => setInterestRate(Math.max(0.01, Number(e.target.value)))}
                className="w-full pl-3 pr-8 py-2 border-2 border-[#0F172A] rounded-xl text-sm font-black text-[#0F172A] shadow-[2px_2px_0px_#0F172A] focus:outline-none"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm">
                %
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={7.5}
              step={0.05}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer accent-[#10B981]"
            />
          </div>

          {/* 4. Time Period (Years) */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="years-slider" className="font-black uppercase tracking-wider text-[#0F172A]">
                Time Horizon
              </label>
              <span className="font-black text-[#0F172A] text-sm">
                {years} {years === 1 ? 'Year' : 'Years'}
              </span>
            </div>
            <input
              id="years-slider"
              type="range"
              min={1}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer accent-[#10B981]"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-black">
              <span>1 yr</span>
              <span>5 yrs</span>
              <span>15 yrs</span>
              <span>30 yrs</span>
            </div>
          </div>

          {/* 5. Compounding Frequency */}
          <div className="space-y-2 pt-2 border-t-2 border-slate-100">
            <span className="block text-xs font-black uppercase tracking-wider text-[#0F172A]">
              Compounding Frequency
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Daily (365x)', value: 365 },
                { label: 'Monthly (12x)', value: 12 },
                { label: 'Annually (1x)', value: 1 },
              ].map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFrequency(f.value)}
                  className={`py-2 px-1 rounded-xl text-xs font-black text-center transition-all border-2 border-[#0F172A] ${
                    frequency === f.value
                      ? 'bg-[#0F172A] text-white shadow-xs'
                      : 'bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Privacy Note */}
          <div className="pt-2 flex items-center gap-2 text-[11px] font-bold text-slate-500">
            <Lock className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>Client-side mathematical calculation. Inputs are never stored.</span>
          </div>
        </div>

        {/* Results & Visual Chart Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Total Balance */}
            <div className="bg-white p-5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Ending Balance
              </span>
              <div className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">
                ${finalBalance.toLocaleString()}
              </div>
              <span className="text-[11px] text-emerald-700 font-bold block">
                After {years} {years === 1 ? 'Year' : 'Years'}
              </span>
            </div>

            {/* Total Principal Contributed */}
            <div className="bg-white p-5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Total Principal
              </span>
              <div className="text-2xl sm:text-3xl font-black text-slate-700 tracking-tight">
                ${totalDeposited.toLocaleString()}
              </div>
              <span className="text-[10px] text-slate-500 font-bold block">
                ${initialDeposit.toLocaleString()} + ${(monthlyContribution * 12 * years).toLocaleString()} added
              </span>
            </div>

            {/* Total Interest Earned */}
            <div className="bg-[#FEF9EE] p-5 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#10B981] space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-900">
                Total Interest Earned
              </span>
              <div className="text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight">
                +${totalInterestEarned.toLocaleString()}
              </div>
              <span className="text-[11px] text-emerald-800 font-black block">
                Free Compound Growth
              </span>
            </div>
          </div>

          {/* Visual Chart: Growth Timeline */}
          <div className="bg-white p-6 sm:p-7 rounded-3xl border-2 border-[#0F172A] shadow-[5px_5px_0px_#0F172A] space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b-2 border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-[#0F172A]">
                  Growth Timeline: Principal vs. Compound Interest
                </h3>
                <p className="text-xs text-slate-500 font-bold">
                  Year-by-year accumulation over {years} {years === 1 ? 'year' : 'years'}.
                </p>
              </div>

              {/* Chart Legend */}
              <div className="flex items-center gap-4 text-xs font-black">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-xs bg-[#0F172A]"></div>
                  <span className="text-slate-700">Principal</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-xs bg-[#10B981]"></div>
                  <span className="text-emerald-800">Compound Interest</span>
                </div>
              </div>
            </div>

            {/* Custom SVG Stacked Bar Chart */}
            <div className="w-full overflow-x-auto pt-2">
              <div className="min-w-[480px]">
                <div className="h-56 flex items-end gap-1.5 sm:gap-2 px-2 border-b-2 border-[#0F172A] pb-2">
                  {schedule.map((item) => {
                    const totalH = (item.totalBalance / maxBalance) * 100;
                    const principalH = (item.totalContributions / item.totalBalance) * 100;
                    const isHovered = hoveredYear === item.year;

                    return (
                      <div
                        key={item.year}
                        className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative"
                        onMouseEnter={() => setHoveredYear(item.year)}
                        onMouseLeave={() => setHoveredYear(null)}
                      >
                        {/* Hover Tooltip */}
                        {isHovered && (
                          <div className="absolute bottom-full mb-2 z-20 w-44 bg-[#0F172A] text-white text-[11px] p-2.5 rounded-xl border border-white/20 shadow-xl pointer-events-none space-y-1">
                            <div className="font-black border-b border-slate-700 pb-1 text-emerald-400">
                              Year {item.year} Summary
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Total Balance:</span>
                              <span className="font-bold">${item.totalBalance.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Principal:</span>
                              <span>${item.totalContributions.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-emerald-400 font-semibold">
                              <span>Interest:</span>
                              <span>+${item.totalInterest.toLocaleString()}</span>
                            </div>
                          </div>
                        )}

                        {/* Stacked Bar Container */}
                        <div
                          className={`w-full rounded-t-md overflow-hidden transition-all duration-200 flex flex-col justify-end border border-[#0F172A] ${
                            isHovered ? 'ring-2 ring-emerald-500 ring-offset-1' : ''
                          }`}
                          style={{ height: `${Math.max(totalH, 5)}%` }}
                        >
                          {/* Top part: Interest */}
                          <div
                            className="w-full bg-[#10B981] hover:bg-emerald-400 transition-colors"
                            style={{ height: `${100 - principalH}%` }}
                          ></div>
                          {/* Bottom part: Principal */}
                          <div
                            className="w-full bg-[#0F172A] hover:bg-slate-800 transition-colors"
                            style={{ height: `${principalH}%` }}
                          ></div>
                        </div>

                        {/* X-axis label */}
                        <span className="text-[10px] font-black text-slate-500 mt-2">
                          Yr {item.year}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between text-[11px] text-slate-500 font-black px-2 pt-2">
                  <span>Start (Year 0)</span>
                  <span>Maturity (Year {years}) &bull; Peak Compound Horizon</span>
                </div>
              </div>
            </div>

            {/* Toggleable Year-by-Year Schedule */}
            <div className="pt-2 border-t-2 border-slate-100">
              <button
                type="button"
                onClick={() => setShowSchedule(!showSchedule)}
                className="w-full flex items-center justify-between text-xs font-black text-[#0F172A] p-2 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>View Complete Year-by-Year Schedule Table</span>
                {showSchedule ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showSchedule && (
                <div className="mt-3 overflow-x-auto max-h-64 overflow-y-auto border-2 border-[#0F172A] rounded-xl shadow-xs">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="sticky top-0 bg-[#0F172A] text-white font-black">
                      <tr>
                        <th className="py-2.5 px-4">Year</th>
                        <th className="py-2.5 px-4">Deposits Contributed</th>
                        <th className="py-2.5 px-4">Interest Earned That Year</th>
                        <th className="py-2.5 px-4">Total Interest to Date</th>
                        <th className="py-2.5 px-4 text-right">Ending Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white font-medium">
                      {schedule.map((row, idx) => {
                        const prevTotalInterest = idx === 0 ? 0 : schedule[idx - 1].totalInterest;
                        const thisYearInterest = row.totalInterest - prevTotalInterest;

                        return (
                          <tr key={row.year} className="hover:bg-slate-50">
                            <td className="py-2 px-4 font-black text-[#0F172A]">Year {row.year}</td>
                            <td className="py-2 px-4 text-slate-600">
                              ${row.totalContributions.toLocaleString()}
                            </td>
                            <td className="py-2 px-4 text-emerald-700 font-bold">
                              +${thisYearInterest.toLocaleString()}
                            </td>
                            <td className="py-2 px-4 text-emerald-600 font-bold">
                              +${row.totalInterest.toLocaleString()}
                            </td>
                            <td className="py-2 px-4 font-black text-[#0F172A] text-right">
                              ${row.totalBalance.toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Action CTA: Lock in Rate with Top Banks */}
          <div className="p-6 bg-white rounded-2xl border-2 border-[#0F172A] shadow-[4px_4px_0px_#10B981] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-black text-[#0F172A] text-sm">
                Ready to Earn {interestRate.toFixed(2)}% APY on Your Cash?
              </h4>
              <p className="text-xs font-bold text-slate-500">
                Compare today’s highest verified bank yields with zero account fees.
              </p>
            </div>
            <Link
              href="/#rates-table"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-xs border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A] transition-all hover:translate-x-0.5 hover:translate-y-0.5 whitespace-nowrap"
            >
              <span>View Top Rates Table</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
