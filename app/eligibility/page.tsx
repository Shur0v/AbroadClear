'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  GraduationCap,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CURRENT_LOCATIONS, NATIONALITIES, PATHWAYS } from '@/data/pathways';
import { formatCurrency } from '@/data/translations';
import { CurrentLocation, Nationality, Pathway, PathwayTrack } from '@/data/types';

type EducationLevel =
  | 'Secondary (SSC/10th)'
  | 'High School (HSC/12th)'
  | 'Vocational Diploma'
  | 'Bachelor Degree';

const EDU_RANK: Record<EducationLevel, number> = {
  'Secondary (SSC/10th)': 1,
  'High School (HSC/12th)': 2,
  'Vocational Diploma': 3,
  'Bachelor Degree': 4,
};

const SKILL_OPTIONS = [
  'Electrical / HVAC / Plumbing',
  'Welding / Fabrication / Mechanics',
  'Nursing / Caregiving / Allied Health',
  'Chef / Hospitality / Food Service',
  'Heavy Driving / Logistics',
  'Computer Science / Engineering / STEM',
  'Business / Finance / Management',
] as const;

interface MatchResult {
  pathway: Pathway;
  score: number;
  have: string[];
  missing: string[];
  suggestedSkillLink?: string;
}

export default function EligibilityPage() {
  const {
    nationality: globalNat,
    currentLocation: globalLoc,
    currency,
    setNationality: setGlobalNat,
    setCurrentLocation: setGlobalLoc,
    isPathwayTracked,
    startPathway,
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [track, setTrack] = useState<PathwayTrack>('worker');
  const [nationality, setNationality] = useState<Nationality>(globalNat);
  const [currentLocation, setCurrentLocation] = useState<CurrentLocation>(globalLoc);
  const [age, setAge] = useState<number>(26);
  const [education, setEducation] = useState<EducationLevel>('Vocational Diploma');
  const [skillArea, setSkillArea] = useState<string>(SKILL_OPTIONS[0]);
  const [experienceYears, setExperienceYears] = useState<number>(2);
  const [ieltsScore, setIeltsScore] = useState<number>(5.5);
  const [germanLevel, setGermanLevel] = useState<'none' | 'A2' | 'B1'>('none');
  const [japaneseLevel, setJapaneseLevel] = useState<'none' | 'N5' | 'N4'>('none');

  const evaluatePathways = useMemo<MatchResult[]>(() => {
    const candidates = PATHWAYS.filter((p) => p.track === track);

    return candidates
      .map((p) => {
        const have: string[] = [];
        const missing: string[] = [];
        let earned = 0;
        const maxPoints = 100;

        // 1. Citizenship & Location (25 pts)
        const natOk = p.eligibleNationalities.includes(nationality);
        const locOk = p.acceptedCurrentLocations.includes(currentLocation);
        if (natOk && locOk) {
          earned += 25;
          have.push(`Passport (${nationality}) & Location (${currentLocation}) eligible`);
        } else if (natOk) {
          earned += 15;
          have.push(`Passport (${nationality}) accepted`);
          missing.push(
            `Application center requires filing from: ${p.acceptedCurrentLocations.slice(0, 4).join(', ')}`
          );
        } else {
          missing.push(
            `Currently open to: ${p.eligibleNationalities.join(', ')} (not ${nationality})`
          );
        }

        // 2. Age Range (15 pts)
        if (age >= p.minAge && age <= p.maxAge) {
          earned += 15;
          have.push(`Age (${age}) fits target range (${p.minAge}–${p.maxAge})`);
        } else {
          missing.push(`Age ${age} is outside typical ${p.minAge}–${p.maxAge} window`);
        }

        // 3. Education Level (20 pts)
        if (EDU_RANK[education] >= EDU_RANK[p.minEducation]) {
          earned += 20;
          have.push(`Education (${education}) meets minimum (${p.minEducation})`);
        } else {
          missing.push(`Requires at least ${p.minEducation} (you selected ${education})`);
        }

        // 4. Experience & Skill Alignment (15 pts)
        if (experienceYears >= p.minExperienceYears) {
          earned += 10;
          have.push(
            p.minExperienceYears === 0
              ? 'No mandatory prior experience required'
              : `Experience (${experienceYears} yrs) meets ${p.minExperienceYears}+ yr requirement`
          );
        } else {
          missing.push(
            `Needs ${p.minExperienceYears}+ years documented experience (you have ${experienceYears} yrs)`
          );
        }

        const skillWords = skillArea.toLowerCase().split(/[\s/]+/).filter((w) => w.length > 3);
        const pathwayText = `${p.sectorOrSubject} ${p.rolesOrDegrees.join(' ')}`.toLowerCase();
        const skillMatch = skillWords.some((w) => pathwayText.includes(w));
        if (skillMatch) {
          earned += 5;
          have.push(`Direct skill/subject alignment (${skillArea})`);
        }

        // 5. Language Requirement (25 pts)
        let suggestedSkillLink: string | undefined = p.relatedTrainingSkills[0];
        if (p.languageRequirement.altLanguageCode === 'de') {
          if (germanLevel === 'B1') {
            earned += 25;
            have.push('German B1 language requirement met');
          } else if (germanLevel === 'A2') {
            earned += 12;
            missing.push('Upgrade German from A2 to certified B1 (Goethe/Telc)');
            suggestedSkillLink = 'German B1';
          } else {
            missing.push('Missing German B1 certificate (approx. 5–6 months training)');
            suggestedSkillLink = 'German B1';
          }
        } else if (p.languageRequirement.altLanguageCode === 'ja') {
          if (japaneseLevel === 'N4') {
            earned += 25;
            have.push('Japanese JLPT N4 / JFT-Basic requirement met');
          } else if (japaneseLevel === 'N5') {
            earned += 12;
            missing.push('Upgrade Japanese from N5 to JFT-Basic A2 / JLPT N4');
            suggestedSkillLink = 'Japanese N4 / JFT-Basic';
          } else {
            missing.push('Missing Japanese JFT-Basic (A2) or JLPT N4 + Prometric Skill Test');
            suggestedSkillLink = 'Japanese N4 / JFT-Basic';
          }
        } else if (p.languageRequirement.altLanguageCode === 'it') {
          earned += 20;
          have.push('No formal high IELTS band required (basic workplace English/Italian sufficient)');
          missing.push('Verify employer Decreto Flussi quota & valid trade certification');
        } else {
          const req = p.languageRequirement.numericIeltsEquivalent;
          if (ieltsScore >= req) {
            earned += 25;
            have.push(`English score (IELTS ${ieltsScore.toFixed(1)}) meets ${req.toFixed(1)}+ rule`);
          } else if (ieltsScore >= req - 1) {
            earned += 12;
            missing.push(
              `Raise IELTS/PTE from ${ieltsScore.toFixed(1)} to ${req.toFixed(1)} (${p.languageRequirement.minScore})`
            );
            suggestedSkillLink = p.relatedTrainingSkills[0];
          } else {
            missing.push(
              `Missing required English score: ${p.languageRequirement.minScore}`
            );
            suggestedSkillLink = p.relatedTrainingSkills[0];
          }
        }

        // Cap score at 45 if nationality is not eligible at all
        const finalScore = natOk
          ? Math.min(maxPoints, earned)
          : Math.min(45, earned);

        return {
          pathway: p,
          score: finalScore,
          have,
          missing,
          suggestedSkillLink,
        };
      })
      .sort((a, b) => b.score - a.score);
  }, [
    track,
    nationality,
    currentLocation,
    age,
    education,
    skillArea,
    experienceYears,
    ieltsScore,
    germanLevel,
    japaneseLevel,
  ]);

  const handleFinish = () => {
    setGlobalNat(nationality);
    setGlobalLoc(currentLocation);
    setStep(4);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Interactive Eligibility Checker & Skill Gap Analyzer
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Answer 3 quick steps to see your deterministic match score, what you already meet, and exact gaps to close before applying.
        </p>
      </div>

      {/* Stepper Indicator */}
      <nav aria-label="Wizard steps" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
        <ol className="grid grid-cols-4 gap-2 text-xs">
          {[
            { num: 1, label: 'Profile & Origin' },
            { num: 2, label: 'Skills & Education' },
            { num: 3, label: 'Language Scores' },
            { num: 4, label: 'Match Report' },
          ].map((s) => {
            const active = step === s.num;
            const done = step > s.num;
            return (
              <li key={s.num}>
                <button
                  type="button"
                  onClick={() => setStep(s.num as 1 | 2 | 3 | 4)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                    active
                      ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-semibold'
                      : done
                      ? 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      : 'text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[11px] shrink-0 ${
                      active
                        ? 'bg-teal-700 text-white'
                        : done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {s.num}
                  </span>
                  <span className="hidden sm:inline truncate">{s.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Step 1: Category, Nationality, Location, Age */}
      {step === 1 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Step 1: Your Goal, Passport & Current Location
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Pathways change significantly depending on citizenship and where you currently reside.
            </p>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Select Category
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'worker' as const,
                  title: 'Skilled Worker / Trade Pathway',
                  desc: 'Electricians, Welders, Nurses, Caregivers, Drivers, Chefs & Technicians',
                },
                {
                  id: 'student' as const,
                  title: 'International Student Pathway',
                  desc: 'Bachelor, Master’s, Vocational Degrees & Post-Study Work Rights',
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTrack(opt.id)}
                  className={`p-4 rounded-xl border text-left transition-colors ${
                    track === opt.id
                      ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/40'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {opt.title}
                  </div>
                  <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Nationality / Citizenship
              </label>
              <select
                value={nationality}
                onChange={(e) => setNationality(e.target.value as Nationality)}
                className="w-full h-11 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
              >
                {NATIONALITIES.map((nat) => (
                  <option key={nat} value={nat}>
                    {nat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Current Country of Residence
              </label>
              <select
                value={currentLocation}
                onChange={(e) => setCurrentLocation(e.target.value as CurrentLocation)}
                className="w-full h-11 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
              >
                {CURRENT_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Your Age (Years)
              </label>
              <input
                type="number"
                min={16}
                max={65}
                value={age}
                onChange={(e) => setAge(Math.max(16, Math.min(65, Number(e.target.value) || 18)))}
                className="w-full h-11 px-3 text-sm font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white tabular-nums"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="h-11 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Continue to Skills</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Step 2: Education, Trade/Subject, Years of Experience */}
      {step === 2 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Step 2: Education, Primary Trade / Subject & Experience
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Include verifiable paid experience (e.g., home country or Gulf UAE/Qatar experience).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Highest Completed Education
              </label>
              <select
                value={education}
                onChange={(e) => setEducation(e.target.value as EducationLevel)}
                className="w-full h-11 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
              >
                {(Object.keys(EDU_RANK) as EducationLevel[]).map((ed) => (
                  <option key={ed} value={ed}>
                    {ed}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Primary Skill / Trade / Study Field
              </label>
              <select
                value={skillArea}
                onChange={(e) => setSkillArea(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
              >
                {SKILL_OPTIONS.map((sk) => (
                  <option key={sk} value={sk}>
                    {sk}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="exp-slider" className="font-medium text-slate-600 dark:text-slate-400">
                Documented Full-Time Experience
              </label>
              <span className="font-mono font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                {experienceYears} {experienceYears === 1 ? 'year' : 'years'}
              </span>
            </div>
            <input
              id="exp-slider"
              type="range"
              min={0}
              max={10}
              step={1}
              value={experienceYears}
              onChange={(e) => setExperienceYears(Number(e.target.value))}
              className="w-full accent-teal-700 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
              <span>0 yrs (Fresh)</span>
              <span>2 yrs</span>
              <span>5 yrs</span>
              <span>10+ yrs</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="h-11 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Continue to Languages</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Step 3: Language Certifications */}
      {step === 3 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Step 3: Current Language Test Scores
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Select what you hold today—if you don’t have a score yet, we will clearly highlight the exact training gap.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <label htmlFor="ielts-slider" className="font-medium text-slate-600 dark:text-slate-400">
                  English Score (IELTS / Equivalent PTE Band)
                </label>
                <span className="font-mono font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                  {ieltsScore === 0 ? 'None yet' : `IELTS ${ieltsScore.toFixed(1)}`}
                </span>
              </div>
              <input
                id="ielts-slider"
                type="range"
                min={0}
                max={8.5}
                step={0.5}
                value={ieltsScore}
                onChange={(e) => setIeltsScore(Number(e.target.value))}
                className="w-full accent-teal-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                <span>0 (None)</span>
                <span>5.0 (Trades)</span>
                <span>6.5 (Study)</span>
                <span>7.0+ (UK Nurse)</span>
                <span>8.5</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  German Certificate (Goethe / Telc)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['none', 'A2', 'B1'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setGermanLevel(lvl)}
                      className={`h-10 rounded-lg border text-xs font-semibold transition-colors ${
                        germanLevel === lvl
                          ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {lvl === 'none' ? 'None' : lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  Japanese Certificate (JFT-Basic / JLPT)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['none', 'N5', 'N4'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setJapaneseLevel(lvl)}
                      className={`h-10 rounded-lg border text-xs font-semibold transition-colors ${
                        japaneseLevel === lvl
                          ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {lvl === 'none' ? 'None' : lvl === 'N4' ? 'N4 / A2' : 'N5'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={handleFinish}
              className="h-11 px-6 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Calculate My Matches</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Step 4: Instant Results with Match % + Green "What You Have" vs Amber/Red "What You Are Missing" */}
      {step === 4 && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">Your Summary:</span>{' '}
              {track === 'worker' ? 'Skilled Worker' : 'Student'} · {nationality} (in{' '}
              {currentLocation}) · Age {age} · {education} · {experienceYears} yrs exp · IELTS{' '}
              {ieltsScore === 0 ? 'None' : ieltsScore.toFixed(1)}
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Edit Answers
            </button>
          </div>

          <div className="space-y-5">
            {evaluatePathways.map((res) => {
              const tracked = isPathwayTracked(res.pathway.slug);
              const scoreColor =
                res.score >= 75
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : res.score >= 50
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-rose-700 dark:text-rose-400';

              const barColor =
                res.score >= 75
                  ? 'bg-emerald-600'
                  : res.score >= 50
                  ? 'bg-amber-500'
                  : 'bg-rose-600';

              return (
                <article
                  key={res.pathway.slug}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-teal-700 dark:text-teal-400">
                          {res.pathway.targetCountry}
                        </span>{' '}
                        · {res.pathway.visaSubclass} · Est.{' '}
                        <span className="font-mono tabular-nums">
                          {formatCurrency(res.pathway.estimatedTotalUSD, currency)}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {res.pathway.title}
                      </h3>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <div className={`text-2xl font-mono font-bold tabular-nums ${scoreColor}`}>
                        {res.score}% Match
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {res.score >= 75
                          ? 'Strong fit — ready to prepare'
                          : res.score >= 50
                          ? 'Close — close skill gap first'
                          : 'Major requirement missing'}
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                      style={{ width: `${res.score}%` }}
                    />
                  </div>

                  {/* Two-Column Breakdown: What You Have vs What You Are Missing */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/60 space-y-2">
                      <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>What You Already Have ({res.have.length})</span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-emerald-950 dark:text-emerald-100">
                        {res.have.length > 0 ? (
                          res.have.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-emerald-600 dark:text-emerald-400 mt-0.5">✓</span>
                              <span>{item}</span>
                            </li>
                          ))
                        ) : (
                          <li className="text-xs text-emerald-800 dark:text-emerald-300">
                            Review the missing criteria to see how to qualify.
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="p-4 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 space-y-2">
                      <div className="text-xs font-semibold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>What You Are Missing / Skill Gap ({res.missing.length})</span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-amber-950 dark:text-amber-100">
                        {res.missing.length > 0 ? (
                          res.missing.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-amber-600 dark:text-amber-400 mt-0.5">•</span>
                              <span>{item}</span>
                            </li>
                          ))
                        ) : (
                          <li className="text-sm text-emerald-800 dark:text-emerald-300 font-medium">
                            All core criteria satisfied—you can start gathering documents now.
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={`/pathway/${res.pathway.slug}`}
                        className="h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>View Full Guide</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      {tracked ? (
                        <Link
                          href="/tracker"
                          className="h-10 px-4 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-sm font-medium inline-flex items-center gap-1.5"
                        >
                          <BookmarkCheck className="w-4 h-4" />
                          <span>In My Tracker</span>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startPathway(res.pathway.slug)}
                          className="h-10 px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium inline-flex items-center gap-1.5"
                        >
                          <BookmarkPlus className="w-4 h-4" />
                          <span>Save to Tracker</span>
                        </button>
                      )}
                    </div>

                    {res.missing.length > 0 && res.suggestedSkillLink && (
                      <Link
                        href={`/training?skill=${encodeURIComponent(res.suggestedSkillLink)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                      >
                        <GraduationCap className="w-4 h-4" />
                        <span>Close Gap: Find {res.suggestedSkillLink} Centers →</span>
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
