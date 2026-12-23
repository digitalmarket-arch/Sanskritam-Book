import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  VARNAMALA_PHONEMES,
  VARNAMALA_COUNTS,
  ARTICULATION_PLACES,
  ArticulationPlace,
  PhonemeEntry,
} from '../data/curriculumData';
import { soundEngine } from '../utils/soundEngine';

type ZoneId = 'all' | ArticulationPlace;

const placeLabel = (id: ArticulationPlace) => {
  const place = ARTICULATION_PLACES.find((p) => p.id === id);
  return place ? `${place.label} / ${place.sanskrit}` : id;
};

/** Nodes of the stylised vocal tract, one per place of articulation. */
const TRACT_NODES: { id: ArticulationPlace; x: number; y: number; label: string }[] = [
  { id: 'kantha', x: 255, y: 205, label: '1. कण्ठ (Throat)' },
  { id: 'talu', x: 215, y: 118, label: '2. तालु (Palate)' },
  { id: 'murdha', x: 170, y: 98, label: '3. मूर्धा (Roof)' },
  { id: 'danta', x: 128, y: 136, label: '4. दन्त (Teeth)' },
  { id: 'oshtha', x: 96, y: 155, label: '5. ओष्ठ (Lips)' },
  { id: 'nasika', x: 112, y: 52, label: '6. नासिका (Nose)' },
];

