// Tests for the text helpers that the player, the typeset book view and the PDF share.
// Run with `npm test` (node:test; Node strips the TypeScript types itself).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isIndentedItem, isSeparatorLine, memorizeMarker, scrambleOrderItems, spokenWordIsAnswer } from './exerciseText.ts';
import { GENERATED_CHAPTERS } from '../data/generated/curriculum.ts';

const bookExercises = GENERATED_CHAPTERS.flatMap((c) => c.units.flatMap((u) => u.lessons.flatMap((l) => l.exercises)));

/** The answer rotated to start at each item (rotation 0 is the answer itself). */
const rotations = (items: string[]) => items.map((_, k) => [...items.slice(k), ...items.slice(0, k)]);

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

/** A memory-list line as the player, the book view and the PDF print it. */
const rendered = (item: string, index: number, ordered?: boolean) => {
  const marker = memorizeMarker(item, index, ordered);
  return marker ? `${marker} ${item}` : item;
};

test('memorizeMarker: an item that brings its own ✦ or + bullet gets no second one', () => {
  assert.equal(rendered('✦ All sounds, all sandhi, all cases', 0), '✦ All sounds, all sandhi, all cases');
  assert.equal(rendered('+ AVYAYA = indeclinables', 3), '+ AVYAYA = indeclinables');
  // Only as a marker: followed by a space, at the start of the line.
  assert.equal(rendered('+5 XP for each lesson', 0), '• +5 XP for each lesson');
  assert.equal(rendered('A + B', 0), '• A + B');
});

test('memorizeMarker: no unordered memory list in the book shows two markers on a line', () => {
  const lists = bookExercises.filter((ex) => ex.type === 'memory' && !ex.memorizeOrdered);
  assert.ok(lists.length > 0);
  for (const ex of lists) {
    (ex.memorizeItems ?? []).forEach((item, i) => {
      assert.doesNotMatch(rendered(item, i), /^• [•·*–—✦+-]\s/u, `${ex.id}: ${item}`);
    });
  }
  const goal = bookExercises.find((ex) => ex.id === 'ex-12-9-8');
  assert.ok(goal?.memorizeItems?.some((item) => item.startsWith('✦ ')), 'ex-12-9-8 still has its ✦ items');
});

test('memorizeMarker: an ordered (krama) item is numbered by its position', () => {
  assert.equal(memorizeMarker('अ इ उ ण्', 0, true), '1.');
  assert.equal(memorizeMarker('ऋ ऌ क्', 1, true), '2.');
});

test('memorizeMarker: an ordered item that starts with its own position is not numbered again', () => {
  assert.equal(rendered('1. अ इ उ ण्', 0, true), '1. अ इ उ ण्');
  assert.equal(rendered('2. ऋ ऌ क्', 1, true), '2. ऋ ऌ क्');
  assert.equal(rendered('10) दशमी', 9, true), '10) दशमी');
  // Any other leading number is part of the item.
  assert.equal(rendered('2. ऋ ऌ क्', 0, true), '1. 2. ऋ ऌ क्');
  assert.equal(rendered('10. दशमी', 0, true), '1. 10. दशमी');
  assert.equal(rendered('1 भू — शप् (-अ-)', 0, true), '1. 1 भू — शप् (-अ-)');
});

test('memorizeMarker: no krama list in the book is numbered twice', () => {
  const krama = bookExercises.filter((ex) => ex.type === 'memory' && ex.memorizeOrdered);
  assert.ok(krama.length > 0);
  for (const ex of krama) {
    (ex.memorizeItems ?? []).forEach((item, i) => {
      const line = rendered(item, i, true);
      assert.ok(line.startsWith(`${i + 1}.`) || line.startsWith(`${i + 1})`), `${ex.id}: ${line}`);
      assert.doesNotMatch(line, /^\s*\d+[.)]\s+\d+[.)]\s/u, ex.id);
    });
  }
  const sutras = bookExercises.find((ex) => ex.id === 'ex-11-1-4');
  assert.deepEqual(sutras?.memorizeItems?.map((item, i) => rendered(item, i, true)), ['1. अ इ उ ण्', '2. ऋ ऌ क्', '3. ए ओ ङ्', '4. ऐ औ च्']);
});

test('isIndentedItem: a line with leading spaces continues the item above it', () => {
  assert.equal(isIndentedItem('   संघे शक्तिः'), true);
  assert.equal(isIndentedItem('  → अदर्शनं लोपः'), true);
  assert.equal(isIndentedItem('\t"Now, the teaching of yoga."'), true);
  assert.equal(isIndentedItem('🦉 Unity is strength'), false);
  assert.equal(isIndentedItem('1. दीर्घ: same vowel merges long'), false);
  assert.equal(isIndentedItem('   '), false);
  assert.equal(isIndentedItem(''), false);
});

