// The reader's place in the book and the exercises they finished, kept in this browser only.
import type { SourceChapter } from '../data/curriculumTypes.ts';

const PLACE_KEY = 'sanskritam_place_v1';
const DONE_KEY = 'sanskritam_done_v1';

/** The two localStorage calls used here. */
export type BrowserStorage = Pick<Storage, 'getItem' | 'setItem'>;

/** This browser's storage; one that forgets everything when the browser blocks it. */
export function browserStorage(): BrowserStorage {
  try {
    return window.localStorage;
  } catch {
    return { getItem: () => null, setItem: () => {} };
  }
}

export interface Place {
  chapterIdx: number;
  unitIdx: number;
  lessonIdx: number;
  exerciseIdx: number;
}

export interface Progress {
  place: Place;
  /** Whether the reader has been here before and their place was found. */
  returning: boolean;
  /** Ids of finished exercises. */
  done: Record<string, boolean>;
}

/** A saved object, or null when there is none, it is broken, or the browser blocks storage. */
function read(storage: BrowserStorage, key: string): Record<string, unknown> | null {
  try {
    const value: unknown = JSON.parse(storage.getItem(key) ?? 'null');
    return value !== null && typeof value === 'object' ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function write(storage: BrowserStorage, key: string, value: unknown): void {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // A private window or a full disk: the book works without saving.
  }
}

export const savePlace = (storage: BrowserStorage, lesson: string, exerciseIdx: number) =>
  write(storage, PLACE_KEY, { lesson, exerciseIdx });

export const saveDone = (storage: BrowserStorage, done: Record<string, boolean>) => write(storage, DONE_KEY, done);

/** The saved place and finished exercises that still exist in the book; Lesson 1.1 for a new reader. */
export function loadProgress(chapters: Pick<SourceChapter, 'units'>[], storage: BrowserStorage): Progress {
  const saved = read(storage, PLACE_KEY);
  const finished = read(storage, DONE_KEY) ?? {};
  let place: Place | null = null;
  const done: Record<string, boolean> = {};
  chapters.forEach((chapter, chapterIdx) =>
    chapter.units.forEach((unit, unitIdx) =>
      unit.lessons.forEach((lesson, lessonIdx) => {
        if (lesson.number === saved?.lesson) {
          const exerciseIdx = lesson.exercises[Number(saved.exerciseIdx)] ? Number(saved.exerciseIdx) : 0;
          place = { chapterIdx, unitIdx, lessonIdx, exerciseIdx };
        }
        for (const { id } of lesson.exercises) if (finished[id] === true) done[id] = true;
      })
    )
  );
  return { place: place ?? { chapterIdx: 0, unitIdx: 0, lessonIdx: 0, exerciseIdx: 0 }, returning: place !== null, done };
}
