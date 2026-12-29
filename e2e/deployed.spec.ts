/**
 * Checks the app that is actually deployed, not the one in this working tree.
 *
 * Kept out of the normal run because it talks to GitHub Pages: `npm run e2e:deployed` after a
 * deploy. Every assertion here is about a problem that was reported against the live app.
 */
import { test, expect } from '@playwright/test';

const SITE = 'https://paolomorliere.github.io/brooklyn-morning/';

test('the deployed app shows one Concordia row and this weekend', async ({ page }) => {
  await page.goto(`${SITE}#/waterpolo`);
  await expect(page.locator('.polo-row').first()).toBeVisible({ timeout: 40_000 });

  // The reported duplicate: one row, one identity, counted once.
  await page.getByRole('button', { name: 'Sep 26' }).click();
  const rows = page.locator('.polo-row', { hasText: 'Concordia' }).filter({ hasText: 'Harvard' });
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText('Concordia Irvine');
  await expect(rows).toContainText('19');
  await expect(rows).toContainText('18');

  await page.getByRole('button', { name: 'All results' }).click();
  await expect(page.getByRole('heading', { name: 'This weekend' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Refresh scores and fixtures/ })).toBeVisible();
  await expect(page.locator('.polo-last')).toBeVisible();
});

test('the deployed app offers the Sunday quiz and a readable Library', async ({ page }) => {
  // Paolo's profile: the sequence started on the epoch Monday. A brand-new profile would correctly
  // have no week 1 to be quizzed on yet.
  await page.goto(`${SITE}#/home`);
  await page.waitForFunction(() => document.querySelector('.app') !== null, null, { timeout: 40_000 });
  await page.evaluate(async () => {
    await new Promise<void>((resolve) => {
      const open = indexedDB.open('brooklyn-personal');
      open.onsuccess = () => {
        const db = open.result;
        const tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put({ key: 'lessonProgress', value: { startMonday: '2026-09-21', readLessonIds: [] } });
        tx.oncomplete = () => { db.close(); resolve(); };
      };
    });
  });
  // A full load, not a hash change: the stores read the profile once, at boot.
  await page.goto(`${SITE}?r=1#/quiz/2026-09-21`);
  await expect(page.getByRole('heading', { name: 'Weekly quiz' })).toBeVisible({ timeout: 40_000 });
  await expect(page.getByRole('radio')).toHaveCount(4);
  await expect(page.locator('.screen').getByText('1 / 20')).toBeVisible();

  await page.goto(`${SITE}#/week/2026-09-21`);
  await expect(page.getByRole('heading', { name: /This week.s lessons/ })).toBeVisible({ timeout: 40_000 });
  await expect(page.locator('section.lesson')).toHaveCount(7);
  await expect(page.locator('section.lesson').first()).toContainText('Explanation');
});

test('the deployed team page switches between Results and Schedule', async ({ page }) => {
  await page.goto(`${SITE}#/team/liu`);
  await expect(page.locator('.polo-team-name')).toHaveText('LIU', { timeout: 40_000 });
  await expect(page.locator('.polo-record b')).toHaveText(/^\d+–\d+/);
  await page.getByRole('button', { name: /^Schedule/ }).click();

  // A team with nothing left to play is not a failure, and from 10 November 2026 LIU is one: its
  // season ended on 8 November and the NWPC tournament is published as a date range rather than a
  // fixture. So either there are fixtures and they carry a time, or the screen says so plainly.
  const fixtures = page.locator('.polo-row--fixture');
  if (await fixtures.count()) {
    await expect(fixtures.first()).toBeVisible();
    await expect(fixtures.first().locator('.polo-when')).toBeVisible();
  } else {
    await expect(page.getByRole('heading', { name: 'Nothing left on the schedule' })).toBeVisible();
  }
});

