/**
 * Which days a search is sent for and offered. Grandes Tour sells about 15 months ahead, so nothing
 * is searched or linked further than two years away: on 02.12.2026 a crawler following «next day»
 * had walked to 2033, one Grandes Tour search per page.
 */

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** The last day (YYYY-MM-DD) a search is sent for: two years after `today`. */
export function lastSearchDay(today: string): string {
  const d = new Date(`${today}T12:00:00Z`);
  d.setUTCFullYear(d.getUTCFullYear() + 2);
  return d.toISOString().slice(0, 10);
}

/**
 * Days offered above the results: the week around the chosen day, the day before it and the day
 * after it — none before today, none after the last searched day.
 */
export function daysAround(date: string, today: string): { days: string[]; prev: string | null; next: string | null } {
  const last = lastSearchDay(today);
  const offered = (d: string) => (d >= today && d <= last ? d : null);
  const start = addDays(date, -3) < today ? today : addDays(date, -3);
  return {
    days: Array.from({ length: 7 }, (_, i) => addDays(start, i)).filter(offered),
    prev: offered(addDays(date, -1)),
    next: offered(addDays(date, 1)),
  };
}
