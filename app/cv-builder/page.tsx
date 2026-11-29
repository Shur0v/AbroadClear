'use client';

import React from 'react';
import { Plus, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CVTemplateId } from '@/data/types';

const TEMPLATES: {
  id: CVTemplateId;
  label: string;
  regionHint: string;
  ruleNote: string;
}[] = [
  {
    id: 'europass',
    label: 'Europass (Europe)',
    regionHint: 'Germany · Italy · EU',
    ruleNote: 'Includes Nationality, clear chronological dates, and CEFR language levels (e.g., German B1).',
  },
  {
    id: 'canadian',
    label: 'Canadian Standard',
    regionHint: 'Canada',
    ruleNote: 'Strictly omits photo, age, nationality, and marital status to follow Canadian anti-discrimination hiring norms.',
  },
  {
    id: 'australian',
    label: 'Australian Standard',
    regionHint: 'Australia',
    ruleNote: 'Leads with Key Competencies, Trade/AHPRA Certifications, and measurable outcomes (no photo or DOB).',
  },
  {
    id: 'trade',
    label: 'Skilled Trade Resume',
    regionHint: 'Global Trades & Gulf → West',
    ruleNote: 'Prioritizes Safety Cards, Trade Licenses (6G, DEWA, BMET, ITI), and hands-on equipment proficiency up top.',
  },
];

