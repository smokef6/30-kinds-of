import { addWeeks } from './week';

export const GOAL_MIN = 20;
export const GOAL_OPTIMUM = 30;

export type TierId = 'seedling' | 'sprout' | 'bronze' | 'gold' | 'diamond';

export type Tier = { id: TierId; emoji: string; min: number };

export const TIERS: Tier[] = [
  { id: 'seedling', emoji: '🌱', min: 0 },
  { id: 'sprout', emoji: '🌿', min: 10 },
  { id: 'bronze', emoji: '🥉', min: GOAL_MIN },
  { id: 'gold', emoji: '🥇', min: GOAL_OPTIMUM },
  { id: 'diamond', emoji: '💎', min: 40 },
];

export function tierFor(count: number): Tier {
  return [...TIERS].reverse().find((tier) => count >= tier.min) ?? TIERS[0];
}

export function nextTier(count: number): Tier | undefined {
  return TIERS.find((tier) => tier.min > count);
}

export type WeekCount = { week_start: string; count: number };

/**
 * Number of consecutive weeks (newest first) in which at least GOAL_MIN items
 * were collected. The running week only adds to the streak once it reached
 * the goal; it never breaks the streak while it is still in progress.
 */
export function goalStreak(weeks: WeekCount[], currentWeek: string): number {
  const counts = new Map(weeks.map((w) => [w.week_start, w.count]));
  let streak = (counts.get(currentWeek) ?? 0) >= GOAL_MIN ? 1 : 0;
  let week = addWeeks(currentWeek, -1);
  while ((counts.get(week) ?? 0) >= GOAL_MIN) {
    streak++;
    week = addWeeks(week, -1);
  }
  return streak;
}

export function summarize(weeks: WeekCount[], currentWeek: string) {
  const past = weeks.filter((w) => w.week_start < currentWeek);
  const best = weeks.reduce((max, w) => Math.max(max, w.count), 0);
  return {
    streak: goalStreak(weeks, currentWeek),
    bestWeek: best,
    weeksGoalReached: weeks.filter((w) => w.count >= GOAL_MIN).length,
    weeksOptimumReached: weeks.filter((w) => w.count >= GOAL_OPTIMUM).length,
    averagePastWeeks: past.length ? Math.round(past.reduce((s, w) => s + w.count, 0) / past.length) : 0,
  };
}
