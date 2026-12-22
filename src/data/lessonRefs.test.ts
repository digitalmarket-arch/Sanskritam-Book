import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { GENERATED_CHAPTERS } from './generated/curriculum.ts';
import { unitsOf } from './lessonRefs.ts';

const LABS = ['PhoneticsLab', 'PaniniEngine', 'ChandasScanner', 'ParadigmExplorer'];
const source = (name: string) => fs.readFileSync(new URL(`../components/${name}.tsx`, import.meta.url), 'utf8');
const lessonIds = new Set(GENERATED_CHAPTERS.flatMap((c) => c.units.flatMap((u) => u.lessons.map((l) => l.number))));

test('unitsOf: names the units that hold the lessons', () => {
  assert.equal(unitsOf('12.1', '12.2'), 'UNIT 41');
  assert.equal(unitsOf('12.5', '12.6', '12.7'), 'UNITS 43 & 44');
  assert.equal(unitsOf('17.1'), 'UNIT 58');
  assert.throws(() => unitsOf('99.1'), /99\.1/);
});

test('the labs take unit numbers from the lessons and name only lessons that exist', () => {
  for (const lab of LABS) {
    const text = source(lab);
    assert.doesNotMatch(text, /\bUNITS? \d/iu, `${lab} prints a unit number by hand`);
    const named = [...text.matchAll(/\bLESSONS? ([\d., –&]+\d)/giu)].flatMap((m) => m[1].match(/\d+\.\d+/g) ?? []);
    for (const id of named) assert.ok(lessonIds.has(id), `${lab} names lesson ${id}, which does not exist`);
  }
});

test('the number of pratyāhāras is the one Lesson 11.18 gives', () => {
  const lesson = JSON.stringify(GENERATED_CHAPTERS.flatMap((c) => c.units.flatMap((u) => u.lessons)).find((l) => l.number === '11.18'));
  assert.match(lesson, /41 pratyāhāras/u);
  assert.match(source('PaniniEngine'), /41 of them/u);
});
