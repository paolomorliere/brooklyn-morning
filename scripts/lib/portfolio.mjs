// Execution and measurement: when a pick is actually bought, when it is sold, and what it earned.
//
// The old recap averaged five positions held 5, 4, 3, 2 and 1 sessions and printed one number. That
// is not a return — it is five different experiments averaged as if they were comparable, and it is
// the single biggest reason the published −2.85% said nothing. Everything here exists to stop that
// happening again:
//
//   * **A position starts at the open of the first session that begins after publication.** Never at
//     a price that existed before the pick did. The card's own price is the last close before
//     publication and is a different field, so the two can never be confused.
//   * **The entry session is day 1 of 21.** The exit is the close of session 21, counted off the
//     trading calendar, so a market holiday inside the window lengthens it in calendar days and
//     leaves it unchanged in sessions.
//   * **The headline figure uses completed positions only.** A position still open is reported as
//     open, with the sessions elapsed, and contributes nothing to the average.
//   * **Costs are explicit**: 10 basis points each way on the stock, 2 on the benchmark. Gross and net
//     are both reported, so the cost assumption is visible rather than buried.

import { dividendsBetween } from './signals.mjs';

/** Sessions held. One month of trading. */
export const HORIZON_SESSIONS = 21;

/** Round-trip costs, in basis points each way. */
export const STOCK_COST_BPS = 10;
export const BENCHMARK_COST_BPS = 2;

/** The market opens at 09:30 in New York. Published before that, and the day's open is still ahead. */
const OPEN_MINUTES = 9 * 60 + 30;

/**
 * An instant in New York: the calendar date there and the minutes past midnight.
 *
 * The season lives on the US market calendar, so a pick published at 02:00 UTC belongs to the
 * previous New York day and must not be treated as the next one.
 */
export function nyParts(iso) {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  const f = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = {};
  for (const p of f.formatToParts(new Date(t))) if (p.type !== 'literal') parts[p.type] = p.value;
  const hour = Number(parts.hour) % 24;
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: hour * 60 + Number(parts.minute) };
}

/**
 * The trading calendar, taken from the dates the price feed actually published.
 *
 * No holiday table is maintained anywhere in this project. The exchange decides which days it
 * traded, the grouped-bar dates record that decision, and deriving the calendar from them means it
 * can never drift out of date. SPY's history is the reference series because it has a bar on every
 * session the market was open.
 */
export function calendarFrom(bars) {
  const dates = [...new Set((bars ?? []).map((b) => b.date).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)))];
  dates.sort();
  return dates;
}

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

/**
 * The next `n` probable sessions after the calendar ends: weekdays that are not NYSE holidays.
 *
 * A pick is published before the market opens, so the session it will be bought in has not happened
 * and has no bar, which means the real calendar cannot name it. This projects it. Nothing is ever
 * *measured* against a projection: `measurePick` recomputes the entry and the exit from the real
 * calendar once the sessions have actually traded.
 */
export function projectSessions(calendar, n) {
  const last = calendar.length ? calendar[calendar.length - 1] : null;
  if (!last) return [];
  const out = [];
  const holidays = new Map();
  const isHoliday = (date) => {
    const y = Number(date.slice(0, 4));
    if (!holidays.has(y)) holidays.set(y, nyseHolidays(y));
    return holidays.get(y).has(date);
  };
  let t = Date.parse(`${last}T00:00:00Z`);
  while (out.length < n) {
    t += 86_400_000;
    const d = new Date(t);
    const day = d.getUTCDay();
    if (day === 0 || day === 6) continue;
    const date = d.toISOString().slice(0, 10);
    if (isHoliday(date)) continue;
    out.push(date);
  }
  return out;
}

/** The index of `date` in the calendar, or the index of the first session after it, or −1. */
export function sessionIndexAtOrAfter(calendar, date) {
  for (let i = 0; i < calendar.length; i++) if (calendar[i] >= date) return i;
  return -1;
}

/** The index of `date`, or of the last session before it, or −1. */
export function sessionIndexAtOrBefore(calendar, date) {
  for (let i = calendar.length - 1; i >= 0; i--) if (calendar[i] <= date) return i;
  return -1;
}

/**
 * The session a pick published at `publishedAt` is bought in.
 *
 * Published before 09:30 on a trading day, the buy is that day's open. Published at any later hour,
 * or on a day the market is shut, it is the next session's open. Returns null when the calendar does
 * not reach that far — an honest "not known yet" rather than a guessed date.
 */
