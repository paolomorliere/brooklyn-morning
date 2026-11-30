// Cheap pre-check for the Morning edition workflow: decides build / refresh / skip WITHOUT installing dependencies.
// GitHub starts scheduled runs late (observed 3.5–6 h on this repo), so the workflow fires many slots a day and
// most of them must cost only a checkout.
//   build   – no edition for today's New York date
//   refresh – today's edition exists but is stale and we are still inside the morning window
//   skip    – nothing to do
import { readFile, appendFile } from 'node:fs/promises';

const TZ = 'America/New_York';
const REFRESH_FROM_HOUR = Number(process.env.REFRESH_FROM_HOUR ?? 4); // do not churn overnight
const REFRESH_UNTIL_HOUR = Number(process.env.REFRESH_UNTIL_HOUR ?? 9); // Paolo reads around 6 AM
const REFRESH_MIN_AGE_MIN = Number(process.env.REFRESH_MIN_AGE_MIN ?? 150);

const now = new Date();
const today = now.toLocaleDateString('en-CA', { timeZone: TZ });
const hour = Number(new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: '2-digit', hourCycle: 'h23' }).format(now));

let action = 'build';
let why = 'no edition file yet';
try {
  const cur = JSON.parse(await readFile('public/data/edition.json', 'utf8'));
  if (cur.date !== today) {
    why = `latest edition is ${cur.date}, today is ${today}`;
  } else {
    const ageMin = Math.round((now.getTime() - Date.parse(cur.preparedAt)) / 60000);
    const inWindow = hour >= REFRESH_FROM_HOUR && hour < REFRESH_UNTIL_HOUR;
    if (inWindow && ageMin >= REFRESH_MIN_AGE_MIN) {
      action = 'refresh';
      why = `today's edition is ${ageMin} min old and it is ${hour}:00 in New York`;
    } else {
      action = 'skip';
      why = `today's edition is ${ageMin} min old; ${inWindow ? 'still fresh' : `outside the ${REFRESH_FROM_HOUR}:00–${REFRESH_UNTIL_HOUR}:00 refresh window (now ${hour}:00 NY)`}`;
    }
  }
} catch {
  /* no edition file: build */
}

console.log(`${action}: ${why}`);

// Is the site actually serving what is committed? Added 2026-11-30: that morning's edition was built and
// committed at 05:42, then the deploy's test step failed, and every later run saw today's edition in the
// repo and skipped — so a finished edition sat unpublished until someone noticed. Now any run that finds
// the live copy of a morning file different from the committed one asks for a redeploy, which also
// retries after a transient Pages failure. Vite copies `public/data` byte for byte, so equal files mean
// equal text. A commit younger than GRACE_MIN is left alone: its own deploy is probably still running,
// and Pages caches for ten minutes. Any network failure answers "no", never blocks the run.
const GRACE_MIN = Number(process.env.REDEPLOY_GRACE_MIN ?? 20);
const LIVE_FILES = ['data/edition.json', 'data/stock.json'];
let redeploy = false;
try {
  const repo = process.env.GITHUB_REPOSITORY ?? '';
  const [owner, name] = repo.split('/');
  const site = process.env.SITE_URL ?? (owner && name ? (name.endsWith('.github.io') ? `https://${name}/` : `https://${owner}.github.io/${name}/`) : '');
  const headAgeMin = Number(process.env.HEAD_AGE_MIN ?? 'NaN');
  if (site && !(headAgeMin < GRACE_MIN)) {
    for (const f of LIVE_FILES) {
      const local = await readFile(`public/${f}`, 'utf8').catch(() => null);
      if (local == null) continue;
      const res = await fetch(site + f, { signal: AbortSignal.timeout(15_000) });
      if (!res.ok) continue;
      const live = await res.text();
      if (live !== local) {
        redeploy = true;
        console.log(`redeploy: the live ${f} is not the committed one`);
        break;
      }
    }
  }
} catch (e) {
  console.log(`live check skipped: ${e?.message ?? e}`);
}

if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `action=${action}\nredeploy=${redeploy}\n`);