export const PhoneticsLab: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<ZoneId>('all');
  const [activePhoneme, setActivePhoneme] = useState<PhonemeEntry>(VARNAMALA_PHONEMES[0]);

  const filteredPhonemes =
    selectedZone === 'all'
      ? VARNAMALA_PHONEMES
      : VARNAMALA_PHONEMES.filter((p) => p.places.includes(selectedZone));
  const total = VARNAMALA_PHONEMES.length;

  const handleSelectPhoneme = (p: PhonemeEntry) => {
    setActivePhoneme(p);
    soundEngine.speakSanskrit(p.devanagari);
  };

  const { card, element } = activePhoneme;

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="border-b border-slate-200 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-slate-500">
            CHAPTERS 1 & 2 · VARṆAMĀLĀ — {VARNAMALA_COUNTS.letters} LETTERS + {VARNAMALA_COUNTS.ayogavaha} AYOGAVĀHA (LESSON 2.8)
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Interactive Varṇamālā & Vocal Tract Articulation Lab
          </h2>
        </div>

        {/* Place-of-articulation filter */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {[{ id: 'all' as ZoneId, label: `All ${total}` }, ...ARTICULATION_PLACES.map((p) => ({ id: p.id as ZoneId, label: p.label }))].map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setSelectedZone(z.id)}
              aria-pressed={selectedZone === z.id}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedZone === z.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {z.label}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: the sounds */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-base font-semibold text-slate-900">
                Tap any sound to hear it and see where it is made
              </h3>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                Showing {filteredPhonemes.length} of {total} sounds
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
              {filteredPhonemes.map((p) => {
                const isSelected = activePhoneme.devanagari === p.devanagari;
                return (
                  <button
                    key={p.devanagari}
                    type="button"
                    onClick={() => handleSelectPhoneme(p)}
                    aria-pressed={isSelected}
                    className={`p-3 rounded-lg border text-center transition-colors cursor-pointer flex flex-col items-center justify-center ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50 text-sky-950 font-bold'
                        : 'border-slate-200 bg-slate-50/60 hover:border-slate-400 hover:bg-white text-slate-900'
                    }`}
                  >
                    <span className="text-2xl font-devanagari leading-none">{p.devanagari}</span>
                    <span className="text-xs font-mono text-slate-500 mt-1.5">{p.iast}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 mt-4">
              {VARNAMALA_COUNTS.letters} letters — 13 vowels (with the rare ॠ and ऌ) and 33 consonants — plus the
              ayogavāha अं and अः, which lean on a vowel and are not vowels themselves (Lessons 1.8 and 2.8).
            </p>
          </div>

          {/* 5x5 Stop Consonant Reference Grid */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                The 5×5 Stop Consonant Architecture (पञ्च वर्ग · 25 स्पर्श व्यञ्जन)
              </h3>
              <span className="text-xs font-mono text-slate-500">Throat → Lips</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-mono text-slate-500">
                    <th className="py-2 pr-3">Varga (Position)</th>
                    <th className="py-2 px-2">1. अघोष अल्पप्राण</th>
                    <th className="py-2 px-2">2. अघोष महाप्राण</th>
                    <th className="py-2 px-2">3. घोष अल्पप्राण</th>
                    <th className="py-2 px-2">4. घोष महाप्राण</th>
                    <th className="py-2 pl-2">5. अनुनासिक</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-devanagari">
                  {[
                    { name: 'क-वर्ग (कण्ठ · Throat)', chars: ['क', 'ख', 'ग', 'घ', 'ङ'] },
                    { name: 'च-वर्ग (तालु · Palate)', chars: ['च', 'छ', 'ज', 'झ', 'ञ'] },
                    { name: 'ट-वर्ग (मूर्धा · Roof)', chars: ['ट', 'ठ', 'ड', 'ढ', 'ण'] },
                    { name: 'त-वर्ग (दन्त · Teeth)', chars: ['त', 'थ', 'द', 'ध', 'न'] },
                    { name: 'प-वर्ग (ओष्ठ · Lips)', chars: ['प', 'फ', 'ब', 'भ', 'म'] },
                  ].map((row) => (
                    <tr key={row.name}>
                      <td className="py-2.5 pr-3 font-sans text-xs font-medium text-slate-700">
                        {row.name}
                      </td>
                      {row.chars.map((c) => {
                        const found = VARNAMALA_PHONEMES.find((p) => p.devanagari === c);
                        const isActive = activePhoneme.devanagari === c;
                        return (
                          <td key={c} className="py-2 px-2">
                            <button
                              type="button"
                              onClick={() => found && handleSelectPhoneme(found)}
                              className={`w-10 h-10 rounded-lg border text-lg font-semibold transition-colors cursor-pointer ${
                                isActive
                                  ? 'border-sky-600 bg-sky-50 text-sky-900'
                                  : 'border-slate-200 bg-white hover:border-slate-400 text-slate-900'
                              }`}
                            >
                              {c}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Zone: vocal tract + selected sound */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 text-slate-100 rounded-xl p-6 border border-slate-800">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="min-w-0">
                <div className="text-xs font-mono text-sky-400">
                  VOCAL TRACT MAP (उच्चारण स्थान)
                </div>
                <div className="text-sm font-semibold text-white mt-0.5 font-devanagari">
                  {activePhoneme.places.map(placeLabel).join(' + ')}
                </div>
              </div>
              <button
                type="button"
                onClick={() => soundEngine.speakSanskrit(activePhoneme.devanagari)}
                className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Play {activePhoneme.devanagari}
              </button>
            </div>

            <svg
              viewBox="0 0 360 260"
              className="w-full h-56 bg-slate-950/70 rounded-lg border border-slate-800"
              role="img"
              aria-label={`Vocal tract: ${activePhoneme.devanagari} is made at ${activePhoneme.places.map(placeLabel).join(' and ')}`}
            >
              <line x1="0" y1="65" x2="360" y2="65" stroke="#1E293B" strokeDasharray="3 3" />
              <line x1="0" y1="130" x2="360" y2="130" stroke="#1E293B" strokeDasharray="3 3" />
              <line x1="0" y1="195" x2="360" y2="195" stroke="#1E293B" strokeDasharray="3 3" />
              <path
                d="M 95 90 Q 150 65 225 85 Q 285 110 285 185 L 285 245 M 100 150 Q 140 120 190 120 Q 245 125 255 215 L 255 245"
                fill="none"
                stroke="#475569"
                strokeWidth="2.5"
              />
              <path d="M 118 162 Q 175 135 230 175" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="4 2" />
              <path d="M 92 78 Q 100 45 135 40" fill="none" stroke="#475569" strokeWidth="2" />
              {TRACT_NODES.map((node) => {
                const isActive = activePhoneme.places.includes(node.id);
                return (
                  <g key={node.id} onClick={() => setSelectedZone(node.id)} className="cursor-pointer">
                    {isActive && (
                      <circle cx={node.x} cy={node.y} r="16" fill="rgba(14, 165, 233, 0.22)" stroke="#38BDF8" strokeWidth="1.5" />
                    )}
                    <circle cx={node.x} cy={node.y} r={isActive ? '7' : '5'} fill={isActive ? '#38BDF8' : '#64748B'} />
                    <text
                      x={node.x + (node.x < 150 ? -8 : 12)}
                      y={node.y + 4}
                      textAnchor={node.x < 150 ? 'end' : 'start'}
                      fill={isActive ? '#F8FAFC' : '#94A3B8'}
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected sound */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="text-5xl font-bold text-slate-900 font-devanagari">
                  {activePhoneme.devanagari}
                </span>
                <div className="min-w-0">
                  <div className="text-lg font-semibold text-sky-700 font-mono [overflow-wrap:anywhere]">
                    {activePhoneme.iast} · {activePhoneme.ipaHint}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 font-devanagari">
                    {activePhoneme.voicing} · Lesson {activePhoneme.lesson}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              {card ? (
                <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 space-y-2">
                  <div className="text-xs font-mono text-amber-800">
                    TRADITIONAL MNEMONIC · LESSON {card.lesson} LETTER CARD
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Meaning association</span>
                    <span className="font-semibold text-slate-900 font-devanagari">{card.meaning}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Deity association</span>
                    <span className="font-medium text-slate-800 font-devanagari">{card.deity}</span>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed font-devanagari">{card.deityNote}</p>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    A memory aid used in teaching, not a phonetic property of the sound.
                  </p>
                </div>
              ) : (
                !element && (
                  <p className="text-xs text-slate-500">
                    The course has no letter card for {activePhoneme.devanagari}, so there is no mnemonic or deity
                    association to show; learn it by its place and manner of articulation (Lesson {activePhoneme.lesson}).
                  </p>
                )
              )}
              {element && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 space-y-1.5">
                  <div className="text-xs font-mono text-emerald-800">
                    ELEMENT ASSOCIATION · LESSON {element.lesson}
                  </div>
                  <div className="font-semibold text-slate-900 font-devanagari">{element.element}</div>
                  <p className="text-[11px] text-slate-500">
                    From Lesson {element.lesson}’s match exercise “{element.prompt}”
                    {card ? '' : `; the course has no letter card for ${activePhoneme.devanagari}`}. A memory aid used in
                    teaching, not a phonetic property of the sound.
                  </p>
                </div>
              )}
              {activePhoneme.examples.length > 0 && (
                <div>
                  <span className="text-xs text-slate-500 block mb-1.5">
                    Example words (click to pronounce):
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activePhoneme.examples.map((ex, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => soundEngine.speakSanskrit(ex.split('(')[0])}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-sky-600 text-xs font-devanagari text-slate-800 transition-colors cursor-pointer"
                      >
                        {ex}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
