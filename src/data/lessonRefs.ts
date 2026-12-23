import { GENERATED_CHAPTERS } from './generated/curriculum.ts';

/**
 * The unit or units that hold these lessons, as a heading: "UNIT 41", "UNITS 43 & 44".
 * Read from the curriculum, so a renumbered unit cannot leave an old number on a page.
 */
export function unitsOf(...lessons: string[]): string {
  const units = new Set<number>();
  for (const id of lessons) {
    const unit = GENERATED_CHAPTERS.flatMap((c) => c.units).find((u) => u.lessons.some((l) => l.number === id));
    if (!unit) throw new Error(`No lesson ${id} in the curriculum`);
    units.add(unit.number);
  }
  return `UNIT${units.size > 1 ? 'S' : ''} ${[...units].join(' & ')}`;
}
