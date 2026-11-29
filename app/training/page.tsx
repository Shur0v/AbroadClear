'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Clock, ExternalLink, MapPin, Phone, Search, ShieldCheck } from 'lucide-react';
import { TRAINING_CENTERS } from '@/data/training';

const ALL_SKILLS = [
  'All Skills',
  'German B1',
  'Japanese N4 / JFT-Basic',
  'IELTS Academic',
  'IELTS General',
  'OET Healthcare English',
  'Electrical Trade',
  'Welding & Fabrication',
  'Caregiving & Nursing',
  'Heavy Driving & Logistics',
] as const;

const COUNTRIES = ['All Countries', 'Bangladesh', 'India', 'UAE', 'Nepal', 'Philippines'] as const;

function TrainingDirectoryInner() {
  const searchParams = useSearchParams();
  const initialSkill = searchParams.get('skill') || 'All Skills';

  const [query, setQuery] = useState('');
  const [skillFilter, setSkillFilter] = useState<string>(
    ALL_SKILLS.includes(initialSkill as (typeof ALL_SKILLS)[number]) ? initialSkill : 'All Skills'
  );
  const [countryFilter, setCountryFilter] = useState<string>('All Countries');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRAINING_CENTERS.filter((center) => {
      if (countryFilter !== 'All Countries' && center.country !== countryFilter) return false;
      if (skillFilter !== 'All Skills' && !center.skillsCovered.includes(skillFilter)) return false;
      if (q) {
        const text = `${center.name} ${center.city} ${center.accreditation} ${center.skillsCovered.join(' ')}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [query, skillFilter, countryFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Skill Gap & Government-Approved Training Directory
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Missing a language score or trade certificate? Train at BMET TTCs, NSDC Skill Centres, Goethe-Institut, TESDA, or KHDA-accredited hubs with transparent fees.
        </p>
      </div>

      {/* Filters */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city, institute, BMET, NSDC, Goethe..."
            className="w-full h-10 pl-9 pr-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400"
          />
        </div>

        <div className="md:col-span-4">
          <select
            aria-label="Filter by required skill or language"
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white cursor-pointer"
          >
            {ALL_SKILLS.map((sk) => (
              <option key={sk} value={sk}>
                {sk}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            aria-label="Filter by training center country"
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white cursor-pointer"
          >
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((center) => (
            <article
              key={center.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-teal-700 dark:text-teal-400">
                    {center.country} · {center.city}
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Accredited
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {center.name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {center.accreditation} · ID:{' '}
                    <span className="font-mono">{center.accreditationNumber}</span>
                  </p>
                </div>

                <div className="text-sm text-slate-700 dark:text-slate-300">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                    Certified Courses Offered:
                  </span>
                  <span>{center.skillsCovered.join(' · ')}</span>
                </div>

                <dl className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Duration
                    </dt>
                    <dd className="mt-0.5 font-semibold text-slate-900 dark:text-white">
                      {center.courseDuration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Official Course Fee</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                      {center.feeRangeUSD}
                    </dd>
                  </div>
                </dl>

                <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      {center.address} ({center.schedule})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-mono tabular-nums">{center.phone}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={center.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                >
                  <span>Visit Official Training Center Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No training centers match those exact filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSkillFilter('All Skills');
              setCountryFilter('All Countries');
            }}
            className="px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium"
          >
            Show All Approved Centers
          </button>
        </div>
      )}
    </div>
  );
}

export default function TrainingPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-sm text-slate-500">
          Loading approved training directory...
        </div>
      }
    >
      <TrainingDirectoryInner />
    </Suspense>
  );
}
