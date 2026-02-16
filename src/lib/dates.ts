/** Add days to a date, returning a new Date. */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/** Get the ISO week number for a date (1-52). */
export function weekOfYear(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

/** Format a date as "Mon DD" (e.g. "Apr 15"). */
export function formatShortDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** Calculate a planting date from a frost date + offset. Returns null if offset is null. */
export function plantingDate(frostDate: Date, offset: number | null): Date | null {
  if (offset === null) return null;
  return addDays(frostDate, offset);
}
