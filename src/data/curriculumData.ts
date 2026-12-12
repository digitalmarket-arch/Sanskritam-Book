// The book's curriculum data. The chapters are generated from the SanskritamApp
// curriculum by scripts/importFromApp.mjs; page numbers come from the PDF generator.
import { GENERATED_CHAPTERS, GENERATED_SOURCE } from './generated/curriculum';
import { PDF_PAGE_INDEX } from './generated/pdfPageIndex';
import type { CurriculumChapter } from './curriculumTypes';

export type {
  ExerciseType,
  CurriculumExercise,
  CurriculumLesson,
  CurriculumUnit,
  CurriculumChapter,
} from './curriculumTypes';
export { GENERATED_SOURCE, PDF_PAGE_INDEX };

/** All chapters, as generated from the app, with the PDF page each unit starts on. */
export const CURRICULUM_CHAPTERS: CurriculumChapter[] = GENERATED_CHAPTERS.map((chapter) => ({
  ...chapter,
  units: chapter.units.map((unit) => ({
    ...unit,
    pageStart: PDF_PAGE_INDEX.units[unit.number] ?? PDF_PAGE_INDEX.chapters[chapter.number] ?? 1,
  })),
}));

/** Counts computed from the data, for every heading that states them. */
export const CURRICULUM_STATS = (() => {
  const units = CURRICULUM_CHAPTERS.flatMap((c) => c.units);
  const lessons = units.flatMap((u) => u.lessons);
  return {
    chapters: CURRICULUM_CHAPTERS.length,
    units: units.length,
    lessons: lessons.length,
    exercises: lessons.reduce((n, l) => n + l.exercises.length, 0),
    pdfPages: PDF_PAGE_INDEX.totalPages,
  };
})();

export interface PhonemeEntry {
  devanagari: string;
  iast: string;
  ipaHint: string;
  category: 'vowel' | 'anusvara_visarga' | 'stop' | 'semivowel' | 'sibilant';
  articulation: 'Kantha (Throat)' | 'Taalu (Palate)' | 'Moordhaa (Roof)' | 'Danta (Teeth)' | 'Oshtha (Lips)' | 'Compound';
  voicing: string;
  deity: string;
  meaning: string;
  examples: string[];
}

