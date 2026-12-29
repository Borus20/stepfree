#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { Browser } from './browser.ts';
import { checkPage, type PageResult } from './check.ts';
import { RULES } from './finding.ts';
import { group } from './group.ts';
import { report } from './report.ts';
import { isLanguage, LANGUAGES } from './texts/index.ts';

const HELP = `Checks a website for people who use a keyboard, a screen reader or large text.

  stepfree <address> [more addresses] [options]

  --pages <n>     follow links on the same website until n pages are checked (1)
  --lang <code>   language of the report: ${Object.keys(LANGUAGES).join(' ')} (en)
  --out <file>    the report (report.html)
  --json <file>   the findings as data
  --tabs <n>      stop walking a page after n presses of the Tab key (150)
  --allow <n>     number of different faults that are accepted, for use in a build (0)

Ends with code 1 when there are more faults than accepted, and with 2 when no page could be checked.`;

const PARALLEL = 3;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    pages: { type: 'string', default: '1' },
    lang: { type: 'string', default: 'en' },
    out: { type: 'string', default: 'report.html' },
    json: { type: 'string' },
    tabs: { type: 'string', default: '150' },
    allow: { type: 'string', default: '0' },
    help: { type: 'boolean', short: 'h' },
  },
});

function stop(message: string): never {
  console.error(message);
  process.exit(2);
}

function wholeNumber(name: 'pages' | 'tabs' | 'allow', least: number): number {
  const value = Number(values[name]);
  if (!Number.isInteger(value) || value < least) stop(`--${name} needs a whole number, at least ${least}.`);
  return value;
}

function address(text: string): string {
  const full = /^(https?|file):/i.test(text) ? text : `https://${text}`;
  return URL.canParse(full) ? new URL(full).href : stop(`This is not an address: ${text}`);
}

function save(file: string, content: string): void {
  mkdirSync(dirname(resolve(file)), { recursive: true });
  writeFileSync(file, content);
}

if (values.help || !positionals.length) {
  console.log(HELP);
  process.exit(values.help ? 0 : 2);
}
const { lang } = values;
if (!isLanguage(lang)) stop(`--lang can be ${Object.keys(LANGUAGES).join(', ')}.`);
const most = Math.max(positionals.length, wholeNumber('pages', 1));
const tabs = wholeNumber('tabs', 1);
const allowed = wholeNumber('allow', 0);

const queue = positionals.map(address);
const known = new Set(queue);
const pages: PageResult[] = [];
const failed: { url: string; reason: string }[] = [];
let busy = 0;

const browser = await Browser.start(lang);

async function work(url: string): Promise<void> {
  try {
    const page = await checkPage(browser, url, tabs);
    pages.push(page);
    console.log(`${url}  ${page.findings.length}`);
    for (const link of page.links) {
      if (known.has(link) || known.size >= most) continue;
      known.add(link);
      queue.push(link);
    }
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    failed.push({ url, reason });
    console.error(reason);
  }
}

await new Promise<void>((done) => {
  const next = () => {
    if (!queue.length && !busy) return done();
    while (queue.length && busy < PARALLEL) {
      busy++;
      work(queue.shift()!).finally(() => {
        busy--;
        next();
      });
    }
  };
  next();
});
await browser.close();

if (!pages.length) stop('No page could be checked.');
const order = [...known];
pages.sort((a, b) => order.indexOf(a.url) - order.indexOf(b.url));
const site = new URL(pages[0].url).host || pages[0].title;
const groups = group(pages);
save(values.out, report({ site, date: new Date(), pages, failed }, lang));
if (values.json) {
  const findings = pages.flatMap(({ url, findings }) =>
    findings.map(({ picture: _, ...finding }) => {
      const { wcag, level, weight } = RULES[finding.rule];
      return { url, ...finding, wcag, level, weight };
    }),
  );
  save(values.json, JSON.stringify({ site, pages: pages.map(({ url }) => url), failed, findings }, null, 2));
}
const count = (weight: string) => groups.filter(({ first }) => RULES[first.rule].weight === weight).length;
console.log(
  `Different faults: ${count('stop')} that stop somebody, ${count('hard')} hard, ${count('advice')} advice`,
);
console.log(`Report: ${resolve(values.out)}`);
process.exitCode = count('stop') + count('hard') > allowed ? 1 : 0;
