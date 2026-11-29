'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Phone,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { SCAM_RED_FLAGS, VERIFICATION_PORTALS } from '@/data/verifications';

export default function VerifyPage() {
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [checkedFlags, setCheckedFlags] = useState<string[]>([]);

  const countries = ['All', ...VERIFICATION_PORTALS.map((p) => p.country)];

  const visiblePortals =
    selectedCountry === 'All'
      ? VERIFICATION_PORTALS
      : VERIFICATION_PORTALS.filter((p) => p.country === selectedCountry);

  const toggleFlag = (id: string) => {
    setCheckedFlags((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Scam Alert & Official Visa Verification Hub
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Never trust an unverified PDF or WhatsApp screenshot. Use official government portals below to verify job offers, work permits, and agency licenses yourself.
        </p>
      </div>

      {/* Interactive Offer Safety / Red Flags Self-Check */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              01. Interactive Red Flags Checklist — Test Your Offer
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Check any warning sign that applies to an agency or job offer you received.
            </p>
          </div>

          <div
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto ${
              checkedFlags.length === 0
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900'
                : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900'
            }`}
          >
            {checkedFlags.length === 0 ? (
              <>
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>0 Red Flags Selected — Still Verify on Official Portals</span>
              </>
            ) : (
              <>
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>
                  High Scam Risk ({checkedFlags.length} Warning{' '}
                  {checkedFlags.length === 1 ? 'Sign' : 'Signs'} Detected) — Do Not Pay
                </span>
              </>
            )}
          </div>
        </div>

        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {SCAM_RED_FLAGS.map((flag) => {
            const flagged = checkedFlags.includes(flag.id);
            return (
              <li key={flag.id} className="py-4 first:pt-1 last:pb-1">
                <label className="flex items-start gap-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={flagged}
                    onChange={() => toggleFlag(flag.id)}
                    className="mt-1 w-4 h-4 accent-rose-600 rounded cursor-pointer shrink-0"
                  />
                  <div className="space-y-1">
                    <div
                      className={`text-sm font-semibold ${
                        flagged
                          ? 'text-rose-700 dark:text-rose-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {flag.title}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {flag.explanation}
                    </p>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                      Safe action: {flag.safeAlternative}
                    </p>
                  </div>
                </label>
              </li>
            );
          })}
        </ul>

        {checkedFlags.length > 0 && (
          <div className="p-4 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-rose-900 dark:text-rose-200">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <span>
                <strong>Stop immediately:</strong> Do not hand over your original passport or send
                money. Cross-check the agency license or employer using the official government
                portals below.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCheckedFlags([])}
              className="text-xs font-semibold underline whitespace-nowrap shrink-0"
            >
              Clear checks
            </button>
          </div>
        )}
      </section>

      {/* Official Government Verification Portals by Country */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              02. Official Government Verification Portals
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Only enter your passport or application number on official government domains.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {countries.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCountry(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCountry === c
                    ? 'bg-teal-700 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visiblePortals.map((portal) => (
            <article
              key={portal.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-teal-700 dark:text-teal-400">
                      {portal.country}
                    </span>{' '}
                    · {portal.authority}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {portal.portalName}
                  </h3>
                </div>

                <div>
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    What you can verify:
                  </div>
                  <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
                    {portal.whatYouCanVerify.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    How to verify yourself:
                  </div>
                  <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {portal.stepByStep.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>{portal.helpline}</span>
                </div>
                <a
                  href={portal.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-10 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Open Official Verification Portal</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Cross-link to Verified Partners */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Looking for licensed agencies or direct foreign employers?
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Browse state-owned recruiting agencies and official direct hiring portals with verified license numbers.
          </p>
        </div>
        <Link
          href="/verified-partners"
          className="h-10 px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center whitespace-nowrap shrink-0"
        >
          Browse Verified Partners →
        </Link>
      </div>
    </div>
  );
}
