'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { GuideSegment, LanguageCode } from '@/data/types';

interface AudioVideoGuideProps {
  title: string;
  durationSec: number;
  segments: GuideSegment[];
}

export default function AudioVideoGuide({
  title,
  durationSec,
  segments,
}: AudioVideoGuideProps) {
  const { language, setLanguage, t } = useApp();
  const [mode, setMode] = useState<'video' | 'audio'>('video');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25>(1);
  const [voiceNarration, setVoiceNarration] = useState(true);
  const lastSpokenIdxRef = useRef<number>(-1);

  const activeSegmentIndex = Math.max(
    0,
    segments.findIndex((s) => currentTime >= s.timeStartSec && currentTime < s.timeEndSec)
  );
  const activeSegment = segments[activeSegmentIndex] ?? segments[0];

  // Progress timer when playing
  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = 200;
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + (intervalMs / 1000) * playbackRate;
        if (next >= durationSec) {
          setIsPlaying(false);
          return durationSec;
        }
        return next;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, playbackRate, durationSec]);

  // Optional browser Web Speech API narration for authentic audio listening
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (!isPlaying || !voiceNarration) {
      window.speechSynthesis.cancel();
      if (!isPlaying) lastSpokenIdxRef.current = -1;
      return;
    }

    if (lastSpokenIdxRef.current !== activeSegmentIndex && activeSegment) {
      lastSpokenIdxRef.current = activeSegmentIndex;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        `${activeSegment.heading[language]}. ${activeSegment.caption[language]}`
      );
      utterance.lang = language === 'bn' ? 'bn-BD' : language === 'hi' ? 'hi-IN' : 'en-US';
      utterance.rate = playbackRate;
      window.speechSynthesis.speak(utterance);
    }
  }, [isPlaying, voiceNarration, activeSegmentIndex, language, playbackRate, activeSegment]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  };

  const handleTogglePlay = () => {
    if (currentTime >= durationSec) {
      setCurrentTime(0);
      lastSpokenIdxRef.current = -1;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    setCurrentTime(0);
    lastSpokenIdxRef.current = -1;
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    lastSpokenIdxRef.current = -1;
  };

  const jumpToSegment = (seg: GuideSegment) => {
    setCurrentTime(seg.timeStartSec);
    lastSpokenIdxRef.current = -1;
    setIsPlaying(true);
  };

  const langOptions: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'bn', label: 'বাংলা' },
    { code: 'hi', label: 'हिन्दी' },
  ];

  const progressPct = Math.min(100, (currentTime / durationSec) * 100);

  return (
    <section
      aria-label="Audio and Video Quick Guide"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
    >
      {/* Top Toolbar */}
      <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            {t.audioVideoGuide}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Listen or watch a plain-language summary instead of reading long forms
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Audio / Video Mode Switch */}
          <div className="flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setMode('video')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                mode === 'video'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              Visual Video
            </button>
            <button
              type="button"
              onClick={() => setMode('audio')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                mode === 'audio'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              Audio Only
            </button>
          </div>

          {/* Guide Language Switcher */}
          <div className="flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {langOptions.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => {
                  setLanguage(opt.code);
                  lastSpokenIdxRef.current = -1;
                }}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  language === opt.code
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Storyboard Stage (when Video mode active) */}
      {mode === 'video' && activeSegment && (
        <div className="bg-slate-900 dark:bg-slate-950 text-white px-6 py-8 sm:py-10 relative">
          <div className="max-w-2xl">
            <div className="text-xs font-mono text-teal-400 tabular-nums mb-2">
              Chapter {activeSegmentIndex + 1} of {segments.length} · {activeSegment.visualStat}
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {activeSegment.heading[language]}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {activeSegment.caption[language]}
            </p>
          </div>

          {/* Chapter Jump Buttons */}
          <div className="mt-6 flex flex-wrap gap-2">
            {segments.map((seg, idx) => (
              <button
                key={seg.timeStartSec}
                type="button"
                onClick={() => jumpToSegment(seg)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors text-left ${
                  idx === activeSegmentIndex
                    ? 'bg-teal-600 border-teal-500 text-white'
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white hover:border-slate-600'
                }`}
              >
                {formatTime(seg.timeStartSec)} · {seg.heading[language]}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Audio-Only Compact Transcript Box */}
      {mode === 'audio' && activeSegment && (
        <div className="px-6 py-5 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-1">
            Now Playing · {activeSegment.heading[language]} ({activeSegment.visualStat})
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {activeSegment.caption[language]}
          </p>
        </div>
      )}

      {/* Player Controls Bar */}
      <div className="px-5 py-4 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause guide' : 'Play guide'}
            className="h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause' : currentTime > 0 && currentTime < durationSec ? 'Resume' : 'Play Guide'}</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            aria-label="Restart guide"
            title="Restart from beginning"
            className="h-10 w-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Scrubber */}
        <div className="flex-1 flex items-center gap-3 min-w-0">
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 w-10 text-right shrink-0">
            {formatTime(currentTime)}
          </span>
          <div className="relative flex-1 flex items-center">
            <input
              type="range"
              min={0}
              max={durationSec}
              step={1}
              value={Math.floor(currentTime)}
              onChange={handleSeek}
              aria-label={`Seek ${title}`}
              className="w-full h-2 accent-teal-700 cursor-pointer"
            />
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 w-10 shrink-0">
            {formatTime(durationSec)}
          </span>
        </div>

        {/* Speed & Voice Output Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlaybackRate((prev) => (prev === 1 ? 1.25 : 1))}
            className="h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {playbackRate}x
          </button>
          <button
            type="button"
            onClick={() => setVoiceNarration((prev) => !prev)}
            aria-label={voiceNarration ? 'Mute speech narration' : 'Unmute speech narration'}
            title={voiceNarration ? 'Browser voice readout ON' : 'Browser voice readout OFF'}
            className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
          >
            {voiceNarration ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Subtle Progress Hairline */}
      <div className="h-0.5 w-full bg-slate-100 dark:bg-slate-800">
        <div
          className="h-full bg-teal-600 transition-all duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </section>
  );
}