test('memorizeMarker: an indented item gets no marker of its own', () => {
  assert.equal(memorizeMarker('   अ+अ=आ, इ+इ=ई, उ+उ=ऊ', 1), '');
  assert.equal(memorizeMarker('  → अदर्शनं लोपः', 1), '');
  assert.equal(memorizeMarker('   = Intellectual journey', 1), '');
  assert.equal(memorizeMarker('   संघे शक्तिः', 1, true), '');
});

test('memory lists keep the app\'s indentation: each indented line sits under an item', () => {
  const indented = new Set(bookExercises.filter((ex) => ex.memorizeItems?.some(isIndentedItem)).map((ex) => ex.id));
  for (const id of ['ex-4-5-5', 'ex-8-1-5', 'ex-11-15-7', 'ex-11-26-9', 'ex-12-8-7', 'ex-14-3-6']) {
    assert.ok(indented.has(id), `${id} lost its indented lines`);
  }
  for (const ex of bookExercises) {
    assert.ok(!isIndentedItem(ex.memorizeItems?.[0] ?? ''), `${ex.id} starts with an indented line`);
  }
  // Lesson 8.1 Ex.5: three morals, each with its Sanskrit line and the meaning under it.
  const morals = bookExercises.find((ex) => ex.id === 'ex-8-1-5')?.memorizeItems ?? [];
  assert.deepEqual(morals.map((item, i) => [memorizeMarker(item, i), item.trim()]), [
    ['•', '🦉 Unity is strength (the doves fly off with the hunter\'s net)'],
    ['', 'जालमादाय गच्छन्ति संहताः पक्षिणः'], ['', '= United, the birds go, carrying the net'],
    ['•', '🐢 Heed well-wishing friends (the tortoise who fell)'],
    ['', 'सुहृदां हितकामानां न करोतीह यो वचः …'],
    ['', '= Whoever does not heed the words of friends who wish him well (falls like the tortoise)'],
    ['•', '🤔 Think before you act (the loyal mongoose)'],
    ['', 'अपरीक्ष्य न कर्तव्यम्'], ['', '= Do not act without examining'],
  ]);
});

test('scrambleOrderItems: the same tiles, never the answer, its reverse or a rotation of it', () => {
  const answer = ['अ (a)', 'आ (aa)', 'इ (i)', 'ई (ee)'];
  const tiles = scrambleOrderItems(answer);
  assert.deepEqual([...tiles].sort(), [...answer].sort());
  for (const order of [...rotations(answer), [...answer].reverse()]) assert.notDeepEqual(tiles, order);
});

test('scrambleOrderItems: the same items always give the same tiles, and the input is not changed', () => {
  const answer = ['क-वर्ग', 'च-वर्ग', 'ट-वर्ग', 'त-वर्ग', 'प-वर्ग'];
  const copy = [...answer];
  assert.deepEqual(scrambleOrderItems(answer), scrambleOrderItems(copy));
  assert.deepEqual(answer, copy);
});

test('scrambleOrderItems: three items leave the two orders that are neither reversed nor rotated', () => {
  for (const answer of [['a', 'b', 'c'], ['असतो मा सद्गमय', 'तमसो मा ज्योतिर्गमय', 'मृत्योर्मा अमृतं गमय']]) {
    const positions = scrambleOrderItems(answer).map((t) => answer.indexOf(t) + 1).join(',');
    assert.ok(positions === '1,3,2' || positions === '2,1,3', positions);
  }
});

test('scrambleOrderItems: two items can only be swapped, and one stays put', () => {
  assert.deepEqual(scrambleOrderItems(['a', 'b']), ['b', 'a']);
  assert.deepEqual(scrambleOrderItems(['a']), ['a']);
  assert.deepEqual(scrambleOrderItems([]), []);
});

test('scrambleOrderItems: no tap-in-order exercise in the book is solved by tapping straight across', () => {
  const orderExercises = bookExercises.filter((ex) => ex.type === 'order');
  assert.ok(orderExercises.length > 0);
  for (const ex of orderExercises) {
    const answer = ex.orderItems ?? [];
    const tiles = scrambleOrderItems(answer);
    assert.deepEqual([...tiles].sort(), [...answer].sort(), ex.id);
    assert.notDeepEqual(tiles, answer, `${ex.id}: left to right`);
    assert.notDeepEqual([...tiles].reverse(), answer, `${ex.id}: right to left`);
    if (answer.length >= 3) {
      for (const order of rotations(answer)) assert.notDeepEqual(tiles, order, `${ex.id}: a rotation`);
    }
  }
});

test('spokenWordIsAnswer: a listen-and-choose exercise does not print the word it asks for', () => {
  const hidden = bookExercises.filter(spokenWordIsAnswer).map((ex) => ex.id);
  assert.deepEqual(hidden, ['ex-1-2-4', 'ex-3-1-4', 'ex-3-5-4']);
  // अ is only the topic of these two; the answers are विष्णु and the throat.
  for (const id of ['ex-1-1-3', 'ex-1-1-4']) {
    assert.equal(spokenWordIsAnswer(bookExercises.find((ex) => ex.id === id)!), false);
  }
});
