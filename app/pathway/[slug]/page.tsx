'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PATHWAYS } from '@/data/pathways';
import { CURRENCY_RATES, formatCurrency } from '@/data/translations';
import { CurrencyCode, LanguageCode } from '@/data/types';
import AudioVideoGuide from '@/components/AudioVideoGuide';

export default function PathwayDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const pathway = useMemo(() => PATHWAYS.find((p) => p.slug === slug), [slug]);

  const {
    nationality,
    currentLocation,
    language,
    setLanguage,
    currency,
    setCurrency,
    t,
    isPathwayTracked,
    startPathway,
    trackedPathways,
    toggleTrackerStep,
  } = useApp();

  const [checkedDocIds, setCheckedDocIds] = useState<string[]>([]);

  if (!pathway) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-4">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Pathway not found</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          This pathway guide may have moved or is not in our verified directory.
        </p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Explore Pathways
        </Link>
      </div>
    );
  }

  const tracked = isPathwayTracked(pathway.slug);
  const trackerState = trackedPathways[pathway.slug];
  const isNationalityEligible = pathway.eligibleNationalities.includes(nationality);
  const isLocationEligible = pathway.acceptedCurrentLocations.includes(currentLocation);
  const totalCostUSD = pathway.costs.reduce((acc, c) => acc + c.amountUSD, 0);
  const officialOnlyUSD = pathway.costs
    .filter((c) => c.officialOnly)
    .reduce((acc, c) => acc + c.amountUSD, 0);

  const toggleDoc = (id: string) => {
    setCheckedDocIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const langOptions: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'bn', label: 'বাংলা' },
    { code: 'hi', label: 'हिन्दी' },
  ];

  const currencies = Object.keys(CURRENCY_RATES) as CurrencyCode[];

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb + Inline Language Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all pathways</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">Guide Language:</span>
          <div className="inline-flex items-center p-0.5 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
            {langOptions.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  language === opt.code
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Header Card */}
      <header className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-teal-700 dark:text-teal-400">
              {pathway.targetCountry}
            </span>
            <span aria-hidden="true">·</span>
            <span>{pathway.visaSubclass}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.lastUpdated}: {pathway.lastUpdated}
            </span>
          </div>

          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            Processing: {pathway.processingTime}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {pathway.localizedTitle[language]}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {pathway.summary[language]}
            </p>
            <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Eligible Roles / Degrees:{' '}
              </span>
              {pathway.rolesOrDegrees.join(' · ')}
            </div>
          </div>

          {/* Primary Action: Add to Tracker */}
          <div className="flex flex-row lg:flex-col gap-2.5 shrink-0">
            {tracked ? (
              <Link
                href="/tracker"
                className="h-11 px-5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <BookmarkCheck className="w-4 h-4" />
                <span>{t.inYourTracker}</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => startPathway(pathway.slug)}
                className="h-11 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <BookmarkPlus className="w-4 h-4" />
                <span>{t.addToTracker}</span>
              </button>
            )}
            <Link
              href="/eligibility"
              className="h-11 px-5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium inline-flex items-center justify-center transition-colors whitespace-nowrap"
            >
              Check My Fit
            </Link>
          </div>
        </div>

        {/* Dynamic Eligibility Alert Based on User's Nationality & Current Location */}
        {!isNationalityEligible || !isLocationEligible ? (
          <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 flex items-start gap-3 text-sm text-amber-900 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <div>
              <span className="font-semibold">Location / Citizenship Notice:</span> Your profile is
              set to <strong>{nationality}</strong> applying from <strong>{currentLocation}</strong>.
              This pathway currently accepts passports from{' '}
              {pathway.eligibleNationalities.join(', ')}.
            </div>
          </div>
        ) : (
          pathway.thirdCountryNote && (
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">
                Applying from Gulf / Asia Notice:{' '}
              </span>
              {pathway.thirdCountryNote}
            </div>
          )
        )}
      </header>

      {/* 1–2 Minute Audio & Video Guide */}
      <AudioVideoGuide
        title={pathway.localizedTitle[language]}
        durationSec={pathway.audioGuideDurationSec}
        segments={pathway.audioGuideSegments}
      />

      {/* Section 1: Quick Criteria at a Glance */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          01. {t.quickCriteria}
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pathway.criteriaBullets.map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
            >
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Link to Approved Training Centers if missing skills */}
        {pathway.relatedTrainingSkills.length > 0 && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
              <span>
                {t.missingSkillsHint}{' '}
                <strong className="text-slate-900 dark:text-white">
                  {pathway.relatedTrainingSkills.join(', ')}
                </strong>
              </span>
            </span>
            <Link
              href={`/training?skill=${encodeURIComponent(pathway.relatedTrainingSkills[0])}`}
              className="text-teal-700 dark:text-teal-400 font-semibold hover:underline whitespace-nowrap"
            >
              Find Government-Approved Centers →
            </Link>
          </div>
        )}
      </section>

      {/* Section 2: Plain-Language Document Checklist */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              02. {t.documentChecklist}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Check off the documents you already have ready.
            </p>
          </div>
          <span className="text-xs font-mono font-medium text-teal-700 dark:text-teal-400 tabular-nums">
            {checkedDocIds.length} / {pathway.documents.length} Ready
          </span>
        </div>

        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {pathway.documents.map((doc) => {
            const checked = checkedDocIds.includes(doc.id);
            return (
              <li key={doc.id} className="py-4 first:pt-1 last:pb-1">
                <label className="flex items-start gap-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleDoc(doc.id)}
                    className="mt-1 w-4 h-4 accent-teal-700 rounded cursor-pointer shrink-0"
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          checked
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {doc.title}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        · {doc.mandatory ? 'Mandatory' : 'Conditional'}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {doc.plainExplanation}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        Where to get:{' '}
                      </span>
                      {doc.whereToGet}
                    </p>
                  </div>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Section 3: Step-by-Step Application Roadmap (Connected directly to My Tracker) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              03. {t.stepByStepProcess}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {tracked
                ? 'Synced with your Personal Progress Tracker. Check off completed milestones below.'
                : 'Click "Save & Start Tracker" to save your step-by-step progress across visits.'}
            </p>
          </div>
          {!tracked && (
            <button
              type="button"
              onClick={() => startPathway(pathway.slug)}
              className="px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors"
            >
              Start Tracking Steps
            </button>
          )}
        </div>

        <ol className="divide-y divide-slate-100 dark:divide-slate-800">
          {pathway.phases.map((phase) => {
            const isDone = trackerState?.completedStepIds.includes(phase.id) ?? false;
            return (
              <li key={phase.id} className="py-4 first:pt-1 last:pb-1 flex items-start gap-4">
                <button
                  type="button"
                  onClick={() => {
                    if (!tracked) startPathway(pathway.slug);
                    toggleTrackerStep(pathway.slug, phase.id);
                  }}
                  aria-label={`Mark phase ${phase.phaseNumber} complete`}
                  className={`mt-0.5 w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-semibold shrink-0 transition-colors ${
                    isDone
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-teal-100 dark:hover:bg-teal-900/50'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-4 h-4" /> : phase.phaseNumber}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className={`text-sm font-semibold ${
                        isDone
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {phase.title}
                    </h3>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      Est. {phase.estimatedDays}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Section 4: Transparent Official Cost Breakdown */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              04. {t.costBreakdown}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Compare official costs against typical middleman quotes to spot overcharging immediately.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {currencies.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-colors ${
                  currency === code
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4">Expense Item</th>
                <th className="py-2.5 px-4">Type</th>
                <th className="py-2.5 pl-4 text-right">Official Cost ({currency})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {pathway.costs.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-4">
                    <div className="font-medium text-slate-900 dark:text-white">{item.label}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.note}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {item.officialOnly ? 'Government / Mandatory' : 'Travel / Personal Fund'}
                  </td>
                  <td className="py-3 pl-4 text-right font-mono font-semibold text-slate-900 dark:text-white tabular-nums whitespace-nowrap">
                    {formatCurrency(item.amountUSD, currency)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-200 dark:border-slate-700">
                <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white" colSpan={2}>
                  Total Estimated Real Cost (Mandatory Gov/Exams:{' '}
                  <span className="font-mono">{formatCurrency(officialOnlyUSD, currency)}</span>)
                </td>
                <td className="py-3.5 pl-4 text-right font-mono text-base font-bold text-teal-700 dark:text-teal-400 tabular-nums whitespace-nowrap">
                  {formatCurrency(totalCostUSD, currency)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
          <div className="text-amber-900 dark:text-amber-200">
            <span className="font-semibold">Scam Price Warning:</span> Unauthorized brokers often
            demand{' '}
            <span className="font-mono font-bold tabular-nums">
              {formatCurrency(pathway.agencyAverageOverchargeUSD, currency)}+
            </span>{' '}
            for this route. Never pay illegal middleman commissions.
          </div>
          <Link
            href="/cost-calculator"
            className="text-xs font-semibold text-amber-900 dark:text-amber-200 underline whitespace-nowrap shrink-0"
          >
            Customize in Calculator →
          </Link>
        </div>
      </section>

      {/* Section 5: Official Government & Embassy Sources */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            05. {t.officialSources}
          </h2>
          <span className="text-xs text-emerald-700 dark:text-emerald-400 font-medium inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Government Domains Only
          </span>
        </div>

        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {pathway.officialSources.map((src) => (
            <li
              key={src.url}
              className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5"
                >
                  <span>{src.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {src.authority} · Verified {src.verifiedDate}
                </div>
              </div>
              <span className="text-xs font-mono text-slate-400 dark:text-slate-500 truncate max-w-xs">
                {src.url}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
