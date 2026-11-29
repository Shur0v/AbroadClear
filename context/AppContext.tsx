'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PATHWAYS } from '@/data/pathways';
import { UI_TRANSLATIONS } from '@/data/translations';
import {
  CVDraft,
  CurrencyCode,
  CurrentLocation,
  LanguageCode,
  Nationality,
  Pathway,
  TrackedPathwayState,
} from '@/data/types';

const STORAGE_KEY = 'pathwaybridge_state_v1';

const DEFAULT_CV_DRAFT: CVDraft = {
  template: 'europass',
  fullName: 'Tariqul Hasan',
  headline: 'Certified Industrial Electrician & PLC Maintenance Technician',
  email: 'tariqul.hasan@example.com',
  phone: '+880 1711-000000',
  location: 'Dhaka, Bangladesh (Currently in Dubai, UAE)',
  nationality: 'Bangladeshi',
  summary:
    'Safety-focused industrial electrician with 4+ years of hands-on experience in commercial switchgear, three-phase motor control, and preventive facility maintenance across ISO-certified projects.',
  skills:
    '3-Phase Wiring, Switchgear Maintenance, PLC Troubleshooting, Blueprint Reading, OSHA/NEBOSH Safety, Preventive Maintenance',
  certifications:
    'BMET Level-3 National Electrical Trade Certificate · German A2 (B1 in progress) · UAE DEWA Safety Card',
  languages: 'Bengali (Native), English (Conversational B1), German (B1 Target), Hindi (Conversational)',
  experiences: [
    {
      id: 'exp-1',
      role: 'Industrial Electrician',
      company: 'Al-Futtaim Engineering Facilities',
      location: 'Dubai, UAE',
      startDate: 'Mar 2023',
      endDate: 'Present',
      highlights:
        'Installed and maintained 415V distribution boards across 3 commercial complexes.\nReduced electrical downtime by 22% through structured weekly thermal inspections.\nFollowed strict lockout/tagout (LOTO) compliance with zero safety incidents.',
    },
    {
      id: 'exp-2',
      role: 'Junior Electrical Technician',
      company: 'Bengal Power & Industrial Services',
      location: 'Dhaka, Bangladesh',
      startDate: 'Jan 2021',
      endDate: 'Feb 2023',
      highlights:
        'Assisted senior engineers in conduit layout, cable pulling, and industrial panel termination.\nPerformed routine continuity and insulation resistance testing using Fluke meters.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Diploma in Electrical Technology (2 Years)',
      institution: 'Bangladesh-Korea Technical Training Centre (BKTTC)',
      location: 'Dhaka, Bangladesh',
      year: '2020',
    },
  ],
};

interface PersistedState {
  nationality: Nationality;
  currentLocation: CurrentLocation;
  language: LanguageCode;
  theme: 'light' | 'dark';
  currency: CurrencyCode;
  trackedPathways: Record<string, TrackedPathwayState>;
  cvDraft: CVDraft;
}

