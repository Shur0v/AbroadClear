'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Globe,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CURRENT_LOCATIONS, NATIONALITIES, PATHWAYS } from '@/data/pathways';
import { CurrentLocation, Nationality, PathwayTrack } from '@/data/types';
import PathwayCard from '@/components/PathwayCard';

export default function HomePage() {
  const {
    nationality,
    currentLocation,
    setNationality,
    setCurrentLocation,
    matchingPathways,
    trackedPathways,
    t,
  } = useApp();

  const [activeTrack, setActiveTrack] = useState<'all' | PathwayTrack>('all');

  const visiblePathways = useMemo(() => {
    if (activeTrack === 'all') return matchingPathways;
    return matchingPathways.filter((p) => p.track === activeTrack);
  }, [matchingPathways, activeTrack]);

  const studentCount = matchingPathways.filter((p) => p.track === 'student').length;
  const workerCount = matchingPathways.filter((p) => p.track === 'worker').length;
  const isThirdCountry = nationality !== currentLocation;
  const trackedTotal = Object.keys(trackedPathways).length;

  return (
    <div className="space-y-10">
      {/* Hero Section with Inline Nationality & Current Location Context Selector */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="max-w-3xl">
          <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
            <span className="text-teal-700 dark:text-teal-400 font-semibold">
              100% Official Source Directory
            </span>
            <span aria-hidden="true">·</span>
            <span>Zero Brokerage Fees</span>
            <span aria-hidden="true">·</span>
            <span>Verified November 2026</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.18]">
            {t.heroHeadline}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {t.heroSubheading}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/eligibility"
              className="h-11 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>{t.heroPrimaryCta}</span>
            </Link>
            <Link
              href="/explore"
              className="h-11 px-5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>{t.heroSecondaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Interactive Dual Location & Citizenship Engine Strip */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label
              htmlFor="hero-nationality"
              className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
            >
              1. Your Passport / Citizenship
            </label>
            <div className="relative">
              <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="hero-nationality"
                value={nationality}
                onChange={(e) => setNationality(e.target.value as Nationality)}
                className="w-full h-11 pl-9 pr-3 text-sm font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 cursor-pointer"
              >
                {NATIONALITIES.map((nat) => (
                  <option key={nat} value={nat}>
                    {nat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="hero-location"
              className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5"
            >
              2. Where You Currently Live / Work
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="hero-location"
                value={currentLocation}
                onChange={(e) => setCurrentLocation(e.target.value as CurrentLocation)}
                className="w-full h-11 pl-9 pr-3 text-sm font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 cursor-pointer"
              >
                {CURRENT_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="md:col-span-4 flex items-center justify-between md:justify-end gap-4 h-11 px-4 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80">
            <span className="text-xs text-slate-600 dark:text-slate-300">
              {isThirdCountry
                ? `Third-country route (${nationality} in ${currentLocation})`
                : `Direct routes for ${nationality}`}
            </span>
            <span className="text-sm font-mono font-semibold text-teal-700 dark:text-teal-400 tabular-nums shrink-0">
              {matchingPathways.length} / {PATHWAYS.length} Open
            </span>
          </div>
        </div>
      </section>

      {/* Dual-Track Pathway Discovery */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.availableForYou}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Showing verified programs accepting{' '}
              <span className="font-medium text-slate-900 dark:text-white">{nationality}</span>{' '}
              citizens applying from{' '}
              <span className="font-medium text-slate-900 dark:text-white">{currentLocation}</span>.
            </p>
          </div>

          {/* Functional Segmented Track Switcher */}
          <div
            className="inline-flex items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start sm:self-auto"
            role="tablist"
            aria-label="Filter by track"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'all'}
              onClick={() => setActiveTrack('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeTrack === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.allTracks} ({matchingPathways.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'worker'}
              onClick={() => setActiveTrack('worker')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeTrack === 'worker'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.workerTrack} ({workerCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'student'}
              onClick={() => setActiveTrack('student')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeTrack === 'student'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.studentTrack} ({studentCount})
            </button>
          </div>
        </div>

        {/* Third-Country Context Callout when user is in UAE / Qatar / Malaysia */}
        {isThirdCountry && (
          <div className="px-4 py-3 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 text-sm text-teal-900 dark:text-teal-200">
            <span className="font-semibold">Applying from {currentLocation}:</span> You can file
            your embassy biometrics, police clearances, and skills assessments directly from{' '}
            {currentLocation} for the pathways shown below—without returning to {nationality} first.
          </div>
        )}

        {visiblePathways.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visiblePathways.map((pathway) => (
              <PathwayCard key={pathway.slug} pathway={pathway} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              No active {activeTrack === 'student' ? 'student' : 'skilled worker'} pathways match{' '}
              {nationality} from {currentLocation} right now.
            </p>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Try switching to All Pathways or browse the full directory to see nationality rules.
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTrack('all')}
                className="px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-medium"
              >
                Show All Matching Pathways
              </button>
              <Link
                href="/explore"
                className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                Explore Full Directory
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Essential Self-Service Tools Grid (Flat Single-Elevation Surface) */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Prepare independently, step by step
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Free, deterministic tools built to protect you from fake offers and hidden fees.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              href: '/tracker',
              icon: CheckCircle2,
              title: 'Step-by-Step Progress Tracker',
              meta: trackedTotal > 0 ? `${trackedTotal} active pathway saved` : 'Saved in browser',
              desc: 'Track Passport, Skill Test, Language Exam, Medical, and Visa milestones with a live checklist.',
            },
            {
              href: '/cost-calculator',
              icon: Calculator,
              title: 'Transparent Cost Estimator',
              meta: 'USD · BDT · INR · EUR · CAD · AUD',
              desc: 'Compare official embassy fees against typical agency markups before paying anyone.',
            },
            {
              href: '/cv-builder',
              icon: FileText,
              title: 'International Standard CV Builder',
              meta: 'Europass · Canada · Australia · Trade',
              desc: 'Build a clean, recruiter-ready resume formatted to each destination country and export to PDF.',
            },
            {
              href: '/verify',
              icon: ShieldCheck,
              title: 'Scam Alert & Visa Verification Hub',
              meta: 'VEVO · IRCC · GOV.UK · BMET',
              desc: 'Direct links to official government portals to verify job offers, permits, and licenses yourself.',
            },
            {
              href: '/training',
              icon: GraduationCap,
              title: 'Approved Training Centers',
              meta: 'BMET TTC · NSDC · Goethe · TESDA',
              desc: 'Missing German B1, Japanese N4, or 6G Welding? Find government-accredited centers near you.',
            },
            {
              href: '/verified-partners',
              icon: Building2,
              title: 'Licensed Agencies & Direct Employers',
              meta: 'License numbers verified',
              desc: 'Connect with state-owned agencies and foreign employers that hire directly without illegal fees.',
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-600/50 dark:hover:border-teal-500/50 rounded-xl p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-teal-700 dark:text-teal-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {tool.meta}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
                <div className="mt-4 text-xs font-semibold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1">
                  <span>Open tool</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
