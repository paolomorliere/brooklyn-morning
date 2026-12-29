// NYSE full-day holidays from the exchange's published rules. Pure and dependency-free, because both
// the stock build (projecting future sessions) and the app (explaining a card whose printed dates
// missed a closure) use it.

const ymd = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
/** The `k`-th given weekday (0 = Sunday) of a month; k = −1 for the last one. */
function nthWeekday(y, m, weekday, k) {
  if (k > 0) {
    const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
    return ymd(y, m, 1 + ((weekday - first + 7) % 7) + 7 * (k - 1));
  }
  const lastDay = new Date(Date.UTC(y, m, 0));
  return ymd(y, m, lastDay.getUTCDate() - ((lastDay.getUTCDay() - weekday + 7) % 7));
}
/** Easter Sunday (anonymous Gregorian algorithm). */
function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return ymd(y, month, day);
}
/** A fixed-date holiday as the exchange observes it: Saturday → Friday before, Sunday → Monday after. */
function observed(y, m, d) {
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return wd === 6 ? ymd(y, m, d - 1) : wd === 0 ? ymd(y, m, d + 1) : ymd(y, m, d);
}

/**
 * The NYSE's full-day holidays in year `y`, from the exchange's published rules.
 *
 * Added 2026-11-30. Until then the projection knew only weekends, and the Thanksgiving closure made
 * every card whose hold spanned 26 November print a sell day one session early — ASH's card said "sell
 * at the close Thu, Nov 26", a day the market was shut. These are rules, not a list of dates, so they
 * cannot go out of date. One exception: New Year's Day on a Saturday is not moved to the Friday,
 * because that Friday closes a fiscal year. What rules cannot know is an unscheduled closure (a
 * national day of mourning, a storm). The real calendar still decides every measurement, so that case
 * moves a card's date but never a result.
 */
export function nyseHolidays(y) {
  const newYear = new Date(Date.UTC(y, 0, 1)).getUTCDay() === 6 ? [] : [observed(y, 1, 1)];
  const goodFriday = new Date(Date.parse(`${easter(y)}T00:00:00Z`) - 2 * 86_400_000).toISOString().slice(0, 10);
  return new Set([
    ...newYear,
    nthWeekday(y, 1, 1, 3), // Martin Luther King Jr. Day
    nthWeekday(y, 2, 1, 3), // Washington's Birthday
    goodFriday,
    nthWeekday(y, 5, 1, -1), // Memorial Day
    observed(y, 6, 19), // Juneteenth
    observed(y, 7, 4), // Independence Day
    nthWeekday(y, 9, 1, 1), // Labor Day
    nthWeekday(y, 11, 4, 4), // Thanksgiving
    observed(y, 12, 25), // Christmas
  ]);
}

/** True when `date` (YYYY-MM-DD) is a weekday that is not an NYSE holiday by rule. */
export function isMarketDayByRule(date) {
  const d = new Date(`${date}T00:00:00Z`);
  const wd = d.getUTCDay();
  return wd !== 0 && wd !== 6 && !nyseHolidays(d.getUTCFullYear()).has(date);
}

/** Weekdays from `from` to `to` inclusive on which the market is shut by rule. */
export function closedWeekdaysBetween(from, to) {
  const out = [];
  for (let t = Date.parse(`${from}T00:00:00Z`); t <= Date.parse(`${to}T00:00:00Z`); t += 86_400_000) {
    const d = new Date(t);
    const date = d.toISOString().slice(0, 10);
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6 && nyseHolidays(d.getUTCFullYear()).has(date)) out.push(date);
  }
  return out;
}
