// Small text helpers shared by the interactive player, the typeset book view and the PDF
// script (scripts/updatePdfCurriculum.mjs loads this file, so keep it free of imports).

/** A line made only of box-drawing rules (═══) is a divider, not content. */
export const isSeparatorLine = (line: string) => /^[\s═─━]+$/u.test(line) && line.trim().length > 0;

/** FNV-1a hash of a text's code points: the same text always gives the same seed. */
const hashText = (text: string) => {
  let hash = 0x811c9dc5;
  for (const ch of text) {
    hash ^= ch.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
};

/** Mulberry32: a small seeded random number generator with results in [0, 1). */
const seededRandom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const sameOrder = (a: string[], b: string[]) => a.length === b.length && a.every((item, i) => item === b[i]);

/**
 * Whether tiles in this order would let a learner solve the exercise without knowing it:
 * the answer itself, or (with three or more items) the answer reversed, which tapping
 * right to left solves, or rotated, which tapping from one tile onwards solves.
 */
const givesOrderAway = (tiles: string[], answer: string[]) => {
  if (sameOrder(tiles, answer)) return true;
  if (answer.length < 3) return false;
  if (sameOrder(tiles, [...answer].reverse())) return true;
  return answer.some((_, k) => k > 0 && sameOrder(tiles, [...answer.slice(k), ...answer.slice(0, k)]));
};

/**
 * Tiles for a tap-in-order exercise whose items are listed in the correct order. They are
 * shuffled with a seed taken from the items, so the player, its Reset button and the book
 * view's list with answer keys hidden all show the same order, and the shuffle is redone
 * while it gives the order away. Two items can only be swapped.
 */
export const scrambleOrderItems = (items: string[]) => {
  if (items.length < 3) return [...items].reverse();
  const random = seededRandom(hashText(items.join('\u0000')));
  for (let attempt = 0; attempt < 100; attempt++) {
    const tiles = [...items];
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
    if (!givesOrderAway(tiles, items)) return tiles;
  }
  // At least a third of all shuffles are usable, so this is not reached in practice.
  // Swapping the first two items is never the answer, its reverse or a rotation.
  return [items[1], items[0], ...items.slice(2)];
};

/**
 * A memorize item indented in the app's text continues the item above it: the Sanskrit of
 * a moral, the examples of a rule, the translation of a sūtra. It is shown indented under
 * that item, without a marker of its own.
 */
export const isIndentedItem = (item: string) => /^\s+\S/u.test(item);

/**
 * The marker in front of a memorize item ('' for none). An indented item gets none (see
 * isIndentedItem). A step of an ordered (krama) list gets its number, unless it already
 * starts with that number ("1. अ इ उ ण्"); any other item gets a bullet, unless it already
 * starts with its own number or bullet (•, ·, *, a dash, ✦ or +, followed by a space).
 */
export const memorizeMarker = (item: string, index: number, ordered?: boolean) => {
  if (isIndentedItem(item)) return '';
  if (ordered) return new RegExp(`^\\s*${index + 1}[.)]\\s`, 'u').test(item) ? '' : `${index + 1}.`;
  return /^\s*(\d+[.)]|[•·*–—✦+-])\s/u.test(item) ? '' : '•';
};

/**
 * Whether the word an exercise plays is also its answer ("Which word is 'Soul'?" → आत्मा).
 * Then the page must not print the word before the learner has answered.
 */
export const spokenWordIsAnswer = (ex: { audioPlayed?: string; options?: string[]; correctIndex?: number }) =>
  !!ex.audioPlayed && (ex.options?.[ex.correctIndex ?? -1] ?? '').split(' (')[0] === ex.audioPlayed;