/**
 * A device that has never opened the app before — which is what Paolo's iPad was.
 *
 * This test used to seed `lessonProgress` into IndexedDB first, "Paolo's own profile", and that is
 * exactly why it never caught the bug: the sequence used to be anchored to the Monday after a device's
 * first open, so a real new device showed no learning section at all. Seeding the answer hid the
 * question. Nothing is seeded now, and the expectation is computed from the same published packs the
 * app downloads, so it stays true as the days pass instead of going stale on a fixed date.
 */
test('a device opening the app for the first time sees today\'s lesson, the same one as every other device', async ({ page }) => {
  // What the lesson should be, derived from the published material rather than written down here.
  const expected = await page.evaluate(async (site) => {
    const idx = await (await fetch(`${site}data/lessons/lessons.index.json`, { cache: 'no-store' })).json();
    const packs = await Promise.all(
      idx.weeks.map((w: { file: string }) => fetch(`${site}data/lessons/${w.file}`, { cache: 'no-store' }).then((r) => r.json())),
    );
    // The published anchor, the fixed 28-day replay (9 Nov, labelled catch-up, first 8 packs only), the
    // resume on 28 Dec (6 more weeks, new packs, no label), and New York dates. Kept deliberately
    // explicit: if the app's own arithmetic drifts, this should disagree with it rather than drift along.
    const EPOCH = '2026-09-21';
    const ny = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
    const dayMs = 86_400_000;
    const shift = (d: string, n: number) => new Date(Date.parse(`${d}T12:00:00Z`) + n * dayMs).toISOString().slice(0, 10);
    const resumed = ny >= '2026-12-28';
    const replaying = !resumed && ny >= '2026-11-09';
    const start = resumed ? shift(EPOCH, 42) : replaying ? shift(EPOCH, 28) : EPOCH;
    const days = Math.round((Date.parse(`${ny}T12:00:00Z`) - Date.parse(`${start}T12:00:00Z`)) / dayMs);
    const weekIdx = Math.floor(days / 7);
    const dayIdx = days % 7;
    const sorted = [...packs].sort((a, b) => a.week - b.week).slice(0, replaying ? 8 : undefined);
    const pack = sorted[weekIdx % sorted.length];
    const lesson = pack.lessons.find((l: { day: number }) => l.day === dayIdx + 1);
    return { ny, title: lesson.title, theme: pack.theme, week: weekIdx + 1, day: dayIdx + 1, replayOf: replaying ? shift(ny, -28) : null };
  }, SITE);

  // A brand-new profile: no IndexedDB, no localStorage, nothing seeded.
  await page.goto(`${SITE}#/home`);
  const card = page.locator('section.lesson');
  await expect(card).toBeVisible({ timeout: 40_000 });
  await expect(card.getByRole('heading', { name: expected.title })).toBeVisible();
  await expect(card).toContainText(`Week ${expected.week}`);
  await expect(card).toContainText(expected.theme);
  await expect(card).toContainText(`Day ${expected.day} of 7`);
  // The body is the original lesson, not a summary of it.
  await expect(card).toContainText('Explanation');
  if (expected.replayOf) await expect(card).toContainText('Catching up: this is the lesson from');
  else await expect(card).not.toContainText('Catching up: this is the lesson from');

  // The anchor it settled on is the shared one, not this device's install week.
  const stored = await page.evaluate(
    () =>
      new Promise<{ startMonday: string } | null>((resolve) => {
        const open = indexedDB.open('brooklyn-personal');
        open.onsuccess = () => {
          const db = open.result;
          const req = db.transaction('kv', 'readonly').objectStore('kv').get('lessonProgress');
          req.onsuccess = () => { db.close(); resolve(req.result?.value ?? null); };
        };
      }),
  );
  expect(stored?.startMonday).toBe('2026-09-21');
});