export const VARNAMALA_PHONEMES: PhonemeEntry[] = [
  { devanagari: 'अ', iast: 'a', ipaHint: "uh (as in 'up')", category: 'vowel', articulation: 'Kantha (Throat)', voicing: 'Hrasva (Short Vowel)', deity: 'विष्णु (Vishnu) — Preserver', meaning: 'Beginning, Creation, Knowledge / आदि, सृष्टि, ज्ञान', examples: ['अमृत (Amrit) — Nectar', 'अग्नि (Agni) — Fire', 'अर्थ (Arth) — Meaning'] },
  { devanagari: 'आ', iast: 'ā', ipaHint: "aa (as in 'father')", category: 'vowel', articulation: 'Kantha (Throat)', voicing: 'Deergha (Long Vowel)', deity: 'सरस्वती (Saraswati) — Wisdom', meaning: 'Expansion, Abundance / विस्तार, प्रचुरता', examples: ['आत्मा (Aatmaa) — Soul', 'आकाश (Aakaash) — Sky', 'आनन्द (Aanand) — Bliss'] },
  { devanagari: 'इ', iast: 'i', ipaHint: "i (as in 'it')", category: 'vowel', articulation: 'Taalu (Palate)', voicing: 'Hrasva (Short Vowel)', deity: 'कामदेव (Kaamadeva) — God of Love', meaning: 'Love, Desire / प्रेम, इच्छा', examples: ['इन्द्र (Indra) — King of Gods', 'इच्छा (Icchaa) — Desire'] },
  { devanagari: 'ई', iast: 'ī', ipaHint: "ee (as in 'see')", category: 'vowel', articulation: 'Taalu (Palate)', voicing: 'Deergha (Long Vowel)', deity: 'लक्ष्मी (Lakshmi) — Prosperity', meaning: 'Joy, Prosperity / आनन्द, समृद्धि', examples: ['ईश्वर (Eeshvar) — God', 'ईर्ष्या (Eershyaa) — Jealousy'] },
  { devanagari: 'उ', iast: 'u', ipaHint: "u (as in 'put')", category: 'vowel', articulation: 'Oshtha (Lips)', voicing: 'Hrasva (Short Vowel)', deity: 'शिव (Shiva) — Transformer', meaning: 'Protection, Transformation / रक्षा, परिवर्तन', examples: ['उमा (Umaa) — Parvati', 'उपनिषद् (Upanishad) — Sacred text'] },
  { devanagari: 'ऊ', iast: 'ū', ipaHint: "oo (as in 'pool')", category: 'vowel', articulation: 'Oshtha (Lips)', voicing: 'Deergha (Long Vowel)', deity: 'पार्वती (Parvati) — Divine Mother', meaning: 'Energy, Strength / ऊर्जा, शक्ति', examples: ['ऊर्जा (Oorjaa) — Energy', 'ऊर्ध्व (Oordhva) — Upward'] },
  { devanagari: 'ऋ', iast: 'ṛ', ipaHint: 'ri (tongue curls back to roof)', category: 'vowel', articulation: 'Moordhaa (Roof)', voicing: 'Retroflex Vowel', deity: 'ऋत (Rita) — Cosmic Law', meaning: 'Cosmic Truth / ब्रह्माण्डीय सत्य', examples: ['ऋषि (Rishi) — Sage', 'ऋग्वेद (Rigveda) — Oldest Veda', 'ऋतु (Ritu) — Season'] },
  { devanagari: 'ए', iast: 'e', ipaHint: "e (as in 'hey')", category: 'vowel', articulation: 'Compound', voicing: 'Guna (अ + इ · Throat+Palate)', deity: 'वायु (Vaayu) — Wind & Movement', meaning: 'Seeking, Calling / खोज, पुकार', examples: ['एक (Eka) — One', 'एव (Eva) — Only/Indeed'] },
  { devanagari: 'ऐ', iast: 'ai', ipaHint: "ai (as in 'aisle')", category: 'vowel', articulation: 'Compound', voicing: 'Vriddhi (अ + ए · Throat+Palate)', deity: 'अग्नि (Agni) — Sacred Fire', meaning: 'Exalted, Supreme / उत्कृष्ट, परम', examples: ['ऐश्वर्य (Aishvarya) — Prosperity', 'ऐक्य (Aikya) — Unity'] },
  { devanagari: 'ओ', iast: 'o', ipaHint: "o (as in 'go')", category: 'vowel', articulation: 'Compound', voicing: 'Guna (अ + उ · Throat+Lips)', deity: 'ब्रह्म (Brahman) — Absolute Reality', meaning: 'Sacred OM, Devotion / पवित्र ॐ, भक्ति', examples: ['ओम् (Om) — Sacred syllable', 'ओजस् (Ojas) — Vitality'] },
  { devanagari: 'औ', iast: 'au', ipaHint: "au (as in 'how')", category: 'vowel', articulation: 'Compound', voicing: 'Vriddhi (अ + ओ · Throat+Lips)', deity: 'दुर्गा (Durga) — Goddess of Power', meaning: 'Power, Grandeur / शक्ति, वैभव', examples: ['औषधि (Aushadhi) — Medicine', 'औदार्य (Audaarya) — Greatness'] },
  { devanagari: 'अं', iast: 'aṃ', ipaHint: 'Anusvara — nasal m resonance', category: 'anusvara_visarga', articulation: 'Compound', voicing: 'Anusvara (Nasal)', deity: 'अनुस्वार — Resonance', meaning: 'Pure nasal closure at syllable end', examples: ['संस्कृतम् (Sanskritam) — Refined'] },
  { devanagari: 'अः', iast: 'aḥ', ipaHint: 'Visarga — breathy h release', category: 'anusvara_visarga', articulation: 'Kantha (Throat)', voicing: 'Visarga (Aspirate)', deity: 'विसर्ग — Prana Release', meaning: 'Echoing breath release at word end', examples: ['रामः (Raamah) — Rama', 'शान्तिः (Shaantih) — Peace'] },
  // Ka-varga
  { devanagari: 'क', iast: 'ka', ipaHint: "ka (as in 'cup')", category: 'stop', articulation: 'Kantha (Throat)', voicing: 'Unvoiced Unaspirated (अघोष अल्पप्राण)', deity: 'ब्रह्मा (Brahma) — Creator', meaning: 'Creation, Doer / सृष्टि, कर्ता', examples: ['कमल (Kamal) — Lotus', 'कृष्ण (Krishna) — Krishna'] },
  { devanagari: 'ख', iast: 'kha', ipaHint: 'kha (k + strong breath)', category: 'stop', articulation: 'Kantha (Throat)', voicing: 'Unvoiced Aspirated (अघोष महाप्राण)', deity: 'वरुण (Varuna) — Cosmic Sky', meaning: 'Sky, Space, Openness / आकाश', examples: ['खग (Khaga) — Bird', 'खेल (Khel) — Play'] },
  { devanagari: 'ग', iast: 'ga', ipaHint: "ga (as in 'go')", category: 'stop', articulation: 'Kantha (Throat)', voicing: 'Voiced Unaspirated (घोष अल्पप्राण)', deity: 'गणेश (Ganesha) — Lord of Categories', meaning: 'Movement, Going / गमन, गति', examples: ['गज (Gaja) — Elephant', 'गृह (Griha) — Home'] },
  { devanagari: 'घ', iast: 'gha', ipaHint: 'gha (g + deep breath)', category: 'stop', articulation: 'Kantha (Throat)', voicing: 'Voiced Aspirated (घोष महाप्राण)', deity: 'रुद्र (Rudra) — Thundercloud', meaning: 'Density, Vessel / घट, घन', examples: ['घट (Ghata) — Pot', 'घर (Ghar) — House'] },
  { devanagari: 'ङ', iast: 'ṅa', ipaHint: "nga (as in 'sing')", category: 'stop', articulation: 'Kantha (Throat)', voicing: 'Nasal (अनुनासिक)', deity: 'आकाश (Aakaasha) — Throat Nasal', meaning: 'Velar nasal resonance', examples: ['गङ्गा (Gangaa) — Ganges'] },
  // Cha-varga
  { devanagari: 'च', iast: 'ca', ipaHint: "cha (as in 'church')", category: 'stop', articulation: 'Taalu (Palate)', voicing: 'Unvoiced Unaspirated (अघोष अल्पप्राण)', deity: 'चन्द्र (Chandra) — Moon Deity', meaning: 'Moon, Movement / चन्द्र, चलन', examples: ['चन्द्र (Chandra) — Moon', 'चक्र (Chakra) — Wheel'] },
  { devanagari: 'छ', iast: 'cha', ipaHint: 'chha (ch + breath)', category: 'stop', articulation: 'Taalu (Palate)', voicing: 'Unvoiced Aspirated (अघोष महाप्राण)', deity: 'छाया (Chhaayaa) — Radiance & Shade', meaning: 'Canopy, Shelter / छाया, छत्र', examples: ['छाया (Chhaayaa) — Shadow', 'छात्र (Chhaatra) — Student'] },
  { devanagari: 'ज', iast: 'ja', ipaHint: "ja (as in 'just')", category: 'stop', articulation: 'Taalu (Palate)', voicing: 'Voiced Unaspirated (घोष अल्पप्राण)', deity: 'जगन्नाथ (Jagannatha) — Lord of World', meaning: 'Water, Life, Birth / जल, जीवन, जन्म', examples: ['जल (Jala) — Water', 'जगत् (Jagat) — World'] },
  { devanagari: 'झ', iast: 'jha', ipaHint: 'jha (j + breath)', category: 'stop', articulation: 'Taalu (Palate)', voicing: 'Voiced Aspirated (घोष महाप्राण)', deity: 'मरुत् (Marut) — Storm Cascade', meaning: 'Waterfall, Tempest / झरना', examples: ['झष (Jhasha) — Fish'] },
  { devanagari: 'ञ', iast: 'ña', ipaHint: "nya (as in 'canyon')", category: 'stop', articulation: 'Taalu (Palate)', voicing: 'Nasal (अनुनासिक)', deity: 'ज्ञान (Jnaana) — Palatal Nasal', meaning: 'Wisdom nexus', examples: ['प्रज्ञा (Prajnaa) — Wisdom', 'यज्ञ (Yajna) — Sacrifice'] },
  // Ta-varga (Retroflex)
  { devanagari: 'ट', iast: 'ṭa', ipaHint: 'Ta (hard, tongue curled to roof)', category: 'stop', articulation: 'Moordhaa (Roof)', voicing: 'Unvoiced Unaspirated (अघोष अल्पप्राण)', deity: 'इन्द्र (Indra) — Wielder of Vajra', meaning: 'Strength, Sharpness / बल, तीक्ष्णता', examples: ['टीका (Teekaa) — Commentary', 'टंकार (Tankaara) — Bowstring twang'] },
  { devanagari: 'ठ', iast: 'ṭha', ipaHint: 'Tha (retroflex T + breath)', category: 'stop', articulation: 'Moordhaa (Roof)', voicing: 'Unvoiced Aspirated (अघोष महाप्राण)', deity: 'मूर्धन्य — Firmness', meaning: 'Solidity, Imprint', examples: ['ठाकुर (Thaakura) — Deity/Lord'] },
  { devanagari: 'ड', iast: 'ḍa', ipaHint: 'Da (hard D, tongue curled)', category: 'stop', articulation: 'Moordhaa (Roof)', voicing: 'Voiced Unaspirated (घोष अल्पप्राण)', deity: 'डमरु (Damaru) — Shiva Drum', meaning: 'Cosmic Beat / डमरु नाद', examples: ['डमरु (Damaru) — Shiva drum'] },
  { devanagari: 'ढ', iast: 'ḍha', ipaHint: 'Dha (retroflex D + breath)', category: 'stop', articulation: 'Moordhaa (Roof)', voicing: 'Voiced Aspirated (घोष महाप्राण)', deity: 'ढक्का (Dhakkaa) — Deep Drum', meaning: 'Shield, Resonance', examples: ['दृढ (Dridha) — Firm/Steadfast'] },
  { devanagari: 'ण', iast: 'ṇa', ipaHint: 'Na (retroflex nasal N)', category: 'stop', articulation: 'Moordhaa (Roof)', voicing: 'Nasal (अनुनासिक)', deity: 'प्राण (Praana) — Life Force', meaning: 'Retroflex nasal harmony (Ṇatva)', examples: ['प्राण (Praana) — Breath', 'रामायण (Raamaayana) — Epic'] },
  // ta-varga (Dental)
  { devanagari: 'त', iast: 'ta', ipaHint: 'ta (soft, tongue at upper teeth)', category: 'stop', articulation: 'Danta (Teeth)', voicing: 'Unvoiced Unaspirated (अघोष अल्पप्राण)', deity: 'सत्य (Satya) — Truth Personified', meaning: 'Truth, That, Element / सत्य, तत्, तत्त्व', examples: ['तत्त्व (Tattva) — Essence', 'तारा (Taaraa) — Star'] },
  { devanagari: 'थ', iast: 'tha', ipaHint: 'tha (soft dental t + breath)', category: 'stop', articulation: 'Danta (Teeth)', voicing: 'Unvoiced Aspirated (अघोष महाप्राण)', deity: 'पथ (Patha) — Sacred Way', meaning: 'Path, Chariot / पथ, रथ', examples: ['रथ (Ratha) — Chariot', 'कथा (Kathaa) — Story'] },
  { devanagari: 'द', iast: 'da', ipaHint: "da (soft, like 'this')", category: 'stop', articulation: 'Danta (Teeth)', voicing: 'Voiced Unaspirated (घोष अल्पप्राण)', deity: 'देव (Deva) — Shining Givers', meaning: 'Giving, Granting / दान, दया', examples: ['दान (Daan) — Charity', 'देव (Deva) — God'] },
  { devanagari: 'ध', iast: 'dha', ipaHint: 'dha (soft dental d + breath)', category: 'stop', articulation: 'Danta (Teeth)', voicing: 'Voiced Aspirated (घोष महाप्राण)', deity: 'धर्म (Dharma) — Cosmic Order', meaning: 'Holding, Righteousness / धर्म, ध्यान', examples: ['धर्म (Dharma) — Duty', 'ध्यान (Dhyaana) — Meditation'] },
  { devanagari: 'न', iast: 'na', ipaHint: 'na (dental nasal)', category: 'stop', articulation: 'Danta (Teeth)', voicing: 'Nasal (अनुनासिक)', deity: 'नदी (Nadee) — Flowing River', meaning: 'Bowing, Humility / नमस्ते', examples: ['नमस्ते (Namaste) — Bowing to you', 'नदी (Nadee) — River'] },
  // pa-varga (Labial)
  { devanagari: 'प', iast: 'pa', ipaHint: "pa (as in 'pun')", category: 'stop', articulation: 'Oshtha (Lips)', voicing: 'Unvoiced Unaspirated (अघोष अल्पप्राण)', deity: 'पवन (Pavana) — Bringer of Breath', meaning: 'Holding, Protection / पाल, पान', examples: ['पुस्तक (Pustak) — Book', 'प्राण (Praana) — Life-breath'] },
  { devanagari: 'फ', iast: 'pha', ipaHint: 'pha (p + puff of air)', category: 'stop', articulation: 'Oshtha (Lips)', voicing: 'Unvoiced Aspirated (अघोष महाप्राण)', deity: 'फल (Phala) — Ripened Fruit', meaning: 'Fruition, Blossom / फल, पुष्प', examples: ['फल (Phala) — Fruit'] },
  { devanagari: 'ब', iast: 'ba', ipaHint: "ba (as in 'bud')", category: 'stop', articulation: 'Oshtha (Lips)', voicing: 'Voiced Unaspirated (घोष अल्पप्राण)', deity: 'बल (Bala) — Strength & Wisdom', meaning: 'Strength, Intelligence / बल, बुद्धि', examples: ['बालक (Baalaka) — Boy', 'बुद्धि (Buddhi) — Intellect'] },
  { devanagari: 'भ', iast: 'bha', ipaHint: 'bha (b + deep breath)', category: 'stop', articulation: 'Oshtha (Lips)', voicing: 'Voiced Aspirated (घोष महाप्राण)', deity: 'भगवत् (Bhagavat) — Radiant Lord', meaning: 'Light, Devotion, Being / भा, भक्ति, भू', examples: ['भक्ति (Bhakti) — Devotion', 'भारत (Bhaarata) — Land of Light'] },
  { devanagari: 'म', iast: 'ma', ipaHint: "ma (as in 'mother')", category: 'stop', articulation: 'Oshtha (Lips)', voicing: 'Nasal (अनुनासिक)', deity: 'आदिशक्ति / माँ (Divine Mother)', meaning: 'Mother, Mind, Measure / माता, मन, मात्रा', examples: ['माता (Maataa) — Mother', 'मन (Man) — Mind'] },
  // Semi-vowels (Antahstha)
  { devanagari: 'य', iast: 'ya', ipaHint: "ya (as in 'yes')", category: 'semivowel', articulation: 'Taalu (Palate)', voicing: 'Antahstha (Semi-vowel · Air/वायु)', deity: 'वायु (Vaayu) — Joining Force', meaning: 'Union, Air, Joining / योग, वायु', examples: ['योग (Yoga) — Union', 'यज्ञ (Yajna) — Sacrifice'] },
  { devanagari: 'र', iast: 'ra', ipaHint: 'ra (rolled/tapped at roof)', category: 'semivowel', articulation: 'Moordhaa (Roof)', voicing: 'Antahstha (Semi-vowel · Fire/अग्नि)', deity: 'अग्नि (Agni) — God of Fire', meaning: 'Fire, Movement, Brilliance / अग्नि, गति', examples: ['राम (Raama) — Lord Rama', 'रवि (Ravi) — Sun'] },
  { devanagari: 'ल', iast: 'la', ipaHint: "la (dental liquid 'l')", category: 'semivowel', articulation: 'Danta (Teeth)', voicing: 'Antahstha (Semi-vowel · Earth/पृथ्वी)', deity: 'पृथ्वी (Prithvee) — Earth', meaning: 'Earth, Stability, Rhythm / लोक, लय', examples: ['लोक (Loka) — World', 'कमल (Kamala) — Lotus'] },
  { devanagari: 'व', iast: 'va', ipaHint: 'va (labio-dental glide)', category: 'semivowel', articulation: 'Oshtha (Lips)', voicing: 'Antahstha (Semi-vowel · Water/जल)', deity: 'वरुण (Varuna) — Waters', meaning: 'Water, Speech, Knowledge / विद्या, वाणी', examples: ['विद्या (Vidyaa) — Knowledge', 'वन (Vana) — Forest'] },
  // Sibilants & Aspirate (Ushma)
  { devanagari: 'श', iast: 'śa', ipaHint: "sha (palatal, as in 'ship')", category: 'sibilant', articulation: 'Taalu (Palate)', voicing: 'Ushma Sibilant (ऊष्म · Palate)', deity: 'शिव (Shiva) — The Auspicious One', meaning: 'Peace, Auspiciousness / शान्ति, शुभ', examples: ['शान्ति (Shaanti) — Peace', 'शक्ति (Shakti) — Power'] },
  { devanagari: 'ष', iast: 'ṣa', ipaHint: 'sha (retroflex, tongue curled to roof)', category: 'sibilant', articulation: 'Moordhaa (Roof)', voicing: 'Ushma Sibilant (ऊष्म · Roof)', deity: 'षडानन / सूर्य — Solar Precision', meaning: 'Sixfold Order, Wisdom / ऋषि, पुरुष', examples: ['पुरुष (Purusha) — Cosmic Person', 'ओषधि (Oshadhi) — Healing Herb'] },
  { devanagari: 'स', iast: 'sa', ipaHint: "sa (dental, as in 'sun')", category: 'sibilant', articulation: 'Danta (Teeth)', voicing: 'Ushma Sibilant (ऊष्म · Teeth)', deity: 'सरस्वती (Saraswati) — Goddess of Truth', meaning: 'Truth, Together, Being / सत्य, सह, सत्', examples: ['सत्य (Satya) — Truth', 'सूर्य (Soorya) — Sun'] },
  { devanagari: 'ह', iast: 'ha', ipaHint: "ha (voiced throat breath, 'hello')", category: 'sibilant', articulation: 'Kantha (Throat)', voicing: 'Ushma Aspirate (ऊष्म · Throat)', deity: 'हरि (Hari) — Remover of Sorrow', meaning: 'Space, Breath, Ether / आकाश, प्राण', examples: ['हरि (Hari) — Vishnu', 'हिमालय (Himaalaya) — Himalayas'] },
];

