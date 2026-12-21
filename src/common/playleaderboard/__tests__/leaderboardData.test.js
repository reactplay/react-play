import { getMonthRange, getTopPlayCreatorOfTheMonth, getTopPlayCreators } from '../leaderboardData';

const play = (slug, displayName, created_at) => ({
  slug,
  created_at,
  user: { displayName, avatarUrl: `https://avatars.example/${displayName}.png` }
});

const plays = [
  play('quiz', 'Ana', '2026-12-02T10:00:00Z'),
  play('timer', 'Ana', '2026-12-05T10:00:00Z'),
  play('notes', 'Ana', '2026-12-08T10:00:00Z'),
  play('clock', 'Ben', '2026-12-20T10:00:00Z'),
  play('draft', 'Cara', '2026-12-21T10:00:00Z')
];
const published = ['quiz', 'timer', 'notes', 'clock'];

describe('getTopPlayCreatorOfTheMonth', () => {
  it('picks the creator with the most plays, not the one with the latest play', () => {
    expect(getTopPlayCreatorOfTheMonth(plays, published)).toEqual({
      displayName: 'Ana',
      avatarUrl: 'https://avatars.example/Ana.png',
      count: 3,
      created_at: '2026-12-08T10:00:00Z'
    });
  });

  it('breaks a tie with the most recent play', () => {
    const tied = [
      play('quiz', 'Ana', '2026-12-02T10:00:00Z'),
      play('clock', 'Ben', '2026-12-20T10:00:00Z')
    ];
    expect(getTopPlayCreatorOfTheMonth(tied, ['quiz', 'clock']).displayName).toBe('Ben');
  });

  it('returns undefined when no play is published', () => {
    expect(getTopPlayCreatorOfTheMonth(plays, [])).toBeUndefined();
  });
});

describe('getTopPlayCreators', () => {
  it('counts only the published plays and sorts by count', () => {
    expect(getTopPlayCreators(plays, published).map((c) => [c.displayName, c.count])).toEqual([
      ['Ana', 3],
      ['Ben', 1]
    ]);
  });

  it('returns at most `limit` creators', () => {
    expect(getTopPlayCreators(plays, published, 1)).toHaveLength(1);
  });
});

describe('getMonthRange', () => {
  it('ends on the first day of the next month, so the last day is included', () => {
    expect(getMonthRange(new Date(2026, 11, 14))).toEqual({ from: '2026-12-01', to: '2027-01-01' });
    expect(getMonthRange(new Date(2026, 1, 28))).toEqual({ from: '2026-02-01', to: '2026-03-01' });
  });
});
