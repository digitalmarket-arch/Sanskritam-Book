import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GENERATED_CHAPTERS } from '../data/generated/curriculum.ts';
import { loadProgress, saveDone, savePlace } from './studyProgress.ts';

/** A browser's localStorage, in memory. */
const storage = (saved: Record<string, string> = {}) => {
  const items = new Map(Object.entries(saved));
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  };
};

test('a new reader starts at Lesson 1.1 with nothing done', () => {
  assert.deepEqual(loadProgress(GENERATED_CHAPTERS, storage()), {
    place: { chapterIdx: 0, unitIdx: 0, lessonIdx: 0, exerciseIdx: 0 },
    returning: false,
    done: {},
  });
});

test('a reader who comes back finds the same exercise and what was finished', () => {
  const browser = storage();
  savePlace(browser, '4.4', 2);
  saveDone(browser, { 'ex-4-4-1': true });
  const { place, returning, done } = loadProgress(GENERATED_CHAPTERS, browser);
  const lesson = GENERATED_CHAPTERS[place.chapterIdx].units[place.unitIdx].lessons[place.lessonIdx];
  assert.equal(lesson.number, '4.4');
  assert.equal(place.exerciseIdx, 2);
  assert.equal(returning, true);
  assert.deepEqual(done, { 'ex-4-4-1': true });
});

test('saved progress that no longer fits the book is left out', () => {
  const start = { chapterIdx: 0, unitIdx: 0, lessonIdx: 0, exerciseIdx: 0 };
  const gone = storage();
  savePlace(gone, '99.1', 0);
  saveDone(gone, { 'ex-1-1-1': true, 'ex-99-1-1': true });
  assert.deepEqual(loadProgress(GENERATED_CHAPTERS, gone), { place: start, returning: false, done: { 'ex-1-1-1': true } });

  const shorter = storage();
  savePlace(shorter, '1.1', 500);
  assert.equal(loadProgress(GENERATED_CHAPTERS, shorter).place.exerciseIdx, 0);

  const broken = storage({ sanskritam_place_v1: '{oops', sanskritam_done_v1: '[1' });
  assert.deepEqual(loadProgress(GENERATED_CHAPTERS, broken), { place: start, returning: false, done: {} });
});

test('a browser that blocks storage still opens the book', () => {
  const blocked = {
    getItem: () => { throw new Error('denied'); },
    setItem: () => { throw new Error('denied'); },
  };
  assert.equal(loadProgress(GENERATED_CHAPTERS, blocked).place.chapterIdx, 0);
  savePlace(blocked, '1.1', 0);
  saveDone(blocked, {});
});
