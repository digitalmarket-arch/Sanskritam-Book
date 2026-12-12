// Small text helpers shared by the interactive player and the typeset book view.

/** A line made only of box-drawing rules (═══) is a divider, not content. */
export const isSeparatorLine = (line: string) => /^[\s═─━]+$/u.test(line) && line.trim().length > 0;

/**
 * Tiles for a tap-in-order exercise, in a fixed order that is not the answer:
 * alphabetical, or reversed when alphabetical happens to be the answer.
 */
export const scrambleOrderItems = (items: string[]) => {
  const sorted = [...items].sort((a, b) => a.localeCompare(b));
  return sorted.every((item, i) => item === items[i]) ? [...items].reverse() : sorted;
};

/** Bullet for a memorize item, unless it already starts with its own number or bullet. */
export const memorizeMarker = (item: string, index: number, ordered?: boolean) =>
  ordered ? `${index + 1}.` : /^\s*(\d+[.)]|[•·*–—-])\s/u.test(item) ? '' : '•';
