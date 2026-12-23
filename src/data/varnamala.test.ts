// Tests for the Phonetics Lab's data: what the course teaches about each sound.
// Run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { VARNAMALA_PHONEMES } from './varnamala.ts';

const sound = (devanagari: string) => {
  const entry = VARNAMALA_PHONEMES.find((p) => p.devanagari === devanagari);
  assert.ok(entry, devanagari);
  return entry;
};

test('the semivowels carry the element Lesson 2.6 pairs them with, read from its match exercise', () => {
  const expected: Record<string, string> = {
    'य': 'Air / वायु 🌬️',
    'र': 'Fire / अग्नि 🔥',
    'ल': 'Earth / पृथ्वी 🌍',
    'व': 'Water / जल 💧',
  };
  for (const [letter, element] of Object.entries(expected)) {
    assert.deepEqual(sound(letter).element, { lesson: '2.6', prompt: 'Semi-vowels = Elements', element });
  }
  // ल and व have no letter card: the element is all the course associates with them.
  assert.equal(sound('ल').card, undefined);
  assert.equal(sound('व').card, undefined);
});

test('only the semivowels get an element, and only sounds with a letter card get a mnemonic', () => {
  assert.deepEqual(VARNAMALA_PHONEMES.filter((p) => p.element).map((p) => p.devanagari), ['य', 'र', 'ल', 'व']);
  assert.equal(VARNAMALA_PHONEMES.filter((p) => p.card).length, 25);
  // e.g. ग and अं: neither a letter card nor an element (Lesson 1.8's अं → "Nasal m sound" is phonetics).
  for (const letter of ['ग', 'अं', 'ॠ']) {
    assert.equal(sound(letter).card, undefined, letter);
    assert.equal(sound(letter).element, undefined, letter);
  }
});

test('example words are spelled with the sound they illustrate, in IAST', () => {
  assert.deepEqual(sound('ऌ').examples, ['कॢप्त (kḷpta) — arranged, fixed']); // the vowel sign ॢ, not ल + ृ
  assert.ok(sound('ग').examples.includes('गृह (Gṛha) — House'));
});