/** The replay's two fixed points, which do not move with the calendar. */
test('the replayed Sunday quiz is week 4 and the original October week is still intact', async ({ page }) => {
  await page.goto(`${SITE}?r=1#/quiz/2026-11-09`);
  await expect(page.getByRole('heading', { name: 'Weekly quiz' })).toBeVisible({ timeout: 40_000 });
  await expect(page.locator('.screen').getByText('1 / 20')).toBeVisible();
  await expect(page.locator('.screen')).toContainText('In machine learning, the rules a model follows are');

  await page.goto(`${SITE}?r=1#/week/2026-10-12`);
  await expect(page.getByRole('heading', { name: /This week.s lessons/ })).toBeVisible({ timeout: 40_000 });
  await expect(page.locator('section.lesson')).toHaveCount(7);
  await expect(page.locator('section.lesson').first()).toContainText('Prediction machines');
});

test('the deployed poll shows the published week', async ({ page }) => {
  await page.goto(`${SITE}#/poll`);
  await expect(page.locator('.polo-poll-table tbody tr').first()).toBeVisible({ timeout: 40_000 });
  // Read from the file the site is actually serving. Hardcoding the week and the row count meant
  // this test went red every time the CWPA published, which says nothing about the app.
  const poll = await page.evaluate(async () => {
    const r = await fetch('data/poll.json', { cache: 'no-store' });
    return (await r.json()) as {
      week: number;
      rows: { team: string }[];
      teams: Record<string, { logo: string | null } | undefined>;
    };
  });
  await expect(page.locator('.polo-poll-title')).toContainText(`Week ${poll.week}`);
  await expect(page.locator('.polo-poll-table tbody tr')).toHaveCount(poll.rows.length);
  // Initials only where the identity rules refuse to claim a school as one already known.
  const withoutLogo = poll.rows.filter((r) => !poll.teams[r.team]?.logo).length;
  await expect(page.locator('.polo-poll-table tbody .polo-crest--initials')).toHaveCount(withoutLogo);
});

test('the deployed app shows the Air Force result once, and no longer as a fixture', async ({ page }) => {
  // The reported case: Air Force v Wagner was still listed as a fixture with "no change found",
  // because a manual refresh was being skipped by the cron's guard and so never read the schools.
  await page.goto(`${SITE}#/waterpolo`);
  await expect(page.locator('.polo-row').first()).toBeVisible({ timeout: 40_000 });

  const pair = page.locator('.polo-row', { hasText: 'Air Force' }).filter({ hasText: 'Wagner' });
  await expect(pair).toHaveCount(1);
  // It is a result now, not a fixture, and it carries the real score.
  await expect(pair).not.toHaveClass(/polo-row--fixture/);
  await expect(pair).toContainText('16');
  await expect(pair).toContainText('15');
  // And that fixture is gone from "This weekend" — this one game, not every later Wagner fixture,
  // which is what the broader assertion started catching once a new weekend was published.
  const weekend = page.locator('.polo-weekend');
  await expect(weekend.locator('.polo-row', { hasText: 'Air Force' }).filter({ hasText: 'Wagner' })).toHaveCount(0);
});

test('the deployed refresh panel names each timestamp and offers no dropdown to get wrong', async ({ page }) => {
  await page.goto(`${SITE}#/waterpolo`);
  await expect(page.locator('.polo-row').first()).toBeVisible({ timeout: 40_000 });
  // Two lines, two different facts: the age of the data, and Paolo's own last attempt.
  await expect(page.locator('.polo-fresh')).toContainText('Scores read from the schools');
  await expect(page.locator('.polo-last')).toContainText(/Your last refresh|have not run a manual refresh/);
  // Never both wordings for one time.
  await expect(page.locator('.polo-last')).not.toContainText('Last successful refresh');
});

