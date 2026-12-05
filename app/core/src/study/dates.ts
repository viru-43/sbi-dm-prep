/** Study dates are calendar days written "YYYY-MM-DD" (the learner's local date). */
export type DayString = string;

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 86_400_000;

/** Days since 1970-01-01 for a "YYYY-MM-DD" date. Throws on a malformed or impossible date. */
export function dayNumber(day: DayString): number {
  const match = DAY.exec(day);
  if (!match) throw new Error(`not a YYYY-MM-DD date: ${day}`);
  const [, y, m, d] = match.map(Number) as [number, number, number, number];
  const ms = Date.UTC(y, m - 1, d);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) {
    throw new Error(`not a real date: ${day}`);
  }
  return ms / MS_PER_DAY;
}

/** Whole days from `from` to `to` (negative if `to` is earlier). */
export function daysBetween(from: DayString, to: DayString): number {
  return dayNumber(to) - dayNumber(from);
}

export function addDays(day: DayString, days: number): DayString {
  return new Date((dayNumber(day) + days) * MS_PER_DAY).toISOString().slice(0, 10);
}
