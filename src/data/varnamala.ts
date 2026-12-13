// The sounds of the Varṇamālā for the Phonetics Lab, as Lesson 2.8 of the app counts
// them: 13 vowels and 33 consonants (46 letters), plus the two ayogavāha अं and अः.
//
// Only phonetic facts live here. Meanings and deity associations are not facts about
// the letters: they come from the app's letter cards in Lessons 1.1–2.8 (25 letters),
// which present them as traditional mnemonics, and the elements of the four semivowels
// come from Lesson 2.6's match exercise (ल and व have no letter card). Both are read
// from the generated curriculum. Other letters get none.
import { GENERATED_CHAPTERS } from './generated/curriculum.ts';

export type ArticulationPlace = 'kantha' | 'talu' | 'murdha' | 'danta' | 'oshtha' | 'nasika';

export const ARTICULATION_PLACES: { id: ArticulationPlace; label: string; sanskrit: string }[] = [
  { id: 'kantha', label: 'Throat', sanskrit: 'कण्ठ' },
  { id: 'talu', label: 'Palate', sanskrit: 'तालु' },
  { id: 'murdha', label: 'Roof (retroflex)', sanskrit: 'मूर्धा' },
  { id: 'danta', label: 'Teeth', sanskrit: 'दन्त' },
  { id: 'oshtha', label: 'Lips', sanskrit: 'ओष्ठ' },
  { id: 'nasika', label: 'Nose', sanskrit: 'नासिका' },
];

export interface LetterCardMnemonic {
  /** Lesson whose letter card teaches this sound, e.g. '2.1'. */
  lesson: string;
  pronunciation: string;
  meaning: string;
  deity: string;
  deityNote: string;
  words: { sanskrit: string; translit: string; meaning: string }[];
}

/** The element a lesson's match exercise pairs a semivowel with (Lesson 2.6: ल → Earth). */
export interface ElementAssociation {
  /** Lesson whose match exercise teaches it, e.g. '2.6'. */
  lesson: string;
  /** That exercise's prompt, e.g. 'Semi-vowels = Elements'. */
  prompt: string;
  /** The element as the exercise's tile gives it, e.g. 'Earth / पृथ्वी 🌍'. */
  element: string;
}

export interface PhonemeEntry {
  devanagari: string;
  iast: string;
  ipaHint: string;
  category: 'vowel' | 'ayogavaha' | 'stop' | 'semivowel' | 'sibilant';
  /** Places of articulation (Pāṇinīya śikṣā); diphthongs, व and the nasals use two. */
  places: ArticulationPlace[];
  voicing: string;
  /** Lesson where the sound is taught. */
  lesson: string;
  examples: string[];
  /** The app's letter card for this sound, when the course has one. */
  card?: LetterCardMnemonic;
  /** The element the course pairs this sound with (the four semivowels). */
  element?: ElementAssociation;
}

type StaticPhoneme = Omit<PhonemeEntry, 'card' | 'element'>;

const SHORT = 'Hrasva — short vowel (ह्रस्व)';
const LONG = 'Dīrgha — long vowel (दीर्घ)';
const STOPS = [
  'Unvoiced, unaspirated (अघोष अल्पप्राण)',
  'Unvoiced, aspirated (अघोष महाप्राण)',
  'Voiced, unaspirated (घोष अल्पप्राण)',
  'Voiced, aspirated (घोष महाप्राण)',
  'Nasal (अनुनासिक)',
];

const vowel = (devanagari: string, iast: string, ipaHint: string, places: ArticulationPlace[], voicing: string, lesson: string, examples: string[] = []): StaticPhoneme =>
  ({ devanagari, iast, ipaHint, category: 'vowel', places, voicing, lesson, examples });