export interface MaheshvaraSutra {
  number: number;
  devanagari: string;
  iast: string;
  letters: string[];
  itMarker: string;
  classDescription: string;
}

export const MAHESHVARA_SUTRAS: MaheshvaraSutra[] = [
  { number: 1, devanagari: 'अ इ उ ण्', iast: 'a i u ṇ', letters: ['अ', 'इ', 'उ'], itMarker: 'ण्', classDescription: 'Simple short vowels (प्रथम स्वर)' },
  { number: 2, devanagari: 'ऋ ऌ क्', iast: 'ṛ ḷ k', letters: ['ऋ', 'ऌ'], itMarker: 'क्', classDescription: 'Retroflex & dental vocalic liquids' },
  { number: 3, devanagari: 'ए ओ ङ्', iast: 'e o ṅ', letters: ['ए', 'ओ'], itMarker: 'ङ्', classDescription: 'Guṇa compound vowels (गुण स्वर)' },
  { number: 4, devanagari: 'ऐ औ च्', iast: 'ai au c', letters: ['ऐ', 'औ'], itMarker: 'च्', classDescription: 'Vṛddhi compound vowels (वृद्धि स्वर — completes अच्)' },
  { number: 5, devanagari: 'ह य व र ट्', iast: 'ha ya va ra ṭ', letters: ['ह', 'य', 'व', 'र'], itMarker: 'ट्', classDescription: 'Aspirate + first 3 semi-vowels' },
  { number: 6, devanagari: 'ल ण्', iast: 'la ṇ', letters: ['ल'], itMarker: 'ण्', classDescription: 'Dental semi-vowel (completes यण्)' },
  { number: 7, devanagari: 'ञ म ङ ण न म्', iast: 'ña ma ṅa ṇa na m', letters: ['ञ', 'म', 'ङ', 'ण', 'न'], itMarker: 'म्', classDescription: 'All 5 nasal consonants (अनुनासिक)' },
  { number: 8, devanagari: 'झ भ ञ्', iast: 'jha bha ñ', letters: ['झ', 'भ'], itMarker: 'ञ्', classDescription: 'Voiced aspirated stops (part 1)' },
  { number: 9, devanagari: 'घ ढ ध ष्', iast: 'gha ḍha dha ṣ', letters: ['घ', 'ढ', 'ध'], itMarker: 'ष्', classDescription: 'Voiced aspirated stops (part 2 — completes झष्)' },
  { number: 10, devanagari: 'ज ब ग ड द श्', iast: 'ja ba ga ḍa da ś', letters: ['ज', 'ब', 'ग', 'ड', 'द'], itMarker: 'श्', classDescription: 'Voiced unaspirated stops (जश् class)' },
  { number: 11, devanagari: 'ख फ छ ठ थ च ट त व्', iast: 'kha pha cha ṭha tha ca ṭa ta v', letters: ['ख', 'फ', 'छ', 'ठ', 'थ', 'च', 'ट', 'त'], itMarker: 'व्', classDescription: 'Voiceless aspirated + unaspirated stops' },
  { number: 12, devanagari: 'क प य्', iast: 'ka pa y', letters: ['क', 'प'], itMarker: 'य्', classDescription: 'Remaining voiceless stops (completes खय् / झय्)' },
  { number: 13, devanagari: 'श ष स र्', iast: 'śa ṣa sa r', letters: ['श', 'ष', 'स'], itMarker: 'र्', classDescription: 'Three sibilants (शर् class)' },
  { number: 14, devanagari: 'ह ल्', iast: 'ha l', letters: ['ह'], itMarker: 'ल्', classDescription: 'Final aspirate closure (completes हल् & अल्)' },
];

