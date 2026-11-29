'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  Globe,
  GraduationCap,
  Home,
  MapPin,
  Menu,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '@/context/AppContext';
import { CURRENT_LOCATIONS, NATIONALITIES } from '@/data/pathways';
import { CurrentLocation, LanguageCode, Nationality } from '@/data/types';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    nationality,
    currentLocation,
    language,
    theme,
    trackedPathways,
    t,
    setNationality,
    setCurrentLocation,
    setLanguage,
    toggleTheme,
  } = useApp();

  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [mobileContextOpen, setMobileContextOpen] = useState(false);

  const trackedCount = Object.keys(trackedPathways).length;

  const navGroups = [
    {
      label: 'Discover',
      items: [
        { href: '/', label: t.navHome, icon: Home },
        { href: '/explore', label: t.navExplore, icon: Compass },
        { href: '/eligibility', label: t.navEligibility, icon: ClipboardCheck },
      ],
    },
    {
      label: 'Prepare',
      items: [
        { href: '/tracker', label: t.navTracker, icon: CheckCircle2, count: trackedCount },
        { href: '/cost-calculator', label: t.navCost, icon: Calculator },
        { href: '/cv-builder', label: t.navCv, icon: FileText },
      ],
    },
    {
      label: 'Verify & Connect',
      items: [
        { href: '/verify', label: t.navVerify, icon: ShieldCheck },
        { href: '/training', label: t.navTraining, icon: GraduationCap },
        { href: '/verified-partners', label: t.navPartners, icon: Building2 },
      ],
    },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const currentPageLabel = (() => {
    if (pathname === '/') return t.navHome;
    if (pathname.startsWith('/pathway/')) return 'Pathway Guide';
    for (const group of navGroups) {
      for (const item of group.items) {
        if (isActive(item.href)) return item.label;
      }
    }
    return 'PathwayBridge';
  })();

  const langOptions: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'bn', label: 'বাংলা' },
    { code: 'hi', label: 'हिन्दी' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row">
      {/* Desktop Sticky Sidebar */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
        <div className="h-16 px-6 flex items-center border-b border-slate-200 dark:border-slate-800">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            PathwayBridge
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6" aria-label="Main navigation">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="px-3 mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                {group.label}
              </div>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-teal-700 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500'
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {'count' in item && typeof item.count === 'number' && item.count > 0 && (
                          <span className="text-xs font-mono tabular-nums text-teal-700 dark:text-teal-400">
                            {item.count}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom Language & Theme Controls */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div
              className="flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg flex-1"
              role="group"
              aria-label="Language switcher"
            >
              {langOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    language === opt.code
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Top Header */}
        <header className="no-print hidden lg:flex sticky top-0 z-30 h-16 px-8 items-center justify-between gap-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 min-w-0">
            <span className="truncate text-slate-900 dark:text-white font-semibold">
              {currentPageLabel}
            </span>
          </div>

          {/* Global Nationality & Current Location Context Controls */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2">
              <label
                htmlFor="desktop-nationality"
                className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1 whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5" />
                {t.nationalityLabel}
              </label>
              <select
                id="desktop-nationality"
                value={nationality}
                onChange={(e) => setNationality(e.target.value as Nationality)}
                className="h-9 px-2.5 text-sm font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 cursor-pointer"
              >
                {NATIONALITIES.map((nat) => (
                  <option key={nat} value={nat}>
                    {nat}
                  </option>
                ))}
              </select>
            </div>

            <div className="h-5 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <label
                htmlFor="desktop-location"
                className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1 whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5" />
                {t.currentLocationLabel}
              </label>
              <select
                id="desktop-location"
                value={currentLocation}
                onChange={(e) => setCurrentLocation(e.target.value as CurrentLocation)}
                className="h-9 px-2.5 text-sm font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 cursor-pointer"
              >
                {CURRENT_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <Link
              href="/eligibility"
              className="ml-2 px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {t.navEligibility}
            </Link>
          </div>
        </header>

        {/* Mobile Compact Top Header (<= 52px to respect 15% mobile sticky cap) */}
        <header className="no-print lg:hidden sticky top-0 z-30 h-13 px-4 flex items-center justify-between gap-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <Link
            href="/"
            className="text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            PathwayBridge
          </Link>

          <button
            type="button"
            onClick={() => setMobileContextOpen(true)}
            className="min-h-[40px] px-3 py-1.5 flex items-center gap-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-lg border border-slate-200 dark:border-slate-700 whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
            <span className="max-w-[140px] truncate">
              {nationality} · {currentLocation}
            </span>
            <SlidersHorizontal className="w-3 h-3 text-slate-500" />
          </button>
        </header>

        {/* Page Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10 pb-24 lg:pb-14">
          {children}
        </main>

        {/* Quiet Footer (Desktop) */}
        <footer className="no-print hidden lg:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="max-w-6xl mx-auto px-8 py-6 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>PathwayBridge — Verified Migration, Study & Skilled Work Directory</span>
            <div className="flex items-center gap-6">
              <Link href="/verify" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                Scam Safety & Verification
              </Link>
              <Link href="/training" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                Approved Training
              </Link>
              <Link href="/verified-partners" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                Licensed Agencies
              </Link>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Fixed Ergonomic Bottom Navigation Bar (56px height) */}
      <nav
        aria-label="Mobile navigation"
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-40 h-15 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 items-center px-1"
      >
        {[
          { href: '/', label: 'Home', icon: Home },
          { href: '/explore', label: 'Explore', icon: Compass },
          { href: '/eligibility', label: 'Check', icon: ClipboardCheck },
          { href: '/tracker', label: 'Tracker', icon: CheckCircle2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                active
                  ? 'text-teal-700 dark:text-teal-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileToolsOpen(true)}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
            mobileToolsOpen ||
            ['/cost-calculator', '/cv-builder', '/verify', '/training', '/verified-partners'].some((r) =>
              isActive(r)
            )
              ? 'text-teal-700 dark:text-teal-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span>Tools</span>
        </button>
      </nav>

      {/* Mobile Bottom Sheet: Context Settings (Nationality, Location, Language, Theme) */}
      <AnimatePresence>
        {mobileContextOpen && (
          <div className="no-print lg:hidden fixed inset-0 z-50 flex items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileContextOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full bg-white dark:bg-slate-900 rounded-t-2xl border-t border-slate-200 dark:border-slate-800 p-5 space-y-5 z-10"
            >
              <div className="w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto" />
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  Profile & Display Settings
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileContextOpen(false)}
                  aria-label="Close settings"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                    {t.nationalityLabel}
                  </label>
                  <select
                    value={nationality}
                    onChange={(e) => setNationality(e.target.value as Nationality)}
                    className="w-full h-11 px-3 text-sm font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  >
                    {NATIONALITIES.map((nat) => (
                      <option key={nat} value={nat}>
                        {nat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                    {t.currentLocationLabel}
                  </label>
                  <select
                    value={currentLocation}
                    onChange={(e) => setCurrentLocation(e.target.value as CurrentLocation)}
                    className="w-full h-11 px-3 text-sm font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                  >
                    {CURRENT_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg flex-1">
                    {langOptions.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => setLanguage(opt.code)}
                        className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors ${
                          language === opt.code
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="h-10 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200"
                  >
                    {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    {theme === 'light' ? 'Dark' : 'Light'}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMobileContextOpen(false)}
                className="w-full h-11 rounded-lg bg-teal-700 text-white text-sm font-medium"
              >
                Apply & View Opportunities
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Sheet: Additional Tools & Directories */}
      <AnimatePresence>
        {mobileToolsOpen && (
          <div className="no-print lg:hidden fixed inset-0 z-50 flex items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileToolsOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full bg-white dark:bg-slate-900 rounded-t-2xl border-t border-slate-200 dark:border-slate-800 p-5 space-y-4 z-10"
            >
              <div className="w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto" />
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  Tools & Directories
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileToolsOpen(false)}
                  aria-label="Close tools menu"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  {
                    href: '/cost-calculator',
                    label: t.navCost,
                    desc: 'Official fees & currency converter',
                    icon: Calculator,
                  },
                  {
                    href: '/cv-builder',
                    label: t.navCv,
                    desc: 'Europass, Canadian & Trade CV PDF',
                    icon: FileText,
                  },
                  {
                    href: '/verify',
                    label: t.navVerify,
                    desc: 'Official visa check & red flags',
                    icon: ShieldCheck,
                  },
                  {
                    href: '/training',
                    label: t.navTraining,
                    desc: 'BMET, NSDC & certified language centers',
                    icon: GraduationCap,
                  },
                  {
                    href: '/verified-partners',
                    label: t.navPartners,
                    desc: 'Licensed agencies & direct employers',
                    icon: Building2,
                  },
                ].map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      onClick={() => setMobileToolsOpen(false)}
                      className="flex items-center gap-3.5 py-3.5 min-h-[56px]"
                    >
                      <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-slate-900 dark:text-white">
                          {tool.label}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {tool.desc}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