/** The five stops of a varga, in order; the fifth (nasal) also sounds through the nose. */
const varga = (letters: string[][], place: ArticulationPlace, lesson: string): StaticPhoneme[] =>
  letters.map(([devanagari, iast, ipaHint, ...examples], i) => ({
    devanagari, iast, ipaHint, category: 'stop', places: i === 4 ? [place, 'nasika'] : [place], voicing: STOPS[i], lesson, examples,
  }));

const STATIC_PHONEMES: StaticPhoneme[] = [
  // Vowels (स्वराः) — 13
  vowel('अ', 'a', "uh (as in 'up')", ['kantha'], SHORT, '1.1'),
  vowel('आ', 'ā', "aa (as in 'father')", ['kantha'], LONG, '1.2'),
  vowel('इ', 'i', "i (as in 'it')", ['talu'], SHORT, '1.3'),
  vowel('ई', 'ī', "ee (as in 'see')", ['talu'], LONG, '1.3'),
  vowel('उ', 'u', "u (as in 'put')", ['oshtha'], SHORT, '1.4'),
  vowel('ऊ', 'ū', "oo (as in 'pool')", ['oshtha'], LONG, '1.4'),
  vowel('ऋ', 'ṛ', 'ri (tongue curls back)', ['murdha'], SHORT, '1.5'),
  vowel('ॠ', 'ṝ', 'ṛ held twice as long', ['murdha'], LONG, '2.8', ['पितॄन् (pitṝn) — fathers (accusative plural)']),
  vowel('ऌ', 'ḷ', 'vocalic l (rare)', ['danta'], SHORT, '2.8', ['क्लृप्त (kḷpta) — arranged, fixed']),
  vowel('ए', 'e', "e (as in 'hey')", ['kantha', 'talu'], 'Guṇa (अ + इ) — long', '1.6'),
  vowel('ऐ', 'ai', "ai (as in 'aisle')", ['kantha', 'talu'], 'Vṛddhi (अ + ए) — long', '1.6'),
  vowel('ओ', 'o', "o (as in 'go')", ['kantha', 'oshtha'], 'Guṇa (अ + उ) — long', '1.7'),
  vowel('औ', 'au', "au (as in 'how')", ['kantha', 'oshtha'], 'Vṛddhi (अ + ओ) — long', '1.7'),
  // Ayogavāha — lean on a vowel, not vowels themselves (Lesson 1.8)
  { devanagari: 'अं', iast: 'aṃ', ipaHint: 'anusvāra — nasal hum after the vowel', category: 'ayogavaha', places: ['nasika'], voicing: 'Anusvāra (अनुस्वार)', lesson: '1.8', examples: ['संस्कृतम् (Saṃskṛtam) — the ं is anusvāra'] },
  { devanagari: 'अः', iast: 'aḥ', ipaHint: 'visarga — breathy h after the vowel', category: 'ayogavaha', places: ['kantha'], voicing: 'Visarga (विसर्ग)', lesson: '1.8', examples: ['रामः (Rāmaḥ) — the ः is visarga', 'शान्तिः (Śāntiḥ) — Peace'] },
  // Stops (स्पर्शाः) — 25
  ...varga([
    ['क', 'ka', "ka (as in 'cup')"],
    ['ख', 'kha', 'kha (k + breath)'],
    ['ग', 'ga', "ga (as in 'go')", 'गज (Gaja) — Elephant', 'गृह (Griha) — House'],
    ['घ', 'gha', 'gha (g + breath)', 'घट (Ghaṭa) — Pot'],
    ['ङ', 'ṅa', "nga (as in 'sing')", 'गङ्गा (Gaṅgā) — Ganges'],
  ], 'kantha', '2.1'),
  ...varga([
    ['च', 'ca', "cha (as in 'church')"],
    ['छ', 'cha', 'chha (ch + breath)', 'छाया (Chāyā) — Shadow', 'छात्र (Chātra) — Student'],
    ['ज', 'ja', "ja (as in 'just')"],
    ['झ', 'jha', 'jha (j + breath)', 'झष (Jhaṣa) — Fish'],
    ['ञ', 'ña', "nya (as in 'canyon')", 'पञ्च (Pañca) — Five', 'यज्ञ (Yajña) — Sacrifice'],
  ], 'talu', '2.2'),
  ...varga([
    ['ट', 'ṭa', 'Ta (hard, tongue curled)'],
    ['ठ', 'ṭha', 'Tha (retroflex t + breath)', 'कण्ठ (Kaṇṭha) — Throat', 'पाठ (Pāṭha) — Lesson'],
    ['ड', 'ḍa', 'Da (hard d, tongue curled)', 'डमरु (Ḍamaru) — Śiva’s drum'],
    ['ढ', 'ḍha', 'Dha (retroflex d + breath)', 'दृढ (Dṛḍha) — Firm'],
    ['ण', 'ṇa', 'Na (retroflex nasal)', 'प्राण (Prāṇa) — Breath', 'रामायण (Rāmāyaṇa) — the epic'],
  ], 'murdha', '2.3'),
  ...varga([
    ['त', 'ta', 'ta (soft, tongue at teeth)'],
    ['थ', 'tha', 'tha (dental t + breath)', 'रथ (Ratha) — Chariot', 'कथा (Kathā) — Story'],
    ['द', 'da', 'da (soft, tongue at teeth)'],
    ['ध', 'dha', 'dha (dental d + breath)', 'धर्म (Dharma) — Duty', 'ध्यान (Dhyāna) — Meditation'],
    ['न', 'na', 'na (dental nasal)', 'नमस्ते (Namaste) — Greeting', 'नदी (Nadī) — River'],
  ], 'danta', '2.4'),
  ...varga([
    ['प', 'pa', "pa (as in 'pun')"],
    ['फ', 'pha', 'pha (p + puff of air)', 'फल (Phala) — Fruit'],
    ['ब', 'ba', "ba (as in 'bud')", 'बालक (Bālaka) — Boy', 'बुद्धि (Buddhi) — Intellect'],
    ['भ', 'bha', 'bha (b + breath)', 'भक्ति (Bhakti) — Devotion', 'भारत (Bhārata) — India'],
    ['म', 'ma', "ma (as in 'mother')"],
  ], 'oshtha', '2.5'),
  // Semivowels (अन्तःस्थाः) — 4
  { devanagari: 'य', iast: 'ya', ipaHint: "ya (as in 'yes')", category: 'semivowel', places: ['talu'], voicing: 'Antaḥstha — semivowel (अन्तःस्थ)', lesson: '2.6', examples: [] },
  { devanagari: 'र', iast: 'ra', ipaHint: 'ra (tapped)', category: 'semivowel', places: ['murdha'], voicing: 'Antaḥstha — semivowel (अन्तःस्थ)', lesson: '2.6', examples: [] },
  { devanagari: 'ल', iast: 'la', ipaHint: "la (dental 'l')", category: 'semivowel', places: ['danta'], voicing: 'Antaḥstha — semivowel (अन्तःस्थ)', lesson: '2.6', examples: ['लोक (Loka) — World', 'कमल (Kamala) — Lotus'] },
  { devanagari: 'व', iast: 'va', ipaHint: 'va (lower lip to upper teeth)', category: 'semivowel', places: ['danta', 'oshtha'], voicing: 'Antaḥstha — semivowel (अन्तःस्थ)', lesson: '2.6', examples: ['विद्या (Vidyā) — Knowledge', 'वन (Vana) — Forest'] },
  // Sibilants and ह (ऊष्माणः) — 4
  { devanagari: 'श', iast: 'śa', ipaHint: "sha (as in 'ship')", category: 'sibilant', places: ['talu'], voicing: 'Ūṣman — sibilant (ऊष्म)', lesson: '2.7', examples: [] },
  { devanagari: 'ष', iast: 'ṣa', ipaHint: 'sha (retroflex, tongue curled)', category: 'sibilant', places: ['murdha'], voicing: 'Ūṣman — sibilant (ऊष्म)', lesson: '2.7', examples: ['पुरुष (Puruṣa) — Person', 'ओषधि (Oṣadhi) — Healing herb'] },
  { devanagari: 'स', iast: 'sa', ipaHint: "sa (as in 'sun')", category: 'sibilant', places: ['danta'], voicing: 'Ūṣman — sibilant (ऊष्म)', lesson: '2.7', examples: [] },
  { devanagari: 'ह', iast: 'ha', ipaHint: "ha (as in 'hello')", category: 'sibilant', places: ['kantha'], voicing: 'Ūṣman — voiced aspirate (ऊष्म)', lesson: '2.7', examples: [] },
];

