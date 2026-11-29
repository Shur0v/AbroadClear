'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Plus,
  Trash2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PATHWAYS } from '@/data/pathways';
import { formatCurrency } from '@/data/translations';

export default function TrackerPage() {
  const {
    trackedPathways,
    matchingPathways,
    currency,
    startPathway,
    removePathway,
    toggleTrackerStep,
    updateTrackerNotes,
  } = useApp();

  const [selectedAddSlug, setSelectedAddSlug] = useState<string>('');

  const trackedList = useMemo(() => {
    return Object.values(trackedPathways)
      .map((state) => {
        const pathway = PATHWAYS.find((p) => p.slug === state.slug);
        if (!pathway) return null;
        const total = pathway.phases.length;
        const done = state.completedStepIds.filter((id) =>
          pathway.phases.some((ph) => ph.id === id)
        ).length;
        const percent = total > 0 ? Math.round((done / total) * 100) : 0;
        return { state, pathway, total, done, percent };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [trackedPathways]);

  const untrackedPathways = useMemo(() => {
    return PATHWAYS.filter((p) => !trackedPathways[p.slug]);
  }, [trackedPathways]);

  const handleQuickAdd = () => {
    const target = selectedAddSlug || untrackedPathways[0]?.slug;
    if (target) {
      startPathway(target);
      setSelectedAddSlug('');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            My Step-by-Step Progress Tracker
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track your Passport, Skill Test, Language Exam, Medical, and Visa milestones. Saved automatically in your browser.
          </p>
        </div>

        {untrackedPathways.length > 0 && (
          <div className="flex items-center gap-2">
            <select
              aria-label="Choose a pathway to add to tracker"
              value={selectedAddSlug || untrackedPathways[0]?.slug || ''}
              onChange={(e) => setSelectedAddSlug(e.target.value)}
              className="h-10 px-3 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white max-w-[240px]"
            >
              {untrackedPathways.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.targetCountry} — {p.title.slice(0, 32)}...
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {trackedList.length === 0 ? (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center mx-auto">
            <Compass className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            No pathways tracked yet
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Save any Student or Skilled Worker pathway to unlock an interactive milestone checklist from Passport to Visa Approval.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            {matchingPathways[0] && (
              <button
                type="button"
                onClick={() => startPathway(matchingPathways[0].slug)}
                className="h-10 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold"
              >
                Start Tracking {matchingPathways[0].targetCountry}
              </button>
            )}
            <Link
              href="/explore"
              className="h-10 px-5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium inline-flex items-center"
            >
              Explore All Pathways
            </Link>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {trackedList.map(({ state, pathway, total, done, percent }) => (
            <article
              key={pathway.slug}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6"
            >
              {/* Header & Live Progress Summary */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center flex-wrap gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-teal-700 dark:text-teal-400">
                      {pathway.targetCountry}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Started {state.startedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      Est. {formatCurrency(pathway.estimatedTotalUSD, currency)}
                    </span>
                  </div>
                  <Link
                    href={`/pathway/${pathway.slug}`}
                    className="block text-lg font-bold text-slate-900 dark:text-white hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
                  >
                    {pathway.title}
                  </Link>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/pathway/${pathway.slug}`}
                    className="h-9 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
                  >
                    <span>Open Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => removePathway(pathway.slug)}
                    aria-label={`Remove ${pathway.title} from tracker`}
                    className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-600 hover:border-rose-200 dark:hover:border-rose-900 flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Visual Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Your Preparation: {percent}% Complete
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {done} of {total} phases done
                  </span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      percent === 100 ? 'bg-emerald-600' : 'bg-teal-600'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              {/* Interactive Checklist */}
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {pathway.phases.map((phase) => {
                  const isChecked = state.completedStepIds.includes(phase.id);
                  return (
                    <li key={phase.id} className="py-3.5 first:pt-1 last:pb-1">
                      <label className="flex items-start gap-3.5 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleTrackerStep(pathway.slug, phase.id)}
                          className="mt-1 w-4 h-4 accent-teal-700 rounded cursor-pointer shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`text-sm font-semibold transition-colors ${
                                isChecked
                                  ? 'line-through text-slate-400 dark:text-slate-500'
                                  : 'text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400'
                              }`}
                            >
                              {phase.phaseNumber}. {phase.title}
                            </span>
                            <span className="text-xs font-mono text-slate-400 tabular-nums">
                              {isChecked ? (
                                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-sans font-medium">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Completed
                                </span>
                              ) : (
                                `Est. ${phase.estimatedDays}`
                              )}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {phase.checklistItem}
                          </p>
                        </div>
                      </label>
                    </li>
                  );
                })}
              </ul>

              {/* Personal Preparation Notes (Persisted in localStorage) */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <label
                  htmlFor={`notes-${pathway.slug}`}
                  className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5"
                >
                  Personal Notes & Dates (Exam date, embassy appointment, university deadlines)
                </label>
                <textarea
                  id={`notes-${pathway.slug}`}
                  rows={2}
                  value={state.personalNotes}
                  onChange={(e) => updateTrackerNotes(pathway.slug, e.target.value)}
                  placeholder="Write down your exam dates, passport expiry, or document reminders..."
                  className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
                />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
