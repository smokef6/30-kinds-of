import { addWeeks, msUntilWeekEnd, weekEndInstant, weekStartOf } from './week';

describe('weekStartOf (Berlin time)', () => {
  it('returns the Monday of the running week', () => {
    expect(weekStartOf(new Date('2026-11-18T12:00:00Z'))).toBe('2026-11-16');
  });

  it('treats Sunday 23:59 Berlin (winter, UTC+1) as the old week', () => {
    expect(weekStartOf(new Date('2026-11-22T22:59:00Z'))).toBe('2026-11-16');
    expect(weekStartOf(new Date('2026-11-22T23:00:00Z'))).toBe('2026-11-23');
  });

  it('treats Sunday 23:59 Berlin (summer, UTC+2) as the old week', () => {
    expect(weekStartOf(new Date('2026-07-12T21:59:00Z'))).toBe('2026-07-06');
    expect(weekStartOf(new Date('2026-07-12T22:00:00Z'))).toBe('2026-07-13');
  });

  it('handles the DST switch weekends', () => {
    // DST starts Sunday 2026-03-29, ends Sunday 2026-10-25.
    expect(weekStartOf(new Date('2026-03-29T21:59:00Z'))).toBe('2026-03-23');
    expect(weekStartOf(new Date('2026-03-29T22:00:00Z'))).toBe('2026-03-30');
    expect(weekStartOf(new Date('2026-10-25T22:59:00Z'))).toBe('2026-10-19');
    expect(weekStartOf(new Date('2026-10-25T23:00:00Z'))).toBe('2026-10-26');
  });

  it('handles weeks spanning the new year', () => {
    expect(weekStartOf(new Date('2027-01-01T10:00:00Z'))).toBe('2026-12-28');
  });
});

describe('weekEndInstant', () => {
  it('is next Monday 00:00 Berlin time', () => {
    expect(weekEndInstant('2026-11-16').toISOString()).toBe('2026-11-22T23:00:00.000Z');
    expect(weekEndInstant('2026-07-06').toISOString()).toBe('2026-07-12T22:00:00.000Z');
    expect(weekEndInstant('2026-03-23').toISOString()).toBe('2026-03-29T22:00:00.000Z');
    expect(weekEndInstant('2026-10-19').toISOString()).toBe('2026-10-25T23:00:00.000Z');
  });

  it('gives the remaining time of the running week', () => {
    expect(msUntilWeekEnd(new Date('2026-11-22T22:00:00Z'))).toBe(60 * 60 * 1000);
  });
});

describe('addWeeks', () => {
  it('moves across months and years', () => {
    expect(addWeeks('2026-12-28', 1)).toBe('2027-01-04');
    expect(addWeeks('2026-11-02', -1)).toBe('2026-10-26');
  });
});
