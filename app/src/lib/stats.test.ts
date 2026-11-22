import { goalStreak, tierFor } from './stats';

describe('goalStreak', () => {
  const current = '2026-11-16';

  it('counts consecutive past weeks with at least 20 varieties', () => {
    const weeks = [
      { week_start: '2026-11-16', count: 5 },
      { week_start: '2026-11-09', count: 22 },
      { week_start: '2026-11-02', count: 31 },
      { week_start: '2026-10-26', count: 12 },
      { week_start: '2026-10-19', count: 25 },
    ];
    expect(goalStreak(weeks, current)).toBe(2);
  });

  it('includes the running week once it reached the goal', () => {
    expect(
      goalStreak(
        [
          { week_start: '2026-11-16', count: 20 },
          { week_start: '2026-11-09', count: 20 },
        ],
        current,
      ),
    ).toBe(2);
  });

  it('is broken by a missing week', () => {
    expect(goalStreak([{ week_start: '2026-11-02', count: 30 }], current)).toBe(0);
  });
});

describe('tierFor', () => {
  it('maps counts to tiers', () => {
    expect(tierFor(0).id).toBe('seedling');
    expect(tierFor(19).id).toBe('sprout');
    expect(tierFor(20).id).toBe('bronze');
    expect(tierFor(30).id).toBe('gold');
    expect(tierFor(45).id).toBe('diamond');
  });
});