test('the deployed conference table lines its headers up with its numbers', async ({ page }) => {
  await page.goto(`${SITE}#/waterpolo`);
  await expect(page.locator('.polo-row').first()).toBeVisible({ timeout: 40_000 });
  await page.getByRole('button', { name: 'MAWPC', exact: true }).click();

  const table = page.locator('.polo-standings .polo-table');
  await expect(table).toBeVisible();
  const heads = table.locator('thead th.polo-num');
  const rows = table.locator('tbody tr');
  for (let i = 0; i < (await heads.count()); i++) {
    const head = await heads.nth(i).boundingBox();
    const cell = await rows.first().locator('td.polo-num').nth(i).boundingBox();
    expect(Math.abs((cell?.x ?? 0) - (head?.x ?? 0))).toBeLessThan(1);
    expect(await heads.nth(i).evaluate((el) => getComputedStyle(el).textAlign)).toBe('right');
  }
  // And the fixtures section is gone while a filter is on.
  await expect(page.getByRole('heading', { name: 'This weekend' })).toHaveCount(0);
  await expect(page.locator('.polo-standings')).toContainText('MAWPC schedule read');

  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByRole('heading', { name: 'This weekend' })).toBeVisible();
});

test('the deployed To Do screen reorders a task by press and hold', async ({ page }) => {
  await page.goto(`${SITE}#/todo`);
  const input = page.getByRole('textbox', { name: 'New task' });
  await expect(input).toBeVisible({ timeout: 40_000 });

  // Two throwaway tasks, reordered, then removed again — this runs against Paolo's own device data.
  const names = [`zz-check-a-${Date.now()}`, `zz-check-b-${Date.now()}`];
  for (const n of names) {
    await input.fill(n);
    await input.press('Enter');
  }
  const rows = page.locator('li.task', { hasText: 'zz-check-' });
  await expect(rows).toHaveCount(2);

  const a = await rows.nth(0).boundingBox();
  const b = await rows.nth(1).boundingBox();
  if (!a || !b) throw new Error('rows not on screen');
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(600);
  await page.mouse.move(a.x + a.width / 2, b.y + b.height / 2, { steps: 12 });
  await page.waitForTimeout(120);
  await page.mouse.up();

  await expect(rows.first()).toContainText(names[1]);
  await page.reload();
  await expect(page.locator('li.task', { hasText: 'zz-check-' }).first()).toContainText(names[1], { timeout: 40_000 });

  for (const n of names) {
    await page.locator('li.task', { hasText: n }).locator('.task-body').click();
    await page.getByRole('button', { name: 'Delete task' }).click();
    await page.getByRole('button', { name: 'Tap again to delete permanently' }).click();
  }
  await expect(page.locator('li.task', { hasText: 'zz-check-' })).toHaveCount(0);
});

test('the deployed stock card is labelled for the rule that made it', async ({ page }) => {
  // `/#/home` resolves against `baseURL`, which is the local dev server — so this test has been
  // checking the working tree, not the deployed app its name claims.
  await page.goto(`${SITE}#/home`);
  const card = page.locator('section.stock');
  await expect(card).toBeVisible({ timeout: 20_000 });
  const eyebrow = (await card.locator('.eyebrow').innerText()).toLowerCase();
  expect(eyebrow).toContain('not a recommendation');

  if (await card.getByRole('button', { name: 'Why this stock' }).count()) {
    // Version 2: the short card, then everything the plan requires behind "Why this stock".
    await expect(card.locator('.stock-plan')).toContainText('21 trading days');
    await expect(card.locator('.stock-line')).not.toBeEmpty();
    await card.getByRole('button', { name: 'Why this stock' }).click();
    await expect(card.locator('.stock-score-k')).toContainText('ranking position');
    await expect(card.locator('.stock-score-k')).toContainText('chance of profit');
    await expect(card.getByRole('heading', { name: 'The strongest counterargument' })).toBeVisible();
    await expect(card.getByRole('heading', { name: 'What would show this was wrong' })).toBeVisible();
    await expect(card.getByRole('heading', { name: 'Timing and risk' })).toBeVisible();
    await expect(card.locator('.stock-validation')).not.toBeEmpty();

    await card.getByRole('button', { name: 'The evidence' }).click();
    const detail = card.locator('.stock-detail');
    await expect(detail).toBeVisible();
    // Every figure states the period it covers, and the sources are named.
    const periods = await detail.locator('.stock-table').first().locator('tbody tr td:nth-child(3)').allInnerTexts();
    expect(periods.length).toBeGreaterThan(2);
    expect(periods.filter((p) => p.trim() && p.trim() !== '—').length).toBeGreaterThan(2);
    await expect(detail.getByRole('heading', { name: 'Sources' })).toBeVisible();
    await expect(detail).toContainText('SEC');
    await expect(card.locator('.stock-disclaimer')).toContainText('Not investment advice');
  } else if (await card.locator('.stock-metrics').count()) {
    // Version 1's card, still on screen until the version 2 feed is configured. It has to say what it
    // is: a frozen rule whose record is never merged with the current process.
    await expect(card.locator('.stock-frozen')).toContainText('stopped picking');
    await expect(card.locator('.stock-frozen')).toContainText('never merged with the current process');
  } else {
    // No card today. The reason has to be the test that actually bound, not a softened summary.
    await expect(card.getByRole('heading', { name: 'No qualifying pick today' })).toBeVisible();
    await expect(card.locator('p.muted.small')).not.toBeEmpty();
  }
});

