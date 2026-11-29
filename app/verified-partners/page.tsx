'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { VERIFIED_PARTNERS } from '@/data/partners';

const TARGET_COUNTRIES = [
  'All Destinations',
  'Germany',
  'Japan',
  'United Kingdom',
  'Canada',
  'Australia',
  'Italy',
] as const;

export default function VerifiedPartnersPage() {
  const { nationality } = useApp();
  const [query, setQuery] = useState('');
  const [partnerType, setPartnerType] = useState<'all' | 'direct-employer' | 'licensed-agency'>('all');
  const [targetCountry, setTargetCountry] = useState<string>('All Destinations');
  const [onlyMyNationality, setOnlyMyNationality] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERIFIED_PARTNERS.filter((partner) => {
      if (partnerType !== 'all' && partner.type !== partnerType) return false;
      if (
        targetCountry !== 'All Destinations' &&
        !partner.targetCountries.includes(targetCountry)
      ) {
        return false;
      }
      if (onlyMyNationality && !partner.nationalitiesServed.includes(nationality)) {
        return false;
      }
      if (q) {
        const hay = [
          partner.name,
          partner.licenseNumber,
          partner.country,
          partner.issuingAuthority,
          ...partner.specializations,
          ...partner.targetCountries,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, partnerType, targetCountry, onlyMyNationality, nationality]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Verified Agencies & Direct Foreign Employers
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Bridge safely from preparation to real applications. Every listing displays its public license code or direct government recruitment portal.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyMyNationality}
            onChange={(e) => setOnlyMyNationality(e.target.checked)}
            className="w-4 h-4 accent-teal-700 rounded cursor-pointer"
          />
          <span>Serving {nationality} citizens</span>
        </label>
      </div>

      {/* Filter Bar */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search agency name, license number (e.g. RL-1482, BOESL, NHS)..."
              className="w-full h-10 pl-9 pr-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by target country"
              value={targetCountry}
              onChange={(e) => setTargetCountry(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white cursor-pointer"
            >
              {TARGET_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <div className="grid grid-cols-3 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg h-10 items-center">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'direct-employer', label: 'Direct' },
                  { id: 'licensed-agency', label: 'Licensed' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPartnerType(tab.id)}
                  className={`py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    partnerType === tab.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners List */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((partner) => (
            <article
              key={partner.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-teal-700 dark:text-teal-400">
                    {partner.type === 'direct-employer'
                      ? 'Direct Foreign Employer Portal'
                      : 'Government-Licensed Agency'}{' '}
                    · {partner.country}
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified {partner.verifiedDate}
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {partner.name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    License / ID:{' '}
                    <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                      {partner.licenseNumber}
                    </span>{' '}
                    · {partner.issuingAuthority}
                  </p>
                </div>

                <dl className="space-y-2 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Destinations</dt>
                    <dd className="font-semibold text-slate-900 dark:text-white mt-0.5">
                      {partner.targetCountries.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Specializations</dt>
                    <dd className="text-slate-800 dark:text-slate-200 mt-0.5">
                      {partner.specializations.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Fee Policy</dt>
                    <dd className="font-medium text-emerald-700 dark:text-emerald-400 mt-0.5">
                      {partner.feePolicy}
                    </dd>
                  </div>
                </dl>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {partner.notes}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {partner.contactEmail}
                </span>
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No partners match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setPartnerType('all');
              setTargetCountry('All Destinations');
              setOnlyMyNationality(false);
            }}
            className="px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Safety Cross-Link */}
      <div className="bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
        <span>
          Always cross-verify any agency license number directly on the government BMET or eMigrate registry before signing a contract or paying fees.
        </span>
        <Link
          href="/verify"
          className="font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
        >
          Open Verification Hub →
        </Link>
      </div>
    </div>
  );
}