export interface PratyaharaPreset {
  code: string;
  iast: string;
  startLetter: string;
  endMarker: string;
  sutraSpan: [number, number];
  meaning: string;
  famousSutra: string;
}

export const PRATYAHARA_PRESETS: PratyaharaPreset[] = [
  { code: 'अच्', iast: 'ac', startLetter: 'अ', endMarker: 'च्', sutraSpan: [1, 4], meaning: 'All Vowels (अ इ उ ऋ ऌ ए ओ ऐ औ)', famousSutra: 'इको यणचि (6.1.77) — before any vowel (अच्)' },
  { code: 'हल्', iast: 'hal', startLetter: 'ह', endMarker: 'ल्', sutraSpan: [5, 14], meaning: 'All Consonants (from ह in Sutra 5 to ल् in Sutra 14)', famousSutra: 'हलन्त्यम् (1.3.3) — final consonant is an it-marker' },
  { code: 'इक्', iast: 'ik', startLetter: 'इ', endMarker: 'क्', sutraSpan: [1, 2], meaning: 'Simple non-a vowels (इ उ ऋ ऌ)', famousSutra: 'इको गुणवृद्धी (1.1.3) — इक् takes guṇa and vṛddhi' },
  { code: 'यण्', iast: 'yaṇ', startLetter: 'य', endMarker: 'ण्', sutraSpan: [5, 6], meaning: 'All 4 Semi-vowels (य व र ल)', famousSutra: 'इको यणचि (6.1.77) — इक् becomes यण् before अच्' },
  { code: 'अल्', iast: 'al', startLetter: 'अ', endMarker: 'ल्', sutraSpan: [1, 14], meaning: 'All Phonemes — the entire Sanskrit alphabet', famousSutra: 'अलोऽन्त्यस्य (1.1.52) — substitution applies to final phoneme' },
  { code: 'एङ्', iast: 'eṅ', startLetter: 'ए', endMarker: 'ङ्', sutraSpan: [3, 3], meaning: 'Guṇa vowels (ए ओ)', famousSutra: 'अदेङ् गुणः (1.1.2) — अ, ए, ओ are called Guṇa' },
  { code: 'ऐच्', iast: 'aic', startLetter: 'ऐ', endMarker: 'च्', sutraSpan: [4, 4], meaning: 'Vṛddhi diphthongs (ऐ औ)', famousSutra: 'वृद्धिरादैच् (1.1.1) — आ, ऐ, औ are called Vṛddhi' },
  { code: 'जश्', iast: 'jaś', startLetter: 'ज', endMarker: 'श्', sutraSpan: [10, 10], meaning: 'Voiced unaspirated stops (ज ब ग ड द)', famousSutra: 'झलां जशोऽन्ते (8.2.39) — word-final stops voice to जश्' },
  { code: 'झल्', iast: 'jhal', startLetter: 'झ', endMarker: 'ल्', sutraSpan: [8, 14], meaning: 'All stops + sibilants (excludes nasals & semi-vowels)', famousSutra: 'झलां जश् झशि (8.4.53) — voicing assimilation' },
  { code: 'शर्', iast: 'śar', startLetter: 'श', endMarker: 'र्', sutraSpan: [13, 13], meaning: 'All 3 Sibilants (श ष स)', famousSutra: 'खरि च (8.4.55) — devoicing before voiceless obstruents' },
];

