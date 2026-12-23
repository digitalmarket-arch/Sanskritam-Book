import React, { useState } from 'react';
import { Volume2, Play, ArrowRight } from 'lucide-react';
import {
  MAHESHVARA_SUTRAS,
  FAMOUS_PRATYAHARAS,
  expandPratyahara,
  DASHAGANI_VERB_CLASSES,
  DhatuGanaClass,
} from '../data/curriculumData';
import { unitsOf } from '../data/lessonRefs';
import { soundEngine } from '../utils/soundEngine';

interface SandhiRuleCase {
  id: string;
  category: string;
  sutra: string;
  leftWord: string;
  rightWord: string;
  mergedResult: string;
  stepExplanation: string;
}

const SANDHI_WORKBENCH_CASES: SandhiRuleCase[] = [
  {
    id: 'yan-1',
    category: 'Yaṇ Sandhi (यण् सन्धि)',
    sutra: 'इको यणचि (6.1.77)',
    leftWord: 'इति',
    rightWord: 'अपि',
    mergedResult: 'इत्यपि',
    stepExplanation: 'इति ends in इ (member of इक्). Followed by अ (member of अच्), इ is replaced (आदेश) by the palatal semi-vowel य् → इत्यपि.',
  },
  {
    id: 'yan-2',
    category: 'Yaṇ Sandhi (यण् सन्धि)',
    sutra: 'इको यणचि (6.1.77)',
    leftWord: 'सु',
    rightWord: 'आगतम्',
    mergedResult: 'स्वागतम्',
    stepExplanation: 'सु ends in उ (member of इक्). Before आ (अच्), उ is replaced by the labial semi-vowel व् → स्वागतम् ("Welcome").',
  },
  {
    id: 'guna-1',
    category: 'Guṇa Sandhi (गुण सन्धि)',
    sutra: 'आद्गुणः (6.1.87) + अदेङ् गुणः (1.1.2)',
    leftWord: 'सूर्य',
    rightWord: 'उदयः',
    mergedResult: 'सूर्योदयः',
    stepExplanation: 'अ + उ are both replaced by one guṇa vowel, ओ, made at the throat and lips like the two of them → सूर्योदयः ("Sunrise").',
  },
  {
    id: 'dirgha-1',
    category: 'Dīrgha Sandhi (दीर्घ सन्धि)',
    sutra: 'अकः सवर्णे दीर्घः (6.1.101)',
    leftWord: 'देव',
    rightWord: 'आलयः',
    mergedResult: 'देवालयः',
    stepExplanation: 'अ + आ are vowels of the same kind (सवर्ण), so one long (दीर्घ) आ replaces both → देवालयः ("Temple").',
  },
  {
    id: 'visarga-1',
    category: 'Visarga Sandhi (विसर्ग सन्धि)',
    sutra: 'ससजुषो रुः (8.2.66) + अतो रोरप्लुतादप्लुते (6.1.113) + आद्गुणः (6.1.87) + एङः पदान्तादति (6.1.109)',
    leftWord: 'रामः',
    rightWord: 'अहम्',
    mergedResult: 'रामोऽहम्',
    stepExplanation: 'The final स् of रामः is रु (8.2.66). Between a short अ and a short अ, रु becomes उ (6.1.113), and अ + उ → ओ by guṇa (6.1.87): रामो. Then ओ + अ are replaced by one sound, ओ (एङः पदान्तादति 6.1.109) — a single substitute for both, not a deletion; the avagraha ऽ marks the merged अ → रामोऽहम्.',
  },
  {
    id: 'natva-1',
    category: 'Ṇatva Cerebralization (णत्वम्)',
    sutra: 'टाङसिङसामिनात्स्याः (7.1.12) + आद्गुणः (6.1.87) + रषाभ्यां नो णः समानपदे (8.4.1) + अट्कुप्वाङ्नुम्व्यवायेऽपि (8.4.2)',
    leftWord: 'राम',
    rightWord: 'टा (3rd case singular)',
    mergedResult: 'रामेण',
    stepExplanation: 'After an अ-stem the instrumental ending टा becomes इन (7.1.12), and अ + इ → ए (6.1.87): रामेन. The र of राम then turns न into ण (8.4.1): they are in one word, and only vowels (अट्) and the labial म (a प-वर्ग sound) stand between them, which 8.4.2 allows → रामेण.',
  },
];