interface AppContextValue extends PersistedState {
  hydrated: boolean;
  t: (typeof UI_TRANSLATIONS)['en'];
  matchingPathways: Pathway[];
  setNationality: (val: Nationality) => void;
  setCurrentLocation: (val: CurrentLocation) => void;
  setLanguage: (val: LanguageCode) => void;
  toggleTheme: () => void;
  setCurrency: (val: CurrencyCode) => void;
  startPathway: (slug: string) => void;
  removePathway: (slug: string) => void;
  toggleTrackerStep: (slug: string, stepId: string) => void;
  updateTrackerNotes: (slug: string, notes: string) => void;
  isPathwayTracked: (slug: string) => boolean;
  setCvDraft: React.Dispatch<React.SetStateAction<CVDraft>>;
  resetCvDraft: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [nationality, setNationalityState] = useState<Nationality>('Bangladesh');
  const [currentLocation, setCurrentLocationState] = useState<CurrentLocation>('Bangladesh');
  const [language, setLanguageState] = useState<LanguageCode>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const [trackedPathways, setTrackedPathways] = useState<Record<string, TrackedPathwayState>>({
    'germany-ausbildung-skilled-trades': {
      slug: 'germany-ausbildung-skilled-trades',
      startedAt: 'Nov 10, 2026',
      completedStepIds: ['de-p1'],
      personalNotes: 'Booking Goethe B1 mock test next month at Dhanmondi center.',
    },
  });
  const [cvDraft, setCvDraft] = useState<CVDraft>(DEFAULT_CV_DRAFT);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          if (parsed.nationality) setNationalityState(parsed.nationality);
          if (parsed.currentLocation) setCurrentLocationState(parsed.currentLocation);
          if (parsed.language) setLanguageState(parsed.language);
          if (parsed.theme === 'dark' || parsed.theme === 'light') setTheme(parsed.theme);
          if (parsed.currency) setCurrencyState(parsed.currency);
          if (parsed.trackedPathways) setTrackedPathways(parsed.trackedPathways);
          if (parsed.cvDraft) setCvDraft(parsed.cvDraft);
        }
      } catch {
        // Ignore malformed storage
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Sync theme class to <html>
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme, hydrated]);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedState = {
        nationality,
        currentLocation,
        language,
        theme,
        currency,
        trackedPathways,
        cvDraft,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Storage quota fallback
    }
  }, [
    hydrated,
    nationality,
    currentLocation,
    language,
    theme,
    currency,
    trackedPathways,
    cvDraft,
  ]);

  const setNationality = (val: Nationality) => {
    setNationalityState(val);
    if (val === 'Bangladesh' && currency === 'INR') setCurrencyState('BDT');
    if (val === 'India' && currency === 'BDT') setCurrencyState('INR');
  };

  const setCurrentLocation = (val: CurrentLocation) => setCurrentLocationState(val);
  const setLanguage = (val: LanguageCode) => setLanguageState(val);
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const setCurrency = (val: CurrencyCode) => setCurrencyState(val);

  const startPathway = (slug: string) => {
    setTrackedPathways((prev) => {
      if (prev[slug]) return prev;
      return {
        ...prev,
        [slug]: {
          slug,
          startedAt: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
          completedStepIds: [],
          personalNotes: '',
        },
      };
    });
  };

  const removePathway = (slug: string) => {
    setTrackedPathways((prev) => {
      const next = { ...prev };
      delete next[slug];
      return next;
    });
  };

  const toggleTrackerStep = (slug: string, stepId: string) => {
    setTrackedPathways((prev) => {
      const current = prev[slug];
      if (!current) return prev;
      const exists = current.completedStepIds.includes(stepId);
      const completedStepIds = exists
        ? current.completedStepIds.filter((id) => id !== stepId)
        : [...current.completedStepIds, stepId];
      return {
        ...prev,
        [slug]: { ...current, completedStepIds },
      };
    });
  };

  const updateTrackerNotes = (slug: string, notes: string) => {
    setTrackedPathways((prev) => {
      const current = prev[slug];
      if (!current) return prev;
      return {
        ...prev,
        [slug]: { ...current, personalNotes: notes },
      };
    });
  };

  const isPathwayTracked = (slug: string) => Boolean(trackedPathways[slug]);

  const resetCvDraft = () => setCvDraft(DEFAULT_CV_DRAFT);

  const matchingPathways = useMemo(() => {
    return PATHWAYS.filter(
      (p) =>
        p.eligibleNationalities.includes(nationality) &&
        p.acceptedCurrentLocations.includes(currentLocation)
    );
  }, [nationality, currentLocation]);

  const t = UI_TRANSLATIONS[language];

  return (
    <AppContext.Provider
      value={{
        hydrated,
        nationality,
        currentLocation,
        language,
        theme,
        currency,
        trackedPathways,
        cvDraft,
        t,
        matchingPathways,
        setNationality,
        setCurrentLocation,
        setLanguage,
        toggleTheme,
        setCurrency,
        startPathway,
        removePathway,
        toggleTrackerStep,
        updateTrackerNotes,
        isPathwayTracked,
        setCvDraft,
        resetCvDraft,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
