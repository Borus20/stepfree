/**
 * The pages in test/pages say themselves which faults they have: data-expect holds the names of the rules. The
 * program has to find all of them and nothing else.
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { Browser } from '../src/browser.ts';
import { checkPage } from '../src/check.ts';
import { install } from '../src/inpage.ts';

const folder = new URL('./pages/', import.meta.url);
let browser: Browser;
let server: Server;
let address = '';

before(async () => {
  server = createServer((request, response) => {
    try {
      const page = readFileSync(new URL(`.${request.url}`, folder));
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  address = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  browser = await Browser.start();
});

after(async () => {
  await browser.close();
  server.close();
});

function expectedFaults(): string[] {
  return [...document.querySelectorAll('[data-expect]')].flatMap((element) =>
    (element.getAttribute('data-expect') ?? '')
      .split(' ')
      .filter(Boolean)
      .map((rule) => `${rule}  ${stepfree.selector(element)}`),
  );
}

test('finds every fault and nothing else', { concurrency: 4 }, async (t) => {
  await Promise.all(
    readdirSync(folder).map((name) =>
      t.test(name, async () => {
        const url = `${address}/${name}`;
        const tab = await browser.open();
        await tab.goto(url);
        await tab.run(install);
        const expected = await tab.run(expectedFaults);
        await tab.close();
        const { findings } = await checkPage(browser, url);
        const found = findings.map(({ rule, selector }) => `${rule}  ${selector}`);
        assert.deepEqual([...new Set(found)].sort(), expected.sort());
      }),
    ),
  );
});

test('a page that does not exist is an error, not a clean page', async () => {
  await assert.rejects(checkPage(browser, `${address}/nothing.html`), /404/);
});
