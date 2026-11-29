'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PATHWAYS } from '@/data/pathways';
import { CURRENCY_RATES, formatCurrency } from '@/data/translations';
import { CurrencyCode } from '@/data/types';

export default function CostCalculatorPage() {
  const { currency, setCurrency } = useApp();
  const [selectedSlug, setSelectedSlug] = useState<string>(PATHWAYS[0].slug);
  const [excludedItemIds, setExcludedItemIds] = useState<string[]>([]);
  const [customAgencyQuoteUSD, setCustomAgencyQuoteUSD] = useState<string>('');

  const pathway = useMemo(
    () => PATHWAYS.find((p) => p.slug === selectedSlug) ?? PATHWAYS[0],
    [selectedSlug]
  );

  const handlePathwayChange = (slug: string) => {
    setSelectedSlug(slug);
    setExcludedItemIds([]);
    setCustomAgencyQuoteUSD('');
  };

  const toggleCostItem = (id: string) => {
    setExcludedItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeCosts = pathway.costs.filter((c) => !excludedItemIds.includes(c.id));
  const selectedTotalUSD = activeCosts.reduce((sum, c) => sum + c.amountUSD, 0);
  const officialGovUSD = activeCosts
    .filter((c) => c.officialOnly)
    .reduce((sum, c) => sum + c.amountUSD, 0);
  const personalFundUSD = selectedTotalUSD - officialGovUSD;

  const agencyQuoteInSelectedCurrency = Number(customAgencyQuoteUSD);
  const agencyQuoteUSD =
    agencyQuoteInSelectedCurrency > 0
      ? agencyQuoteInSelectedCurrency / CURRENCY_RATES[currency].rateFromUSD
      : pathway.agencyAverageOverchargeUSD;

  const overchargeDeltaUSD = Math.max(0, Math.round(agencyQuoteUSD - selectedTotalUSD));
  const currencies = Object.keys(CURRENCY_RATES) as CurrencyCode[];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Transparent Official Cost Estimator
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          See the true government visa, medical, language, and flight breakdown in your local currency—and immediately expose middleman overcharging.
        </p>
      </div>

      {/* Top Controls: Pathway Selector + Currency Switcher */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
        <div className="lg:col-span-7">
          <label
            htmlFor="calc-pathway"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5"
          >
            Select Country & Pathway
          </label>
          <select
            id="calc-pathway"
            value={pathway.slug}
            onChange={(e) => handlePathwayChange(e.target.value)}
            className="w-full h-11 px-3 text-sm font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white cursor-pointer"
          >
            {PATHWAYS.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.targetCountry} ({p.track === 'student' ? 'Student' : 'Skilled Worker'}) — {p.title}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-5">
          <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
            Display Currency
          </span>
          <div className="grid grid-cols-6 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {currencies.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`py-2 text-xs font-mono font-semibold rounded-md transition-colors ${
                  currency === code
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Split: Itemized Breakdown Left + Summary & Agency Audit Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Itemized Official Cost Breakdown
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Uncheck any item your employer covers (e.g., flight or exam reimbursement).
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {CURRENCY_RATES[currency].name}
            </span>
          </div>

          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {pathway.costs.map((item) => {
              const included = !excludedItemIds.includes(item.id);
              return (
                <li key={item.id} className="py-4 first:pt-1 last:pb-1">
                  <label className="flex items-start justify-between gap-4 cursor-pointer">
                    <div className="flex items-start gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={included}
                        onChange={() => toggleCostItem(item.id)}
                        className="mt-1 w-4 h-4 accent-teal-700 rounded cursor-pointer shrink-0"
                      />
                      <div>
                        <div
                          className={`text-sm font-semibold ${
                            included
                              ? 'text-slate-900 dark:text-white'
                              : 'line-through text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {item.label}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.note}
                        </div>
                        <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                          {item.officialOnly
                            ? 'Official Government / Testing Authority Fee'
                            : 'Travel / Personal Living Proof (Stays With You)'}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`font-mono text-sm font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                        included
                          ? 'text-slate-900 dark:text-white'
                          : 'line-through text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {formatCurrency(item.amountUSD, currency)}
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Right Column: Totals & Agency Overcharge Audit */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Estimated Total ({currency})
              </h2>
              <span className="inline-flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified {pathway.lastUpdated}
              </span>
            </div>

            <div className="text-3xl font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
              {formatCurrency(selectedTotalUSD, currency)}
            </div>

            <dl className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-500 dark:text-slate-400">
                  Official Visa, Exam & Medical Fees
                </dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                  {formatCurrency(officialGovUSD, currency)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500 dark:text-slate-400">
                  Flights, Tuition & Your Own Living Funds
                </dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                  {formatCurrency(personalFundUSD, currency)}
                </dd>
              </div>
            </dl>

            <Link
              href={`/pathway/${pathway.slug}`}
              className="w-full h-10 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Read Full {pathway.targetCountry} Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Agency Quote Checker */}
          <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/70 rounded-xl p-6 space-y-4">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-amber-950 dark:text-amber-100">
                  Compare Against an Agency Quote
                </h3>
                <p className="text-xs text-amber-900/80 dark:text-amber-200/80 mt-0.5">
                  Did an agent quote you a package price? Enter it below in {currency} to see the hidden markup.
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="agency-quote"
                className="block text-xs font-medium text-amber-950 dark:text-amber-200 mb-1"
              >
                Agent’s Quoted Amount ({currency})
              </label>
              <input
                id="agency-quote"
                type="number"
                min={0}
                value={customAgencyQuoteUSD}
                onChange={(e) => setCustomAgencyQuoteUSD(e.target.value)}
                placeholder={`Typical scam quote: ${formatCurrency(pathway.agencyAverageOverchargeUSD, currency)}`}
                className="w-full h-10 px-3 text-sm font-mono bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 rounded-lg text-slate-900 dark:text-white tabular-nums"
              />
            </div>

            <div className="pt-2 border-t border-amber-200/70 dark:border-amber-900/60 flex items-center justify-between text-sm">
              <span className="text-amber-950 dark:text-amber-200 font-medium">
                Estimated Overcharge / Risk
              </span>
              <span className="font-mono font-bold text-rose-700 dark:text-rose-400 tabular-nums">
                {overchargeDeltaUSD > 0
                  ? `+${formatCurrency(overchargeDeltaUSD, currency)}`
                  : 'Within official range'}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