import { DASHAGANI_VERB_CLASSES, DhatuGanaClass } from './expandedChaptersData';
export { DASHAGANI_VERB_CLASSES };
export type { DhatuGanaClass };

export interface DeclensionTableData {
  id: string;
  stem: string;
  title: string;
  subtitle: string;
  rows: { caseName: string; sg: string; du: string; pl: string }[];
}

export const DECLENSION_TABLES: DeclensionTableData[] = [
  {
    id: 'rama',
    stem: 'राम (a-stem Masculine)',
    title: 'रामः — Masculine अ-कारान्त',
    subtitle: 'Covers ~50% of all masculine nouns in Sanskrit',
    rows: [
      { caseName: '1. प्रथमा (Nominative · Subject)', sg: 'रामः', du: 'रामौ', pl: 'रामाः' },
      { caseName: '2. द्वितीया (Accusative · Object)', sg: 'रामम्', du: 'रामौ', pl: 'रामान्' },
      { caseName: '3. तृतीया (Instrumental · By/With)', sg: 'रामेण', du: 'रामाभ्याम्', pl: 'रामैः' },
      { caseName: '4. चतुर्थी (Dative · For/To)', sg: 'रामाय', du: 'रामाभ्याम्', pl: 'रामेभ्यः' },
      { caseName: '5. पञ्चमी (Ablative · From)', sg: 'रामात्', du: 'रामाभ्याम्', pl: 'रामेभ्यः' },
      { caseName: '6. षष्ठी (Genitive · Of)', sg: 'रामस्य', du: 'रामयोः', pl: 'रामाणाम्' },
      { caseName: '7. सप्तमी (Locative · In/On)', sg: 'रामे', du: 'रामयोः', pl: 'रामेषु' },
      { caseName: '8. सम्बोधन (Vocative · Address)', sg: 'हे राम!', du: 'हे रामौ!', pl: 'हे रामाः!' },
    ],
  },
  {
    id: 'nadi',
    stem: 'नदी (ī-stem Feminine)',
    title: 'नदी — Feminine ई-कारान्त ("River")',
    subtitle: 'Standard paradigm for long-ī feminine nouns (देवी, भगिनी, पुत्री)',
    rows: [
      { caseName: '1. प्रथमा (Nominative)', sg: 'नदी', du: 'नद्यौ', pl: 'नद्यः' },
      { caseName: '2. द्वितीया (Accusative)', sg: 'नदीम्', du: 'नद्यौ', pl: 'नदीः' },
      { caseName: '3. तृतीया (Instrumental)', sg: 'नद्या', du: 'नदीभ्याम्', pl: 'नदीभिः' },
      { caseName: '4. चतुर्थी (Dative)', sg: 'नद्यै', du: 'नदीभ्याम्', pl: 'नदीभ्यः' },
      { caseName: '5. पञ्चमी (Ablative)', sg: 'नद्याः', du: 'नदीभ्याम्', pl: 'नदीभ्यः' },
      { caseName: '6. षष्ठी (Genitive)', sg: 'नद्याः', du: 'नद्योः', pl: 'नदीनाम्' },
      { caseName: '7. सप्तमी (Locative)', sg: 'नद्याम्', du: 'नद्योः', pl: 'नदीषु' },
      { caseName: '8. सम्बोधन (Vocative)', sg: 'हे नदि!', du: 'हे नद्यौ!', pl: 'हे नद्यः!' },
    ],
  },
  {
    id: 'phala',
    stem: 'फल (a-stem Neuter)',
    title: 'फलम् — Neuter अ-कारान्त ("Fruit")',
    subtitle: '1st and 2nd cases are identical; Cases 3–7 follow रामः',
    rows: [
      { caseName: '1. प्रथमा (Nominative)', sg: 'फलम्', du: 'फले', pl: 'फलानि' },
      { caseName: '2. द्वितीया (Accusative)', sg: 'फलम्', du: 'फले', pl: 'फलानि' },
      { caseName: '3. तृतीया (Instrumental)', sg: 'फलेन', du: 'फलाभ्याम्', pl: 'फलैः' },
      { caseName: '4. चतुर्थी (Dative)', sg: 'फलाय', du: 'फलाभ्याम्', pl: 'फलेभ्यः' },
      { caseName: '5. पञ्चमी (Ablative)', sg: 'फलात्', du: 'फलाभ्याम्', pl: 'फलेभ्यः' },
      { caseName: '6. षष्ठी (Genitive)', sg: 'फलस्य', du: 'फलयोः', pl: 'फलानाम्' },
      { caseName: '7. सप्तमी (Locative)', sg: 'फले', du: 'फलयोः', pl: 'फलेषु' },
      { caseName: '8. सम्बोधन (Vocative)', sg: 'हे फल!', du: 'हे फले!', pl: 'हे फलानि!' },
    ],
  },
  {
    id: 'hari',
    stem: 'हरि (i-stem Masculine)',
    title: 'हरिः — Masculine इ-कारान्त',
    subtitle: 'Standard paradigm for short-i masculine stems (कवि, मुनि, ऋषि, अग्नि)',
    rows: [
      { caseName: '1. प्रथमा (Nominative)', sg: 'हरिः', du: 'हरी', pl: 'हरयः' },
      { caseName: '2. द्वितीया (Accusative)', sg: 'हरिम्', du: 'हरी', pl: 'हरीन्' },
      { caseName: '3. तृतीया (Instrumental)', sg: 'हरिणा', du: 'हरिभ्याम्', pl: 'हरिभिः' },
      { caseName: '4. चतुर्थी (Dative)', sg: 'हरये', du: 'हरिभ्याम्', pl: 'हरिभ्यः' },
      { caseName: '5. पञ्चमी (Ablative)', sg: 'हरेः', du: 'हरिभ्याम्', pl: 'हरिभ्यः' },
      { caseName: '6. षष्ठी (Genitive)', sg: 'हरेः', du: 'हर्योः', pl: 'हरीणाम्' },
      { caseName: '7. सप्तमी (Locative)', sg: 'हरौ', du: 'हर्योः', pl: 'हरिषु' },
      { caseName: '8. सम्बोधन (Vocative)', sg: 'हे हरे!', du: 'हे हरी!', pl: 'हे हरयः!' },
    ],
  },
];

