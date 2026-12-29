/** The report is a web page too, so it has to pass its own check in every language. */
import assert from 'node:assert/strict';
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Browser } from '../src/browser.ts';
import { checkPage, type PageResult } from '../src/check.ts';
import { report } from '../src/report.ts';
import { LANGUAGES, type Language } from '../src/texts/index.ts';

const pagesFolder = new URL('./pages/', import.meta.url);
const out = new URL('../report/languages/', import.meta.url);
let browser: Browser;
let pages: PageResult[];

before(async () => {
  browser = await Browser.start();
  const names = readdirSync(pagesFolder);
  pages = await Promise.all(names.map((name) => checkPage(browser, new URL(name, pagesFolder).href)));
});
after(() => browser.close());

test('the report has no faults of its own', { concurrency: 5 }, async (t) => {
  mkdirSync(out, { recursive: true });
  await Promise.all(
    (Object.keys(LANGUAGES) as Language[]).map((language) =>
      t.test(language, async () => {
        const file = new URL(`${language}.html`, out);
        const failed = [{ url: 'https://example.org/gone', reason: 'the server answered 404' }];
        writeFileSync(
          fileURLToPath(file),
          report({ site: 'example.org', date: new Date(2026, 11, 30), pages, failed }, language),
        );
        const { findings } = await checkPage(browser, file.href, 60);
        assert.deepEqual(
          findings.map(({ rule, selector, values }) => ({ rule, selector, values })),
          [],
        );
      }),
    ),
  );
});
