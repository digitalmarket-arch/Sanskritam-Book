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

// ─── Study-lab data ──────────────────────────────────────────────────────────
// The labs use the app's own modules, copied verbatim into src/data/app/ by the
// importer, so their logic and data match the app's fact-checked versions.

export { VARNAMALA_PHONEMES, VARNAMALA_COUNTS, ARTICULATION_PLACES } from './varnamala';
export type { PhonemeEntry, ArticulationPlace, LetterCardMnemonic, ElementAssociation } from './varnamala';

export { MAHESHVARA_SUTRAS, FAMOUS_PRATYAHARAS, expandPratyahara } from './app/pratyahara';
export type { MaheshvaraSutra, FamousPratyahara, Pratyahara } from './app/pratyahara';
/** Former name of FAMOUS_PRATYAHARAS. */
export { FAMOUS_PRATYAHARAS as PRATYAHARA_PRESETS } from './app/pratyahara';
export type { FamousPratyahara as PratyaharaPreset } from './app/pratyahara';

export { VERB_CLASSES, PARADIGM_TABLES } from './app/labReference';
export type { VerbClass, VerbClassExample, ParadigmTable } from './app/labReference';
/** The ten verb classes (दशगणी) — the app's VERB_CLASSES. */
export { VERB_CLASSES as DASHAGANI_VERB_CLASSES } from './app/labReference';
export type { VerbClass as DhatuGanaClass } from './app/labReference';

import { PARADIGM_TABLES } from './app/labReference';
/** Noun declension tables (रामः, हरिः, नदी, मतिः, फलम्). */
export const DECLENSION_TABLES = PARADIGM_TABLES.filter((t) => t.group === 'noun');
/** √भू in six lakāras. */
export const VERB_BHU_TABLES = PARADIGM_TABLES.filter((t) => t.group === 'verb');

export {
  NAMED_METERS,
  SAMPLE_VERSES,
  scanLine,
  scanVerse,
  describeWeight,
  markFor,
} from './app/chandas';
export type { Syllable, Pada, VerseScan, Weight } from './app/chandas';