export function entrySession(calendar, publishedAt) {
  const ny = nyParts(publishedAt);
  if (!ny) return null;
  const sameDay = calendar.indexOf(ny.date);
  if (sameDay >= 0 && ny.minutes < OPEN_MINUTES) return calendar[sameDay];
  const next = sessionIndexAtOrAfter(calendar, ny.date);
  if (next < 0) return null;
  // `next` may be the publication day itself, which has already opened by now.
  const i = calendar[next] === ny.date ? next + 1 : next;
  return i < calendar.length ? calendar[i] : null;
}

/**
 * The session a position closes in: the entry session counts as day 1, so a 21-session hold exits 20
 * sessions later. Null when the calendar has not reached that session yet.
 */
export function exitSession(calendar, entryDate, horizon = HORIZON_SESSIONS) {
  const i = calendar.indexOf(entryDate);
  if (i < 0) return null;
  const j = i + horizon - 1;
  return j < calendar.length ? calendar[j] : null;
}

/**
 * The holding window a pick published at `publishedAt` is planning on: entry, exit, and the extended
 * calendar both were read off.
 *
 * This exists because the build used to plan its own window inline and got it wrong. It took the first
 * projected weekday after the last cached bar as the entry, which knows nothing about the hour the pick
 * was published, so a pick made at 18:20 ET on a trading day was booked into the open of a session that
 * had already closed. That is a look-ahead, and it silently fed the earnings-inside-window test a window
 * that began one session early as well.
 *
 * Both dates come from `entrySession` and `exitSession` — the same two functions `measurePick` uses when
 * the sessions have really traded — so the card's plan and the recap's measurement cannot diverge.
 * The exit is approximate in calendar terms: a public holiday inside the projection pushes it a day
 * later, which is why the card says "to about".
 */
export function plannedWindow(calendar, publishedAt, horizon = HORIZON_SESSIONS) {
  const projected = projectSessions(calendar, horizon + 2);
  const extended = [...calendar, ...projected];
  const entry = entrySession(extended, publishedAt);
  const exit = entry ? exitSession(extended, entry, horizon) : null;
  return { entry, exit, extended };
}

/** Sessions elapsed from the entry session through `asOf`, counting the entry session as 1. */
export function sessionsHeld(calendar, entryDate, asOf) {
  const i = calendar.indexOf(entryDate);
  if (i < 0) return 0;
  const j = sessionIndexAtOrBefore(calendar, asOf);
  if (j < i) return 0;
  return j - i + 1;
}

/** The bar on an exact date, or null. Positions are priced on named sessions, never approximated. */
function barOn(bars, date) {
  for (const b of bars ?? []) if (b.date === date) return b;
  return null;
}

/**
 * What one position earned, bought at the open of `entryDate` and valued at the close of `valueDate`.
 *
 * Gross is the investor's total return before costs; net applies `costBps` on the way in and the same
 * on the way out. Dividends count when they went ex after the entry session, because buying on the
 * ex-date does not entitle the buyer to that payment.
 */
export function positionReturn({ bars, dividends = [], entryDate, valueDate, costBps = STOCK_COST_BPS }) {
  const entry = barOn(bars, entryDate);
  const value = barOn(bars, valueDate);
  if (!entry || !value || !(entry.open > 0) || !(value.close > 0)) return null;
  const cash = dividendsBetween(dividends, entryDate, valueDate).reduce((a, d) => a + d.amount, 0);
  const c = costBps / 10_000;
  const gross = (value.close + cash) / entry.open - 1;
  const net = (value.close * (1 - c) + cash) / (entry.open * (1 + c)) - 1;
  return {
    entryDate,
    valueDate,
    entryPrice: entry.open,
    valuePrice: value.close,
    dividends: cash,
    gross,
    net,
    costBps,
  };
}

/**
 * One pick, measured. `complete` is the only thing the headline average looks at.
 *
 * `horizon` sessions are counted on the calendar, so the window is the same length in trading days
 * whatever holidays fall inside it.
 */
export function measurePick(pick, { calendar, bars, dividends = [], benchmarks = {}, asOf, horizon = HORIZON_SESSIONS }) {
  const entryDate = pick.entryDate ?? entrySession(calendar, pick.publishedAt);
  if (!entryDate) return { ...pick, status: 'not-entered', reason: 'the market has not opened since publication' };
  const plannedExit = exitSession(calendar, entryDate, horizon);
  const held = sessionsHeld(calendar, entryDate, asOf);
  const complete = plannedExit != null && plannedExit <= asOf;
  const valueDate = complete ? plannedExit : calendar[sessionIndexAtOrBefore(calendar, asOf)];
  if (!valueDate) return { ...pick, entryDate, status: 'not-entered', reason: 'no session priced yet' };
  const position = positionReturn({ bars, dividends, entryDate, valueDate });
  if (!position) return { ...pick, entryDate, status: 'unpriced', reason: `no bar for ${entryDate} or ${valueDate}` };
  const marks = {};
  for (const [name, series] of Object.entries(benchmarks)) {
    marks[name] = positionReturn({
      bars: series.bars,
      dividends: series.dividends ?? [],
      entryDate,
      valueDate,
      costBps: BENCHMARK_COST_BPS,
    });
  }
  return {
    ...pick,
    status: complete ? 'complete' : 'open',
    entryDate,
    plannedExit,
    valueDate,
    sessionsHeld: Math.min(held, horizon),
    horizon,
    complete,
    ...position,
    benchmarks: marks,
    excess: Object.fromEntries(Object.entries(marks).map(([k, v]) => [k, v ? position.net - v.net : null])),
  };
}