export interface VerbLakaraTable {
  id: string;
  lakara: string;
  title: string;
  formula: string;
  rows: { person: string; sg: string; du: string; pl: string }[];
}

export const VERB_BHU_TABLES: VerbLakaraTable[] = [
  {
    id: 'lat',
    lakara: 'लट् (laṭ)',
    title: 'Present Indicative (वर्तमान काल)',
    formula: 'Root √भू → Guṇa भो + अ (शप्) → भव- + Primary Endings',
    rows: [
      { person: 'प्रथम पुरुष (3rd Person · He/She/They)', sg: 'भवति', du: 'भवतः', pl: 'भवन्ति' },
      { person: 'मध्यम पुरुष (2nd Person · You)', sg: 'भवसि', du: 'भवथः', pl: 'भवथ' },
      { person: 'उत्तम पुरुष (1st Person · I/We)', sg: 'भवामि', du: 'भवावः', pl: 'भवामः' },
    ],
  },
  {
    id: 'lan',
    lakara: 'लङ् (laṅ)',
    title: 'Imperfect Past (अनद्यतन भूत)',
    formula: 'अट् augment (अ-) + भव- + Secondary Endings',
    rows: [
      { person: 'प्रथम पुरुष (3rd Person)', sg: 'अभवत्', du: 'अभवताम्', pl: 'अभवन्' },
      { person: 'मध्यम पुरुष (2nd Person)', sg: 'अभवः', du: 'अभवतम्', pl: 'अभवत' },
      { person: 'उत्तम पुरुष (1st Person)', sg: 'अभवम्', du: 'अभवाव', pl: 'अभवाम' },
    ],
  },
  {
    id: 'lrt',
    lakara: 'लृट् (lṛṭ)',
    title: 'Simple Future (सामान्य भविष्यत्)',
    formula: 'Stem भवि- (सेट्) + स्य + Primary Endings',
    rows: [
      { person: 'प्रथम पुरुष (3rd Person)', sg: 'भविष्यति', du: 'भविष्यतः', pl: 'भविष्यन्ति' },
      { person: 'मध्यम पुरुष (2nd Person)', sg: 'भविष्यसि', du: 'भविष्यथः', pl: 'भविष्यथ' },
      { person: 'उत्तम पुरुष (1st Person)', sg: 'भविष्यामि', du: 'भविष्यावः', pl: 'भविष्यामः' },
    ],
  },
  {
    id: 'lot',
    lakara: 'लोट् (loṭ)',
    title: 'Imperative Mood (आज्ञा / प्रार्थना)',
    formula: 'Stem भव- + Imperative Endings',
    rows: [
      { person: 'प्रथम पुरुष (3rd Person)', sg: 'भवतु', du: 'भवताम्', pl: 'भवन्तु' },
      { person: 'मध्यम पुरुष (2nd Person)', sg: 'भव', du: 'भवतम्', pl: 'भवत' },
      { person: 'उत्तम पुरुष (1st Person)', sg: 'भवानि', du: 'भवाव', pl: 'भवाम' },
    ],
  },
  {
    id: 'vidhilin',
    lakara: 'विधिलिङ् (vidhiliṅ)',
    title: 'Optative / Potential ("Should / May")',
    formula: 'Stem भव- + ईयसुट् (-ए-) + Secondary Endings',
    rows: [
      { person: 'प्रथम पुरुष (3rd Person)', sg: 'भवेत्', du: 'भवेताम्', pl: 'भवेयुः' },
      { person: 'मध्यम पुरुष (2nd Person)', sg: 'भवेः', du: 'भवेतम्', pl: 'भवेत' },
      { person: 'उत्तम पुरुष (1st Person)', sg: 'भवेयम्', du: 'भवेव', pl: 'भवेम' },
    ],
  },
  {
    id: 'lit',
    lakara: 'लिट् (liṭ)',
    title: 'Perfect Tense (परोक्ष भूत · Reduplicated)',
    formula: 'Reduplication (द्वित्वम्) ब-भूव- + Perfect Endings',
    rows: [
      { person: 'प्रथम पुरुष (3rd Person)', sg: 'बभूव', du: 'बभूवतुः', pl: 'बभूवुः' },
      { person: 'मध्यम पुरुष (2nd Person)', sg: 'बभूविथ', du: 'बभूवथुः', pl: 'बभूव' },
      { person: 'उत्तम पुरुष (1st Person)', sg: 'बभूव', du: 'बभूविव', pl: 'बभूविम' },
    ],
  },
];