/** The lessons of Chapters 1–2 (Lessons 1.1–2.8), where the course teaches the letters. */
const LETTER_LESSONS = GENERATED_CHAPTERS.filter((c) => c.number <= 2).flatMap((c) => c.units.flatMap((u) => u.lessons));

/** The app's letter cards from Chapters 1–2, by letter. */
function letterCards(): Map<string, LetterCardMnemonic> {
  const cards = new Map<string, LetterCardMnemonic>();
  for (const lesson of LETTER_LESSONS) {
    for (const ex of lesson.exercises) {
      if (ex.type !== 'letter_card' || !ex.letter || cards.has(ex.letter)) continue;
      cards.set(ex.letter, {
        lesson: lesson.number,
        pronunciation: ex.pronunciationGuide ?? '',
        meaning: ex.meaning ?? '',
        deity: ex.deity ?? '',
        deityNote: ex.deityLore ?? '',
        words: ex.exampleWords ?? [],
      });
    }
  }
  return cards;
}

/**
 * The element of each semivowel, from the match exercise of the lesson that teaches them
 * (Lesson 2.6, "Semi-vowels = Elements"), by letter: its left tile names the letter,
 * "ल (la)", and its right tile the element, "Earth / पृथ्वी 🌍".
 */
function semivowelElements(): Map<string, ElementAssociation> {
  const taughtIn = new Map(STATIC_PHONEMES.filter((p) => p.category === 'semivowel').map((p) => [p.devanagari, p.lesson]));
  const elements = new Map<string, ElementAssociation>();
  for (const lesson of LETTER_LESSONS) {
    for (const ex of lesson.exercises) {
      if (ex.type !== 'match' || !/element/iu.test(ex.matchPrompt ?? '')) continue;
      for (const { left, right } of ex.pairs ?? []) {
        const letter = left.trim().split(/\s/u)[0];
        if (taughtIn.get(letter) !== lesson.number || elements.has(letter)) continue;
        elements.set(letter, {
          lesson: lesson.number,
          prompt: (ex.matchPrompt ?? '').replace(/:\s*$/u, ''),
          element: right,
        });
      }
    }
  }
  return elements;
}

const CARDS = letterCards();
const ELEMENTS = semivowelElements();

export const VARNAMALA_PHONEMES: PhonemeEntry[] = STATIC_PHONEMES.map((p) => {
  const card = CARDS.get(p.devanagari);
  const element = ELEMENTS.get(p.devanagari);
  const entry: PhonemeEntry = element ? { ...p, element } : p;
  if (!card) return entry;
  return {
    ...entry,
    lesson: card.lesson,
    ipaHint: card.pronunciation || p.ipaHint,
    examples: card.words.map((w) => `${w.sanskrit} (${w.translit}) — ${w.meaning}`),
    card,
  };
});

/** 46 letters (13 vowels + 33 consonants) and the two ayogavāha. */
export const VARNAMALA_COUNTS = {
  letters: VARNAMALA_PHONEMES.filter((p) => p.category !== 'ayogavaha').length,
  ayogavaha: VARNAMALA_PHONEMES.filter((p) => p.category === 'ayogavaha').length,
  withMnemonic: VARNAMALA_PHONEMES.filter((p) => p.card).length,
};