/** Student's t for a mean against zero. Supporting evidence only — the sample is far too small. */
export function tStatistic(values) {
  const n = values.length;
  if (n < 2) return null;
  const m = values.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(values.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1));
  if (!sd) return null;
  return m / (sd / Math.sqrt(n));
}

/**
 * A t-statistic that does not assume the observations are independent.
 *
 * They are not. A pick is made every session and held twenty-one, so twenty of any two consecutive
 * days' positions overlap, and the ordinary standard error of the mean is far too small — it would turn
 * an inconclusive result into a confident one purely by counting correlated observations as fresh
 * evidence. Newey and West's estimator widens the error by the autocovariance out to `lag`, weighted so
 * the result cannot go negative (Bartlett weights).
 *
 * This is reported as *supporting* evidence only. The headline statistic comes from non-overlapping
 * blocks, where independence is a property of the design rather than an adjustment after the fact.
 */
export function neweyWestTStat(values, lag = HORIZON_SESSIONS) {
  const n = values.length;
  if (n < 3) return null;
  const m = values.reduce((a, b) => a + b, 0) / n;
  const e = values.map((v) => v - m);
  const gamma = (j) => {
    let sum = 0;
    for (let t = j; t < n; t++) sum += e[t] * e[t - j];
    return sum / n;
  };
  const g0 = gamma(0);
  if (!(g0 > 0)) return null;
  const L = Math.min(lag, n - 1);
  let s = g0;
  for (let j = 1; j <= L; j++) s += 2 * (1 - j / (L + 1)) * gamma(j);
  // A Bartlett-weighted sum is non-negative in theory; floating point can still land on zero or a
  // whisker below it, and reporting an imaginary standard error would be worse than reporting nothing.
  if (!(s > 0)) return null;
  return m / Math.sqrt(s / n);
}

/** The worst peak-to-trough fall in a sequence of cumulative values. */
export function maxDrawdown(equity) {
  let peak = -Infinity;
  let worst = 0;
  for (const v of equity) {
    if (v > peak) peak = v;
    if (peak > 0) worst = Math.min(worst, v / peak - 1);
  }
  return worst;
}

/**
 * The recap.
 *
 * Completed positions produce the headline; open ones are listed with their elapsed sessions and
 * excluded from every average. `mixedHorizonMean` exists only to reproduce the v1 record, which did
 * average unequal holding periods — it is reported under that name, next to the number of distinct
 * horizons it spans, so the figure can never again be read as a return.
 */
export function summarise(rows, { benchmark = 'SPY' } = {}) {
  const complete = rows.filter((r) => r.status === 'complete');
  const open = rows.filter((r) => r.status === 'open');
  const nets = complete.map((r) => r.net);
  const excess = complete.map((r) => r.excess?.[benchmark]).filter((v) => typeof v === 'number');
  const gains = nets.filter((v) => v > 0);
  const losses = nets.filter((v) => v <= 0);
  const horizons = new Set(rows.filter((r) => r.sessionsHeld > 0).map((r) => r.sessionsHeld));
  const avg = (v) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : null);
  return {
    n: complete.length,
    open: open.length,
    meanNet: avg(nets),
    meanGross: avg(complete.map((r) => r.gross)),
    meanExcess: avg(excess),
    benchmark,
    wins: gains.length,
    winRate: complete.length ? gains.length / complete.length : null,
    averageGain: avg(gains),
    averageLoss: avg(losses),
    sd: nets.length > 1 ? Math.sqrt(nets.reduce((a, b) => a + (b - avg(nets)) ** 2, 0) / (nets.length - 1)) : null,
    tStat: tStatistic(excess),
    mixedHorizonMean: avg(rows.filter((r) => typeof r.net === 'number').map((r) => r.net)),
    mixedHorizonCount: horizons.size,
    horizonsSpanned: [...horizons].sort((a, b) => a - b),
  };
}