/** A Maheśvara sūtra row: [sūtra number, letter] that a pratyāhāra starts from. */
interface StartPoint {
  n: number;
  letter: string;
}

export const PaniniEngine: React.FC = () => {
  // Pratyāhāra explorer — same logic as the app's Śāstra Lab (src/data/app/pratyahara.ts).
  const [start, setStart] = useState<StartPoint>({ n: 1, letter: 'अ' });
  const [end, setEnd] = useState<number>(4);
  const [secondHa, setSecondHa] = useState<boolean>(false);
  const [selectedSandhi, setSelectedSandhi] = useState<SandhiRuleCase>(SANDHI_WORKBENCH_CASES[0]);
  const [selectedGana, setSelectedGana] = useState<DhatuGanaClass>(DASHAGANI_VERB_CLASSES[0]);

  const result = expandPratyahara(start.letter, end, start.n);
  const famous = FAMOUS_PRATYAHARAS.find((f) => {
    const expanded = expandPratyahara(f.first, f.to);
    return expanded !== null && expanded.from[0] === start.n && f.first === start.letter && f.to === end;
  });

  const pickStart = (n: number, letter: string) => {
    // No pratyāhāra starts at the second ह (sūtra 14); groups start at sūtra 5's ह.
    const isSecondHa = letter === 'ह' && n === 14;
    const from = isSecondHa ? 5 : n;
    setSecondHa(isSecondHa);
    setStart({ n: from, letter });
    if (isSecondHa) setEnd(14);
    else if (end < from) setEnd(from);
    soundEngine.speakSanskrit(letter);
  };

  const isInside = (n: number, letter: string, letters: string[]) =>
    !!result &&
    n >= result.from[0] &&
    n <= result.to &&
    (n > result.from[0] || letters.indexOf(letter) >= result.from[1]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="text-xs font-mono text-slate-500">
          CHAPTERS 11 & 17 · LESSONS 11.1–11.2 (PRATYĀHĀRA) · LESSON 17.1 (DHĀTUPĀṬHA)
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mt-1">
          Maheśvara Sūtras, Pratyāhāra Explorer & the Ten Verb Classes
        </h2>
        <p className="text-sm text-slate-600 mt-2 max-w-3xl">
          Pāṇini names a run of sounds with two pieces: a first sound and the silent marker (इत्) that ends a sūtra.
          Tap a sound to start, then a marker to close — or pick a famous one.
        </p>
      </div>

      {/* Famous pratyāhāras */}
      <div className="flex flex-wrap items-center gap-1.5">
        {FAMOUS_PRATYAHARAS.map((f) => {
          const p = expandPratyahara(f.first, f.to);
          if (!p) return null;
          const active = famous === f;
          return (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                setStart({ n: p.from[0], letter: f.first });
                setEnd(f.to);
                setSecondHa(false);
                soundEngine.speakSanskrit(p.name);
              }}
              aria-pressed={active}
              title={`${p.name}: ${f.meaning}`}
              className={`px-3 py-1.5 text-sm font-devanagari font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'border-sky-600 bg-sky-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Two-Zone Layout: Left 14 Sutras grid, Right result & sandhi workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: The 14 Maheshvara Sutras */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900 font-devanagari">
                माहेश्वराणि सूत्राणि — The 14 Maheśvara Sūtras
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Sounds start a group; the dashed tile closing each row is its इत् marker.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playDamaruBeat(0);
                soundEngine.speakSanskrit('अ इ उ ण् ऋ ऌ क् ए ओ ङ् ऐ औ च्');
              }}
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              Chant Sutras 1–4
            </button>
          </div>

          <div className="space-y-1.5">
            {MAHESHVARA_SUTRAS.map((sutra) => (
              <div key={sutra.n} className="flex items-center gap-1">
                <span className="w-6 shrink-0 text-right text-[11px] font-mono text-slate-400 tabular-nums">
                  {sutra.n}
                </span>
                {sutra.letters.map((letter) => {
                  const isStart = start.n === sutra.n && start.letter === letter;
                  const inside = isInside(sutra.n, letter, sutra.letters);
                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => pickStart(sutra.n, letter)}
                      aria-pressed={isStart}
                      aria-label={`Start at ${letter}, sūtra ${sutra.n}${inside ? ', included' : ''}`}
                      className={`flex-1 min-w-0 max-w-11 h-10 rounded-md border text-base font-devanagari transition-colors cursor-pointer ${
                        inside ? 'bg-sky-50 border-sky-400 text-sky-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                      } ${isStart ? 'ring-2 ring-sky-600' : ''}`}
                    >
                      {letter}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setEnd(sutra.n)}
                  aria-pressed={end === sutra.n}
                  aria-label={`Close with marker ${sutra.it}, sūtra ${sutra.n}`}
                  title="इत् marker — never pronounced, it only closes a group"
                  className={`flex-1 min-w-0 max-w-11 h-10 rounded-md text-sm font-devanagari transition-colors cursor-pointer ${
                    end === sutra.n
                      ? 'border border-amber-600 bg-amber-600 text-white font-bold'
                      : 'border border-dashed border-slate-300 text-slate-500 hover:border-slate-500'
                  }`}
                >
                  {sutra.it}
                </button>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            ह appears twice (sūtras 5 and 14). Any first sound and marker make a range, but Pāṇini uses only
            41 of them (the Kāśikā’s count); the buttons above are the ones learners meet first. See
            Lessons 11.1, 11.2 and 11.18.
          </p>
        </div>

        {/* Right Zone: Active Pratyahara & Sandhi Workbench */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 text-slate-100 rounded-xl p-6 border border-slate-800 space-y-4" aria-live="polite">
            {result ? (
              <>
                <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                  <div>
                    <div className="text-xs font-mono text-sky-400">आदिरन्त्येन सहेता (1.1.71)</div>
                    <div className="text-2xl font-bold font-devanagari mt-0.5">{result.name}</div>
                    {famous && <div className="text-sm text-slate-300 mt-0.5">{famous.meaning}</div>}
                  </div>
                  <span className="text-xs font-mono text-emerald-400 tabular-nums shrink-0">
                    ● {result.letters.length} {result.letters.length === 1 ? 'SOUND' : 'SOUNDS'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 font-devanagari text-base">
                  {result.letters.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => soundEngine.speakSanskrit(ch)}
                      className="px-2 py-1 rounded bg-slate-800 hover:bg-sky-700 text-slate-100 transition-colors cursor-pointer"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-800 text-xs space-y-1.5 font-devanagari">
                  <div className="text-slate-400 font-mono">
                    From {start.letter} (sūtra {result.from[0]}) to the marker {MAHESHVARA_SUTRAS[result.to - 1]?.it} (sūtra {result.to})
                  </div>
                  {famous && <div className="text-sky-300">{famous.sutra}</div>}
                  {secondHa && (
                    <div className="text-amber-300">
                      No pratyāhāra starts at the second ह (sūtra 14) — it is there so that groups closing with ल्,
                      such as हल्, शल् and झल्, include ह. Starting from the ह of sūtra 5.
                    </div>
                  )}
                  {start.letter === 'अ' && end === 1 && (
                    <div className="text-amber-300">
                      ण् closes sūtras 1 and 6. With the first ण्, अण् is अ इ उ — as in उरण् रपरः (1.1.51).
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="text-sm text-slate-300">The closing marker must come after the first sound.</div>
            )}
          </div>

          {/* Interactive Sutra & Sandhi Derivation Workbench */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <div className="text-xs font-mono text-slate-500">
                SANDHI · LESSONS 4.5, 11.3, 11.4 & 12.8
              </div>
              <h3 className="text-base font-semibold text-slate-900 mt-0.5">
                Sandhi & Sūtra Derivation Workbench
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SANDHI_WORKBENCH_CASES.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setSelectedSandhi(sc);
                    soundEngine.speakSanskrit(sc.mergedResult);
                  }}
                  className={`px-2.5 py-1.5 text-xs font-devanagari rounded-md border transition-colors cursor-pointer ${
                    selectedSandhi.id === sc.id
                      ? 'border-sky-600 bg-sky-50 text-sky-950 font-semibold'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {sc.leftWord} + {sc.rightWord.split(' (')[0]}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
              <div className="space-y-1 text-xs font-mono text-slate-500">
                <div>{selectedSandhi.category}</div>
                <div className="text-sky-700 font-semibold font-devanagari">{selectedSandhi.sutra}</div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-2">
                <div className="flex flex-wrap items-center gap-2 text-lg font-bold font-devanagari text-slate-900">
                  <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg">
                    {selectedSandhi.leftWord}
                  </span>
                  <span className="text-slate-400">+</span>
                  <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg">
                    {selectedSandhi.rightWord}
                  </span>
                  <ArrowRight className="w-5 h-5 text-sky-600" />
                  <span className="px-3.5 py-1.5 bg-sky-700 text-white rounded-lg">
                    {selectedSandhi.mergedResult}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => soundEngine.speakSanskrit(selectedSandhi.mergedResult)}
                  className="p-2 text-sky-700 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer"
                  title="Pronounce derived form"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-devanagari">
                {selectedSandhi.stepExplanation}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter 17: the ten verb classes (the app's VERB_CLASSES) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-mono text-slate-500">
              CHAPTER 17 · {unitsOf('17.1')} · LESSON 17.1 · DHĀTUPĀṬHA (ABOUT 2,000 ROOTS IN 10 CLASSES)
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-devanagari mt-0.5">
              दश गणाः — The Ten Verb Classes and Their Present Stems
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DASHAGANI_VERB_CLASSES.map((g) => (
              <button
                key={g.n}
                type="button"
                onClick={() => {
                  setSelectedGana(g);
                  soundEngine.speakSanskrit(g.examples[0]?.form ?? g.name);
                }}
                className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border transition-colors cursor-pointer ${
                  selectedGana.n === g.n
                    ? 'border-sky-600 bg-sky-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                {g.n} · <span className="font-devanagari">{g.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-slate-900 text-slate-100 rounded-xl p-5 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-sky-400 tabular-nums">
              <span>CLASS {selectedGana.n} OF 10</span>
              <span className="font-devanagari">{selectedGana.sutra}</span>
            </div>
            <div className="text-2xl font-bold font-devanagari text-white">
              {selectedGana.name} <span className="text-base font-normal italic text-slate-400">{selectedGana.iast}</span>
            </div>
            <div className="text-xs text-slate-300 font-devanagari">
              Dhātupāṭha entry: <span className="text-white font-semibold">{selectedGana.entry}</span> · Vikaraṇa:{' '}
              <span className="text-amber-400 font-semibold">{selectedGana.vikarana}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800 font-devanagari">
              {selectedGana.rule}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedGana.examples.map((ex) => (
                <button
                  key={ex.form}
                  type="button"
                  onClick={() => soundEngine.speakSanskrit(ex.form)}
                  aria-label={`${ex.form}, from the root ${ex.root.replace('√', '')}, ${ex.meaning}. Play`}
                  className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-sky-600 text-left transition-colors cursor-pointer"
                >
                  <div className="text-base font-bold font-devanagari text-emerald-400 flex items-center gap-1.5">
                    {ex.form}
                    <Volume2 className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <div className="text-[11px] text-slate-400 font-devanagari">
                    {ex.root} · {ex.meaning}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 font-mono text-slate-500">
                  <th className="py-2 pr-2">#</th>
                  <th className="py-2 px-2">Class</th>
                  <th className="py-2 px-2">Vikaraṇa</th>
                  <th className="py-2 px-2">Pāṇini sūtra</th>
                  <th className="py-2 pl-2">Examples</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-devanagari">
                {DASHAGANI_VERB_CLASSES.map((g) => {
                  const isAct = selectedGana.n === g.n;
                  return (
                    <tr
                      key={g.n}
                      onClick={() => {
                        setSelectedGana(g);
                        soundEngine.speakSanskrit(g.examples[0]?.form ?? g.name);
                      }}
                      className={`cursor-pointer transition-colors ${
                        isAct ? 'bg-sky-50 font-semibold text-sky-950' : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <td className="py-2 pr-2 font-mono tabular-nums">{g.n}</td>
                      <td className="py-2 px-2">{g.name}</td>
                      <td className="py-2 px-2 font-semibold text-amber-800">{g.vikarana}</td>
                      <td className="py-2 px-2 text-slate-500">{g.sutra}</td>
                      <td className="py-2 pl-2 font-semibold text-slate-900">
                        {g.examples.map((ex) => ex.form).join(', ')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="text-xs text-slate-500 mt-3">
              Classes 1, 4, 6 and 10 end their stem in -अ- and share the endings of भवति; the other six are athematic.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
