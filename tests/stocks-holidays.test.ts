import { describe, expect, it } from 'vitest';
import { readdirSync } from 'node:fs';
import { HORIZON_SESSIONS, nyseHolidays, plannedWindow, projectSessions } from '../scripts/lib/portfolio.mjs';
import { cardFollow } from '@/lib/picks';
import type { StockRecapRow } from '@/types';

/**
 * 2026-11-30: cards projected their sell day over plain weekdays, so every hold spanning Thanksgiving
 * printed a sell day one session early (ASH: "sell at the close Thu, Nov 26", a day the market was shut).
 */
describe('NYSE holidays in the projected calendar', () => {
  it('match the exchange calendar for 2025–2027', () => {
    expect([...nyseHolidays(2025)]).toEqual(['2025-01-01', '2025-01-20', '2025-02-17', '2025-04-18', '2025-05-26', '2025-06-19', '2025-07-04', '2025-09-01', '2025-11-27', '2025-12-25']);
    expect([...nyseHolidays(2026)]).toEqual(['2026-01-01', '2026-01-19', '2026-02-16', '2026-04-03', '2026-05-25', '2026-06-19', '2026-07-03', '2026-09-07', '2026-11-26', '2026-12-25']);
    expect([...nyseHolidays(2027)]).toEqual(['2027-01-01', '2027-01-18', '2027-02-15', '2027-03-26', '2027-05-31', '2027-06-18', '2027-07-05', '2027-09-06', '2027-11-25', '2027-12-24']);
  });

  it('New Year on a Saturday is not moved to the Friday before (2028, 2033)', () => {
    expect(nyseHolidays(2028).has('2027-12-31')).toBe(false);
    expect([...nyseHolidays(2028)].some((d) => d.startsWith('2028-01-0'))).toBe(false);
    expect(nyseHolidays(2033).has('2032-12-31')).toBe(false);
  });

  it('agree with every day the market really traded or closed in the cached price history', () => {
    const traded = new Set(readdirSync('state/bars').flatMap((y) => readdirSync(`state/bars/${y}`).map((f) => f.slice(0, 10))));
    const days = [...traded].sort();
    const unpredicted: string[] = [];
    const tradedOnHoliday: string[] = [];
    for (let t = Date.parse(`${days[0]}T00:00:00Z`); t <= Date.parse(`${days[days.length - 1]}T00:00:00Z`); t += 86_400_000) {
      const d = new Date(t);
      if (d.getUTCDay() === 0 || d.getUTCDay() === 6) continue;
      const s = d.toISOString().slice(0, 10);
      const holiday = nyseHolidays(d.getUTCFullYear()).has(s);
      if (!traded.has(s) && !holiday) unpredicted.push(s);
      if (traded.has(s) && holiday) tradedOnHoliday.push(s);
    }
    expect(tradedOnHoliday).toEqual([]);
    // The one closure no rule can know: the national day of mourning for President Carter.
    expect(unpredicted).toEqual(['2025-01-09']);
  });

  it('skips Thanksgiving and Christmas when projecting', () => {
    expect(projectSessions(['2026-11-25'], 3)).toEqual(['2026-11-27', '2026-11-30', '2026-12-01']);
    expect(projectSessions(['2026-12-23'], 3)).toEqual(['2026-12-24', '2026-12-28', '2026-12-29']);
  });

  it("plans today's ASH card to the real 21st session, Tue Dec 29, not Mon Dec 28", () => {
    // The real calendar as the build saw it this morning: last bar Fri Nov 27.
    const calendar = ['2026-11-23', '2026-11-24', '2026-11-25', '2026-11-27'];
    const { entry, exit } = plannedWindow(calendar, '2026-11-30T10:41:15.232Z', HORIZON_SESSIONS);
    expect(entry).toBe('2026-11-30');
    expect(exit).toBe('2026-12-29');
  });
});

describe('the track record states the real sell day', () => {
  const base = { date: '2026-11-02', ticker: 'UNFI', publishedAt: '2026-11-02T10:00:00.000Z', cardBuy: '2026-11-02', cardSell: '2026-11-30', entryDate: '2026-11-02' } as StockRecapRow;

  it('for an open pick whose card missed Thanksgiving', () => {
    expect(cardFollow({ ...base, status: 'open', sellDay: '2026-12-01' })).toEqual({ kind: 'moved', soldOn: '2026-12-01' });
  });
  it('for a pick not bought yet whose card missed Christmas', () => {
    expect(cardFollow({ ...base, status: 'not-entered', entryDate: null, cardSell: '2026-12-28', sellDay: '2026-12-29' })).toEqual({ kind: 'moved', soldOn: '2026-12-29' });
  });
  it("for a card published on Thanksgiving morning, whose buy day was a closed day (EOG, 26 Nov)", () => {
    const eog = { date: '2026-11-26', ticker: 'EOG', publishedAt: '2026-11-26T10:05:27.722Z', cardBuy: '2026-11-26', cardSell: '2026-12-24', sellDay: '2026-12-28', status: 'complete', entryDate: '2026-11-27', valueDate: '2026-12-28' } as StockRecapRow;
    expect(cardFollow(eog)).toEqual({ kind: 'moved', boughtOn: '2026-11-27', soldOn: '2026-12-28' });
  });
  it('every combination: later real days are always explained, earlier ones always alarm', () => {
    // Published before its buy-day open; real buy and sell each early, as printed, or late.
    const days = { early: ['2026-11-25', '2026-12-23'], same: ['2026-11-26', '2026-12-24'], late: ['2026-11-27', '2026-12-28'] } as const;
    const shifts = ['early', 'same', 'late'] as const;
    for (const b of shifts)
      for (const s of shifts)
        for (const status of ['complete', 'open'] as const) {
          const row = { date: '2026-11-26', ticker: 'X', publishedAt: '2026-11-26T10:00:00.000Z', cardBuy: '2026-11-26', cardSell: '2026-12-24', status, entryDate: days[b][0], valueDate: status === 'complete' ? days[s][1] : '2026-12-01', sellDay: days[s][1] } as StockRecapRow;
          const kind = cardFollow(row).kind;
          const expected = b === 'early' || s === 'early' ? 'differs' : b === 'same' && s === 'same' ? 'exact' : 'moved';
          expect(`${b}/${s}/${status}: ${kind}`).toBe(`${b}/${s}/${status}: ${expected}`);
        }
  });
  it('and stays quiet when the card had it right', () => {
    expect(cardFollow({ ...base, status: 'open', sellDay: '2026-11-30' })).toEqual({ kind: 'exact' });
    expect(cardFollow({ ...base, status: 'open' })).toEqual({ kind: 'exact' });
  });
});
