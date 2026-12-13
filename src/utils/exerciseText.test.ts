// Tests for the text helpers that the player, the typeset book view and the PDF share.
// Run with `npm test` (node:test; Node strips the TypeScript types itself).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isSeparatorLine, memorizeMarker } from './exerciseText.ts';

test('isSeparatorLine: box-drawing rules are dividers; text and blank lines are not', () => {
  assert.equal(isSeparatorLine('══════════'), true);
  assert.equal(isSeparatorLine('  ─────  '), true);
  assert.equal(isSeparatorLine(''), false);
  assert.equal(isSeparatorLine('   '), false);
  assert.equal(isSeparatorLine('═ अ ═'), false);
});

test('memorizeMarker: an unordered item gets a bullet unless it brings its own number or bullet', () => {
  assert.equal(memorizeMarker('अ इ उ', 0), '•');
  assert.equal(memorizeMarker('1. दीर्घ: same vowel merges long', 0), '');
  assert.equal(memorizeMarker('2) second', 1), '');
  assert.equal(memorizeMarker('• लोप (lopa) = DELETE', 0), '');
  assert.equal(memorizeMarker('— a dash item', 3), '');
  // A count or a sūtra number at the start of a line is content, not a list marker.
  assert.equal(memorizeMarker('5 syllables → covers 4 sound changes.', 5), '•');
  assert.equal(memorizeMarker('1.1 अथ योगानुशासनम्', 0), '•');
});

test('memorizeMarker: an ordered (krama) item is numbered by its position', () => {
  assert.equal(memorizeMarker('अ इ उ ण्', 0, true), '1.');
  assert.equal(memorizeMarker('ऋ ऌ क्', 1, true), '2.');
});
