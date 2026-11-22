/**
 * Week logic for the challenge. A week runs Monday 00:00 to Sunday 24:00
 * Berlin local time (CET = UTC+1, CEST = UTC+2). Implemented without Intl
 * time zone support so it behaves identically on every JS engine.
 * The server uses the same definition (see supabase/migrations).
 */

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

/** UTC timestamp of the last Sunday of the given month (0-based) at 01:00 UTC. */
function lastSundayAt1Utc(year: number, month: number): number {
  const lastDay = new Date(Date.UTC(year, month + 1, 0));
  const sunday = lastDay.getUTCDate() - lastDay.getUTCDay();
  return Date.UTC(year, month, sunday, 1);
}

/** Offset of Berlin local time to UTC in milliseconds at the given instant. */
export function berlinOffsetMs(instant: Date): number {
  const t = instant.getTime();
  const year = instant.getUTCFullYear();
  const dstStart = lastSundayAt1Utc(year, 2);
  const dstEnd = lastSundayAt1Utc(year, 9);
  return t >= dstStart && t < dstEnd ? 2 * HOUR : HOUR;
}

function toIsoDate(utcMidnight: number): string {
  return new Date(utcMidnight).toISOString().slice(0, 10);
}

function parseIsoDate(isoDate: string): number {
  const [y, m, d] = isoDate.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

/** Monday (YYYY-MM-DD) of the Berlin week containing the given instant. */
export function weekStartOf(instant: Date = new Date()): string {
  const local = new Date(instant.getTime() + berlinOffsetMs(instant));
  const mondayIndex = (local.getUTCDay() + 6) % 7;
  const localMidnight = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  return toIsoDate(localMidnight - mondayIndex * DAY);
}

export function addWeeks(weekStart: string, weeks: number): string {
  return toIsoDate(parseIsoDate(weekStart) + weeks * 7 * DAY);
}

/** The instant at which the given week ends (next Monday 00:00 Berlin time). */
export function weekEndInstant(weekStart: string): Date {
  const nextMondayUtcMidnight = parseIsoDate(addWeeks(weekStart, 1));
  // DST switches happen Sunday 01:00 UTC, so the offset two hours before
  // midnight is the one valid at midnight.
  const offset = berlinOffsetMs(new Date(nextMondayUtcMidnight - 2 * HOUR));
  return new Date(nextMondayUtcMidnight - offset);
}

export function msUntilWeekEnd(now: Date = new Date()): number {
  return Math.max(0, weekEndInstant(weekStartOf(now)).getTime() - now.getTime());
}

export function splitDuration(ms: number) {
  const totalMinutes = Math.floor(ms / 60000);
  return {
    days: Math.floor(totalMinutes / (24 * 60)),
    hours: Math.floor((totalMinutes % (24 * 60)) / 60),
    minutes: totalMinutes % 60,
  };
}

/** "16.11. – 22.11." style label of a week. */
export function weekLabel(weekStart: string, locale: 'de' | 'en'): string {
  const start = new Date(parseIsoDate(weekStart));
  const end = new Date(parseIsoDate(weekStart) + 6 * DAY);
  const fmt = (d: Date) => {
    const day = d.getUTCDate();
    const month = d.getUTCMonth() + 1;
    return locale === 'de' ? `${day}.${month}.` : `${month}/${day}`;
  };
  return `${fmt(start)} – ${fmt(end)}`;
}
