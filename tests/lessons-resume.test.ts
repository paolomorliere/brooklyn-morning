import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { LESSON_REPLAY, LESSON_RESUME, lessonForDate, shiftYMD, weekdayIndex, type LessonPack } from '@/lib/lessons';

/**
 * 2026-12-29: the eight packs ran out on 13 December, so 14–27 December cycled through weeks 1 and 2 as
 * Review. Weeks 9–16 were written and start on Monday 28 December, so Paolo can catch up on that Monday.
 * Runs against the published packs, as the replay tests do.
 */
const index = JSON.parse(readFileSync('public/data/lessons/lessons.index.json', 'utf8')) as { weeks: { file: string }[] };
const packs = index.weeks.map((w) => JSON.parse(readFileSync(`public/data/lessons/${w.file}`, 'utf8'))) as LessonPack[];
const START = '2026-09-21';
const on = (ymd: string) => lessonForDate(START, packs, ymd);

describe('new lessons from Monday 28 December 2026', () => {
  it('is a whole number of weeks and starts on a Monday', () => {
    expect(LESSON_RESUME.offsetDays % 7).toBe(0);
    expect(weekdayIndex(LESSON_RESUME.from)).toBe(0);
    expect(LESSON_RESUME.from).toBe('2026-12-28');
  });

  it('puts week 9, day 1 on Monday 28 December, and day 2 on Tuesday 29th', () => {
    const mon = on('2026-12-28');
    expect(mon.packWeek).toBe(9);
    expect(mon.dayIndex).toBe(0);
    expect(mon.isReview).toBe(false);
    expect(mon.lesson?.title).toBe('The income statement: from revenue to profit');
    expect(mon.weekStart).toBe('2026-12-28');
    // New material, never shown on another date: no "Catching up: this is the lesson from …" line.
    expect(mon.replayOf).toBeUndefined();
    expect(on('2026-12-29').lesson?.id).toBe('week-09-d2');
  });

  it('serves week 9’s own quiz on Sunday 3 January, and week 10 from Monday 4 January', () => {
    const sun = on('2027-01-03');
    expect(sun.dayIndex).toBe(6);
    expect(sun.quiz).toHaveLength(20);
    expect(sun.quiz).toEqual(packs.find((p) => p.week === 9)!.quiz);
    expect(on('2027-01-04').packWeek).toBe(10);
  });

  it('gives a new lesson every day through Sunday 21 February, then says so before running out', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 56; i++) {
      const t = on(shiftYMD('2026-12-28', i));
      expect(t.isReview).toBe(false);
      expect(t.lesson).not.toBeNull();
      expect(seen.has(t.lesson!.id)).toBe(false);
      seen.add(t.lesson!.id);
    }
    expect(on('2027-02-15').packWeek).toBe(16);
    expect(on('2027-02-15').lastNewWeek).toBe(true);
    expect(on('2027-02-08').lastNewWeek).toBe(false);
    expect(on('2027-02-22').isReview).toBe(true);
  });

  it('leaves every date before 28 December exactly as it was, Review weeks included', () => {
    for (const ymd of ['2026-11-09', '2026-11-15', '2026-12-07', '2026-12-14', '2026-12-21', '2026-12-27']) {
      expect(on(ymd)).toEqual({ ...lessonForDate(START, packs.filter((p) => p.week <= 8), ymd, LESSON_REPLAY), lastNewWeek: on(ymd).lastNewWeek });
    }
    expect(on('2026-12-27').isReview).toBe(true);
    expect(on('2026-12-27').replayOf).toBe('2026-11-29');
  });
});
