'use client';

import React, { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PATHWAYS } from '@/data/pathways';
import { formatCurrency } from '@/data/translations';
import { PathwayTrack } from '@/data/types';
import PathwayCard from '@/components/PathwayCard';

const COUNTRIES = ['All', 'Canada', 'Australia', 'Germany', 'Japan', 'United Kingdom', 'Italy'] as const;
const QUALIFICATIONS = [
  'All',
  'Secondary (SSC/10th)',
  'High School (HSC/12th)',
  'Vocational Diploma',
  'Bachelor Degree',
] as const;

const BUDGET_RANGES = [
  { id: 'all', label: 'Any Official Budget', maxUSD: Infinity },
  { id: 'under-2000', label: 'Under $2,000', maxUSD: 2000 },
  { id: 'under-5000', label: 'Under $5,000', maxUSD: 5000 },
  { id: 'under-15000', label: 'Under $15,000', maxUSD: 15000 },
] as const;

export default function ExplorePage() {
  const { nationality, currentLocation, currency, t } = useApp();
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState<'all' | PathwayTrack>('all');
  const [targetCountry, setTargetCountry] = useState<string>('All');
  const [qualification, setQualification] = useState<string>('All');
  const [budgetId, setBudgetId] = useState<string>('all');
  const [strictProfileFilter, setStrictProfileFilter] = useState(true);

  const selectedBudget = BUDGET_RANGES.find((b) => b.id === budgetId) ?? BUDGET_RANGES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PATHWAYS.filter((p) => {
      if (strictProfileFilter) {
        if (
          !p.eligibleNationalities.includes(nationality) ||
          !p.acceptedCurrentLocations.includes(currentLocation)
        ) {
          return false;
        }
      }
      if (track !== 'all' && p.track !== track) return false;
      if (targetCountry !== 'All' && p.targetCountry !== targetCountry) return false;
      if (qualification !== 'All' && p.minEducation !== qualification) return false;
      if (p.estimatedTotalUSD > selectedBudget.maxUSD) return false;
      if (q) {
        const haystack = [
          p.title,
          p.targetCountry,
          p.sectorOrSubject,
          p.visaSubclass,
          ...p.rolesOrDegrees,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    query,
    track,
    targetCountry,
    qualification,
    selectedBudget.maxUSD,
    strictProfileFilter,
    nationality,
    currentLocation,
  ]);

  const resetFilters = () => {
    setQuery('');
    setTrack('all');
    setTargetCountry('All');
    setQualification('All');
    setBudgetId('all');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.navExplore}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Search and filter verified student degrees and skilled trade visas by country, skill, qualification, and real official cost.
          </p>
        </div>

        <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={strictProfileFilter}
            onChange={(e) => setStrictProfileFilter(e.target.checked)}
            className="w-4 h-4 accent-teal-700 rounded cursor-pointer"
          />
          <span>
            Only eligible for {nationality} (in {currentLocation})
          </span>
        </label>
      </div>

      {/* Filter Bar Surface */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Instant Search */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search trade, subject, role (e.g. Welder, Nurse, Computer Science)"
              className="w-full h-10 pl-9 pr-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            />
          </div>

          {/* Target Country */}
          <div className="md:col-span-2">
            <select
              aria-label="Filter by target country"
              value={targetCountry}
              onChange={(e) => setTargetCountry(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white cursor-pointer"
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Countries' : c}
                </option>
              ))}
            </select>
          </div>

          {/* Min Qualification */}
          <div className="md:col-span-3">
            <select
              aria-label="Filter by minimum qualification"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white cursor-pointer"
            >
              {QUALIFICATIONS.map((q) => (
                <option key={q} value={q}>
                  {q === 'All' ? 'Any Qualification' : `Min: ${q}`}
                </option>
              ))}
            </select>
          </div>

          {/* Budget Range */}
          <div className="md:col-span-2">
            <select
              aria-label="Filter by budget range"
              value={budgetId}
              onChange={(e) => setBudgetId(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white cursor-pointer"
            >
              {BUDGET_RANGES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.maxUSD === Infinity
                    ? b.label
                    : `Under ${formatCurrency(b.maxUSD, currency)}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Bottom Track Tabs + Result Count */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {(
              [
                { id: 'all', label: t.allTracks },
                { id: 'worker', label: t.workerTrack },
                { id: 'student', label: t.studentTrack },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTrack(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  track === tab.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="tabular-nums font-medium">
              {filtered.length} {filtered.length === 1 ? 'pathway' : 'pathways'} found
            </span>
            {(query || track !== 'all' || targetCountry !== 'All' || qualification !== 'All' || budgetId !== 'all') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 font-medium hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((pathway) => (
            <PathwayCard key={pathway.slug} pathway={pathway} />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            No pathways match your current filters
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            {strictProfileFilter
              ? `Some programs (like Australia MATES or Subclass 482) are currently active for specific nationalities. Uncheck the passport filter or widen your criteria.`
              : `Try clearing one of your search terms or expanding the budget filter.`}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium"
            >
              Reset All Filters
            </button>
            {strictProfileFilter && (
              <button
                type="button"
                onClick={() => setStrictProfileFilter(false)}
                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                Show All Nationalities ({PATHWAYS.length})
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
