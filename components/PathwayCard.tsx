'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Bookmark, BookmarkCheck, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/data/translations';
import { Pathway } from '@/data/types';

interface PathwayCardProps {
  pathway: Pathway;
}

export default function PathwayCard({ pathway }: PathwayCardProps) {
  const { language, currency, t, isPathwayTracked, startPathway, removePathway } = useApp();
  const tracked = isPathwayTracked(pathway.slug);

  const handleTrackToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (tracked) {
      removePathway(pathway.slug);
    } else {
      startPathway(pathway.slug);
    }
  };

  return (
    <article className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-colors hover:border-slate-300 dark:hover:border-slate-700">
      <div>
        {/* Clean Unboxed Metadata Kicker (Zero-Pill Discipline) */}
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-teal-700 dark:text-teal-400">
              {pathway.targetCountry}
            </span>
            <span aria-hidden="true">·</span>
            <span>{pathway.track === 'student' ? 'Student Pathway' : 'Skilled Worker'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Updated {pathway.lastUpdated}</span>
          </div>

          <button
            type="button"
            onClick={handleTrackToggle}
            aria-label={tracked ? 'Remove from tracker' : 'Save to tracker'}
            title={tracked ? 'Saved in My Tracker' : 'Save to My Tracker'}
            className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border transition-colors shrink-0 ${
              tracked
                ? 'border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400'
                : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tracked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>

        {/* Title */}
        <Link href={`/pathway/${pathway.slug}`} className="block">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white leading-snug group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
            {pathway.localizedTitle[language]}
          </h3>
        </Link>

        {/* Sub-line: Visa & Roles */}
        <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          {pathway.visaSubclass} — {pathway.sectorOrSubject}
        </p>

        {/* Summary */}
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
          {pathway.summary[language]}
        </p>

        {/* Key Structured Metrics (Clean Hairline Grid, Tabular Numerals) */}
        <dl className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Official Est. Cost</dt>
            <dd className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
              {formatCurrency(pathway.estimatedTotalUSD, currency)}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Language Rule</dt>
            <dd className="mt-0.5 font-medium text-slate-900 dark:text-white truncate">
              {pathway.languageRequirement.test}
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-slate-500 dark:text-slate-400">Outcome / Pay</dt>
            <dd className="mt-0.5 font-medium text-slate-900 dark:text-white tabular-nums truncate">
              {pathway.salaryOrOutcome}
            </dd>
          </div>
        </dl>
      </div>

      {/* Footer Actions */}
      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>{pathway.officialSources.length} Official Sources</span>
        </span>

        <Link
          href={`/pathway/${pathway.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 transition-colors whitespace-nowrap"
        >
          <span>{t.viewFullGuide}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