/** The track record on the live site says what the live stock file says, reached in one tap. */
test('the deployed track record agrees with the published stock file', async ({ page }) => {
  const file = await page.request.get(`${SITE}data/stock.json`).then((r) => r.json());
  const v2 = file.recaps.find((r: { strategyVersion: number }) => r.strategyVersion === 2);
  const finished = v2.rows.filter((r: { status: string; netPct: number | null; excessSpyPct: number | null }) => r.status === 'complete' && r.netPct != null && r.excessSpyPct != null);
  const beat = finished.filter((r: { excessSpyPct: number }) => r.excessSpyPct > 0).length;

  await page.goto(`${SITE}#/home`);
  const entry = page.locator('section.stock .stock-record');
  await expect(entry).toBeVisible({ timeout: 40_000 });
  await entry.click();
  await expect(page).toHaveURL(/#\/picks$/);
  await expect(page.locator('.tr-hero-v')).toHaveText(new RegExp(`${beat}\\s*of ${finished.length}`), { timeout: 40_000 });
  await expect(page.locator('section[aria-labelledby="tr-finished"] .tr-bar-row')).toHaveCount(finished.length);
  const mean = finished.reduce((a: number, r: { excessSpyPct: number }) => a + r.excessSpyPct, 0) / finished.length;
  await expect(page.locator('.tr-verdict').first()).toContainText(`${Math.abs(mean).toFixed(1)} point`);

  // The money answer: $1,000 into each finished pick, as the published file measures it.
  const total = finished.reduce((a: number, r: { netPct: number }) => a + (1000 * r.netPct) / 100, 0);
  const share = (100 * total) / (finished.length * 1000);
  const pctText = `${share > 0 ? '+' : share < 0 ? '−' : ''}${Math.abs(share).toFixed(1)}%`;
  const said = `${total >= 0 ? 'Up' : 'Down'} $${Math.abs(Math.round(total)).toLocaleString('en-US')} (${pctText})`;
  const hero = page.locator('.tr-money-block').first().locator('.tr-money-v');
  await expect(hero).toHaveText(said);
  await expect(hero).toHaveClass(Math.round(total) > 0 ? /is-gain/ : Math.round(total) < 0 ? /is-loss/ : /tr-money-v/);

  // Every pick carries what its card said; a card that could not be followed says why.
  const late = finished.find((r: { ticker: string }) => r.ticker === 'ATEX');
  if (late?.cardBuy) {
    const atex = page.locator('section[aria-labelledby="tr-finished"] .tr-bar-row', { hasText: 'ATEX' });
    await atex.locator('button').click();
    await expect(atex.locator('.tr-detail')).toContainText('The card said: buy at the open Tue, Oct 6');
    await expect(atex.locator('.tr-note')).toContainText("couldn't be bought as written");
  }
});
