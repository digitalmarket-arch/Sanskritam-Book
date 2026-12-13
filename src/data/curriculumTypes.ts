// Types for the book's curriculum. The chapters themselves are generated from the
// SanskritamApp curriculum by scripts/importFromApp.mjs (see src/data/generated/).

export type ExerciseType =
  | 'meditation'
  | 'letter_card'
  | 'info_card'
  | 'listening'
  | 'quiz'
  | 'match'
  | 'order'
  | 'memory';

export interface CurriculumExercise {
  id: string;
  type: ExerciseType;
  title: string;
  // Meditation
  durationSeconds?: number;
  sanskritPrompt?: string;
  hindiPrompt?: string;
  englishPrompt?: string;
  // Letter Card
  letter?: string;
  transliteration?: string;
  pronunciationGuide?: string;
  hindiExample?: string;
  meaning?: string;
  lore?: string;
  deity?: string;
  deityLore?: string;
  articulationPoint?: string;
  articulationDetail?: string;
  exampleWords?: { sanskrit: string; translit: string; meaning: string }[];
  // Info Card (audioSample is also used by order exercises that have a recitation)
  infoTitle?: string;
  infoLines?: string[];
  audioSample?: string;
  // Listening (Shruti) & Quiz & Memory
  preText?: string;
  audioPlayed?: string;
  revealText?: string;
  memorizeTitle?: string;
  /** Lines to memorize. A line with leading spaces belongs to the item above it. */
  memorizeItems?: string[];
  /** Show memorizeItems as a numbered sequence (krama). */
  memorizeOrdered?: boolean;
  memorizeSeconds?: number;
  question?: string;
  options?: string[];
  correctIndex?: number;
  // Match the pairs
  matchPrompt?: string;
  pairs?: { left: string; right: string }[];
  // Tap in Order / Sequence Recital (orderItems are listed in the correct order)
  orderPrompt?: string;
  orderItems?: string[];
}

export interface CurriculumLesson {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  exercises: CurriculumExercise[];
}

export interface CurriculumUnit {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  /** Page of Sanskritam-Curriculum.pdf where the unit starts (from the PDF page index). */
  pageStart: number;
  lessons: CurriculumLesson[];
}

export interface CurriculumChapter {
  id: string;
  number: number;
  title: string;
  sanskritTitle: string;
  subtitle: string;
  units: CurriculumUnit[];
}

/** A unit as imported from the app, before PDF page numbers are attached. */
export type SourceUnit = Omit<CurriculumUnit, 'pageStart'>;

/** A chapter as imported from the app, before PDF page numbers are attached. */
export interface SourceChapter extends Omit<CurriculumChapter, 'units'> {
  units: SourceUnit[];
}
