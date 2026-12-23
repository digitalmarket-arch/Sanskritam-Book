import React, { useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { NAMED_METERS, SAMPLE_VERSES, describeWeight, markFor, scanVerse } from '../data/curriculumData';
import { unitsOf } from '../data/lessonRefs';
import { soundEngine } from '../utils/soundEngine';

/** Meter scanner: the app's chandas.ts scanner (scanVerse) with its sample verses. */
export const ChandasScanner: React.FC = () => {
  const [text, setText] = useState<string>(SAMPLE_VERSES[0].text);
  const [sampleId, setSampleId] = useState<string | null>(SAMPLE_VERSES[0].id);
  const [selected, setSelected] = useState<{ pada: number; index: number } | null>(null);
  const scan = useMemo(() => scanVerse(text), [text]);

  const syllables = scan.padas.flatMap((p) => p.syllables);
  const guruCount = syllables.filter((s) => s.weight === 'G').length;
  const laghuCount = syllables.length - guruCount;
  const bars = syllables.slice(0, 48);
  const barStep = 14;

  const loadSample = (id: string) => {
    const sample = SAMPLE_VERSES.find((v) => v.id === id);
    if (!sample) return;
    setText(sample.text);
    setSampleId(id);
    setSelected(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-slate-500">
            CHAPTER 12 · {unitsOf('12.1', '12.2')} · LESSONS 12.1–12.2 · CHANDAS (छन्दस्)
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Chandas Scanner — Light (लघु) & Heavy (गुरु) Syllables
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Sanskrit meter counts syllable weight. Each syllable is light (˘ लघु) or heavy (— गुरु). Put one pāda
            or half-verse on each line, then tap a syllable to see why.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_VERSES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => {
                loadSample(sample.id);
                soundEngine.speakSanskrit(sample.text);
              }}
              aria-pressed={sample.id === sampleId}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sample.id === sampleId
                  ? 'border-sky-600 bg-sky-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              {sample.title}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: Live Scansion Stage */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-6">
          <div>
            <label htmlFor="chandas-verse" className="block text-xs font-mono text-slate-500 mb-1.5">
              VERSE IN DEVANAGARI (ONE PĀDA OR HALF-VERSE PER LINE):
            </label>
            <textarea
              id="chandas-verse"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setSampleId(null);
                setSelected(null);
              }}
              rows={4}
              maxLength={800}
              placeholder="धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः"
              className="w-full p-3.5 rounded-lg border border-slate-300 bg-slate-50 font-devanagari text-lg leading-relaxed text-slate-900 focus:outline-none focus:border-sky-600"
            />
          </div>

          {/* Verdict */}
          <div
            className="p-4 rounded-lg border border-amber-200 bg-amber-50/70 flex flex-wrap items-center justify-between gap-4"
            aria-live="polite"
          >
            <div className="min-w-0">
              <div className="text-lg font-bold text-amber-900">
                {scan.meter ?? (scan.padas.length ? 'No single meter' : 'Nothing to scan yet')}
              </div>
              <div className="text-sm text-slate-700">{scan.summary}</div>
              {scan.syllableCount > 0 && (
                <div className="text-xs font-mono text-slate-500 mt-1 tabular-nums">
                  {scan.syllableCount} syllables · {scan.padas.length} {scan.padas.length === 1 ? 'pāda' : 'pādas'} ·
                  GURU (—) {guruCount} · LAGHU (˘) {laghuCount}
                </div>
              )}
            </div>
            {text.trim().length > 0 && (
              <button
                type="button"
                onClick={() => soundEngine.speakSanskrit(text, 0.78)}
                className="px-4 py-2 bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold rounded-lg flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Chant Verse
              </button>
            )}
          </div>

          {/* Pādas */}
          <div className="space-y-4">
            {scan.padas.map((pada, p) => {
              const picked = selected?.pada === p ? pada.syllables[selected.index] : undefined;
              return (
                <div key={p} className="p-3.5 rounded-lg border border-slate-200 space-y-2">
                  <div className="text-xs font-mono text-slate-500">PĀDA {p + 1}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {pada.syllables.map((syllable, i) => {
                      const heavy = syllable.weight === 'G';
                      const isPicked = selected?.pada === p && selected.index === i;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            setSelected(isPicked ? null : { pada: p, index: i });
                            soundEngine.speakSanskrit(syllable.text);
                          }}
                          aria-pressed={isPicked}
                          aria-label={describeWeight(syllable)}
                          title={describeWeight(syllable)}
                          className={`min-w-10 px-1.5 py-1 rounded-md border text-center transition-colors cursor-pointer ${
                            heavy ? 'border-amber-300 bg-amber-50 text-amber-950' : 'border-sky-200 bg-sky-50/70 text-slate-800'
                          } ${isPicked ? 'ring-2 ring-slate-900' : ''}`}
                        >
                          <div className="text-lg font-devanagari leading-snug">{syllable.text}</div>
                          <div className={`text-base font-bold leading-none ${heavy ? 'text-amber-700' : 'text-sky-700'}`}>
                            {markFor(syllable.weight)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="text-xs text-slate-600">{pada.note}</div>
                  {picked && (
                    <div className="text-xs text-slate-900 bg-slate-100 rounded px-2.5 py-1.5 font-devanagari">
                      {describeWeight(picked)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Zone: rhythm visual, rules and meters */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 text-slate-100 rounded-xl p-6 border border-slate-800 space-y-4">
            <div className="text-xs font-mono text-sky-400">
              RHYTHM (लघु = 1 मात्रा · गुरु = 2 मात्रे){syllables.length > bars.length ? ` · FIRST ${bars.length} SYLLABLES` : ''}
            </div>
            <svg
              viewBox={`0 0 ${Math.max(bars.length, 8) * barStep + 12} 120`}
              className="w-full h-28 bg-slate-950 rounded-lg border border-slate-800 p-2"
              role="img"
              aria-label="Syllable weights as bars: tall for heavy, short for light"
            >
              {bars.map((syl, i) => {
                const isG = syl.weight === 'G';
                const barH = isG ? 68 : 34;
                return (
                  <rect
                    key={i}
                    x={8 + i * barStep}
                    y={100 - barH}
                    width={barStep - 4}
                    height={barH}
                    rx="2"
                    fill={isG ? '#D97706' : '#0284C7'}
                  />
                );
              })}
            </svg>
          </div>

          <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-5 space-y-2 text-sm text-slate-700">
            <h3 className="text-base font-semibold text-sky-900">The rules (Lesson 12.1)</h3>
            <p className="font-devanagari">
              — गुरु (heavy): a long vowel (आ ई ऊ ॠ ए ऐ ओ औ), or anusvāra / visarga (ं ः), or a short vowel followed
              by two or more consonants, even across a word break.
            </p>
            <p className="font-devanagari">˘ लघु (light): a short vowel (अ इ उ ऋ ऌ) followed by at most one consonant.</p>
            <p className="font-devanagari">The last syllable of a pāda may be either; a chandrabindu (ँ) adds no weight.</p>
          </div>

          {/* Meters this scanner recognises */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">Meters the scanner recognises</h3>
            <p className="text-xs text-slate-500">
              Anuṣṭubh (śloka) by its cadence — pādas of 8 syllables whose syllables 5–7 run ˘ — — in odd pādas and
              ˘ — ˘ in even ones — and Gāyatrī as three pādas of about 8. The others by their exact pattern per pāda
              (the last syllable is free):
            </p>
            <div className="divide-y divide-slate-200 text-xs">
              {NAMED_METERS.map((m) => (
                <div key={m.name} className="py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="font-semibold text-slate-900">
                    {m.name} <span className="font-mono font-normal text-slate-500">· {m.pattern.length}</span>
                  </span>
                  <span className="font-mono text-sky-800 tracking-tight [overflow-wrap:anywhere]">
                    {m.pattern.split('').map((w) => markFor(w === 'G' ? 'G' : 'L')).join(' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