export default function CvBuilderPage() {
  const { cvDraft, setCvDraft, resetCvDraft } = useApp();

  const currentTemplate = TEMPLATES.find((t) => t.id === cvDraft.template) ?? TEMPLATES[0];

  const updateField = <K extends keyof typeof cvDraft>(key: K, value: (typeof cvDraft)[K]) => {
    setCvDraft((prev) => ({ ...prev, [key]: value }));
  };

  const addExperience = () => {
    setCvDraft((prev) => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        {
          id: `exp-${Date.now()}`,
          role: '',
          company: '',
          location: '',
          startDate: '',
          endDate: '',
          highlights: '',
        },
      ],
    }));
  };

  const updateExperience = (id: string, field: string, value: string) => {
    setCvDraft((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  const removeExperience = (id: string) => {
    setCvDraft((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  };

  const addEducation = () => {
    setCvDraft((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: `edu-${Date.now()}`,
          degree: '',
          institution: '',
          location: '',
          year: '',
        },
      ],
    }));
  };

  const updateEducation = (id: string, field: string, value: string) => {
    setCvDraft((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  const removeEducation = (id: string) => {
    setCvDraft((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const skillList = cvDraft.skills
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Header Bar (Hidden on Print) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            International Standard Auto CV Builder
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Switch region templates automatically, edit on the left, preview live on the right, and export a clean PDF. Saved automatically in your browser.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={resetCvDraft}
            className="h-10 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Sample</span>
          </button>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>Download / Print PDF</span>
          </button>
        </div>
      </div>

      {/* Template Switcher (Hidden on Print) */}
      <section className="no-print bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {TEMPLATES.map((tpl) => {
            const active = cvDraft.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => updateField('template', tpl.id)}
                className={`p-3 rounded-lg border text-left transition-colors ${
                  active
                    ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/50'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {tpl.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {tpl.regionHint}
                </div>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-teal-700 dark:text-teal-400">Format Standard:</span>{' '}
          {currentTemplate.ruleNote}
        </p>
      </section>

      {/* Split-Screen: Editor Form Left + Live A4 Document Preview Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Form Column */}
        <section className="no-print xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-6">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              01. Personal & Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={cvDraft.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Target Job Title / Headline
                </label>
                <input
                  type="text"
                  value={cvDraft.headline}
                  onChange={(e) => updateField('headline', e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={cvDraft.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Phone (with Country Code)
                </label>
                <input
                  type="text"
                  value={cvDraft.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Current City & Country
                </label>
                <input
                  type="text"
                  value={cvDraft.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Nationality (Shown on Europass/Trade)
                </label>
                <input
                  type="text"
                  value={cvDraft.nationality}
                  onChange={(e) => updateField('nationality', e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              02. Profile Summary, Skills & Languages
            </h2>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Professional Summary (2–3 concise sentences)
              </label>
              <textarea
                rows={3}
                value={cvDraft.summary}
                onChange={(e) => updateField('summary', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Key Technical Skills (Comma-separated)
              </label>
              <textarea
                rows={2}
                value={cvDraft.skills}
                onChange={(e) => updateField('skills', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Trade Licenses & Certifications
              </label>
              <input
                type="text"
                value={cvDraft.certifications}
                onChange={(e) => updateField('certifications', e.target.value)}
                className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Languages & Proficiency Levels
              </label>
              <input
                type="text"
                value={cvDraft.languages}
                onChange={(e) => updateField('languages', e.target.value)}
                className="w-full h-10 px-3 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Work History */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                03. Work Experience
              </h2>
              <button
                type="button"
                onClick={addExperience}
                className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Role
              </button>
            </div>

            <div className="space-y-4">
              {cvDraft.experiences.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Experience #{idx + 1}
                    </span>
                    {cvDraft.experiences.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeExperience(exp.id)}
                        aria-label="Remove experience"
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={exp.role}
                      onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                      className="h-9 px-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="Company Name"
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      className="h-9 px-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="City, Country"
                      value={exp.location}
                      onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                      className="h-9 px-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                    />
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="text"
                        placeholder="Start"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                        className="h-9 px-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                      />
                      <input
                        type="text"
                        placeholder="End"
                        value={exp.endDate}
                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                        className="h-9 px-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Key duties & achievements (one bullet per line)"
                    value={exp.highlights}
                    onChange={(e) => updateExperience(exp.id, 'highlights', e.target.value)}
                    className="w-full px-2.5 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                04. Education & Vocational Training
              </h2>
              <button
                type="button"
                onClick={addEducation}
                className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Education
              </button>
            </div>
            <div className="space-y-3">
              {cvDraft.education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      placeholder="Degree or Vocational Diploma"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      className="flex-1 h-9 px-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                    />
                    {cvDraft.education.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeEducation(edu.id)}
                        aria-label="Remove education"
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="Institution"
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      className="col-span-2 h-9 px-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="Year"
                      value={edu.year}
                      onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                      className="h-9 px-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Document Preview Column (Always High-Contrast White Paper Sheet for Accurate PDF Output) */}
        <section className="xl:col-span-7 xl:sticky xl:top-20">
          <div className="print-only-cv bg-white text-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm p-7 sm:p-10 min-h-[820px] space-y-6">
            {/* Template-Specific Header Styling */}
            {cvDraft.template === 'europass' && (
              <div className="pb-5 border-b-2 border-blue-900 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] font-semibold text-blue-900 tracking-wide mb-1">
                    Curriculum Vitae · Europass Format
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {cvDraft.fullName || 'Your Full Name'}
                  </h2>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">{cvDraft.headline}</p>
                </div>
                <div className="text-xs text-slate-600 sm:text-right space-y-0.5">
                  <div>{cvDraft.location}</div>
                  <div>{cvDraft.phone}</div>
                  <div>{cvDraft.email}</div>
                  {cvDraft.nationality && <div>Nationality: {cvDraft.nationality}</div>}
                </div>
              </div>
            )}

            {cvDraft.template === 'canadian' && (
              <div className="pb-4 border-b border-slate-300 text-center space-y-1.5">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  {cvDraft.fullName || 'Your Full Name'}
                </h2>
                <p className="text-sm font-medium text-slate-700">{cvDraft.headline}</p>
                <div className="text-xs text-slate-600 flex flex-wrap justify-center gap-x-3 gap-y-0.5">
                  <span>{cvDraft.location}</span>
                  <span>·</span>
                  <span>{cvDraft.phone}</span>
                  <span>·</span>
                  <span>{cvDraft.email}</span>
                </div>
              </div>
            )}

            {cvDraft.template === 'australian' && (
              <div className="pb-4 border-b-2 border-teal-800 space-y-1.5">
                <h2 className="text-2xl font-bold text-slate-900">
                  {cvDraft.fullName || 'Your Full Name'}
                </h2>
                <p className="text-sm font-semibold text-teal-800">{cvDraft.headline}</p>
                <div className="text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5">
                  <span>{cvDraft.location}</span>
                  <span>|</span>
                  <span>{cvDraft.phone}</span>
                  <span>|</span>
                  <span>{cvDraft.email}</span>
                </div>
              </div>
            )}

            {cvDraft.template === 'trade' && (
              <div className="pb-4 border-b-2 border-slate-900 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {cvDraft.fullName || 'Your Full Name'}
                  </h2>
                  <p className="text-sm font-semibold text-slate-700">{cvDraft.headline}</p>
                </div>
                <div className="text-xs text-slate-600 sm:text-right space-y-0.5">
                  <div>{cvDraft.phone} · {cvDraft.email}</div>
                  <div>{cvDraft.location} {cvDraft.nationality ? `· ${cvDraft.nationality}` : ''}</div>
                </div>
              </div>
            )}

            {/* Skilled Trade & Australian Templates place Certifications / Core Skills upfront */}
            {(cvDraft.template === 'trade' || cvDraft.template === 'australian') &&
              cvDraft.certifications && (
                <div className="space-y-1">
                  <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1">
                    Trade Licenses & Verified Certifications
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{cvDraft.certifications}</p>
                </div>
              )}

            {/* Profile Summary */}
            {cvDraft.summary && (
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1">
                  Professional Summary
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">{cvDraft.summary}</p>
              </div>
            )}

            {/* Key Technical Skills */}
            {skillList.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1">
                  {cvDraft.template === 'trade'
                    ? 'Core Trade & Equipment Competencies'
                    : 'Key Competencies & Technical Skills'}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {skillList.join('  ·  ')}
                </p>
              </div>
            )}

            {/* Work Experience */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1">
                Work Experience
              </h3>
              <div className="space-y-4">
                {cvDraft.experiences.map((exp) => {
                  const bullets = exp.highlights
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean);
                  return (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900">
                          {exp.role || 'Role Title'}{' '}
                          {exp.company && (
                            <span className="font-medium text-slate-700">— {exp.company}</span>
                          )}
                        </div>
                        <div className="text-xs font-mono text-slate-500 tabular-nums">
                          {exp.startDate} {exp.endDate ? `– ${exp.endDate}` : ''}
                        </div>
                      </div>
                      {exp.location && <div className="text-xs text-slate-500">{exp.location}</div>}
                      {bullets.length > 0 && (
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 leading-relaxed pt-0.5">
                          {bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1">
                Education & Vocational Qualifications
              </h3>
              <div className="space-y-2">
                {cvDraft.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900">{edu.degree}</span>
                      {edu.institution && (
                        <span className="text-slate-700"> — {edu.institution}</span>
                      )}
                    </div>
                    <span className="font-mono text-slate-500 tabular-nums">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications (for Europass & Canadian templates) */}
            {(cvDraft.template === 'europass' || cvDraft.template === 'canadian') &&
              cvDraft.certifications && (
                <div className="space-y-1">
                  <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1">
                    Certifications & Licenses
                  </h3>
                  <p className="text-xs text-slate-700">{cvDraft.certifications}</p>
                </div>
              )}

            {/* Languages */}
            {cvDraft.languages && (
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-1">
                  Language Skills
                </h3>
                <p className="text-xs text-slate-700">{cvDraft.languages}</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
