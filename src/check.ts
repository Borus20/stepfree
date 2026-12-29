/** Runs every check on one page and takes the pictures. */
import type { Browser, Rect, Tab } from './browser.ts';
import { contrast } from './checks/contrast.ts';
import { keyboard } from './checks/keyboard.ts';
import { motion, narrow, spacing, targets } from './checks/layout.ts';
import { markup } from './checks/markup.ts';
import type { Finding } from './finding.ts';
import { install } from './inpage.ts';

export const WIDTH = 1280;
export const HEIGHT = 900;
/** One picture for each kind of fault on a page is enough for the first few places. */
const PICTURES_PER_RULE = 3;

export interface PageResult {
  url: string;
  title: string;
  findings: (Finding & { picture?: string })[];
  /** Where the focus went, and a picture of the page to draw the way on. */
  stops: Rect[];
  view: { picture: string; width: number; height: number };
  /** False when the walk with the Tab key was cut short. */
  walked: boolean;
  links: string[];
}

async function fresh(tab: Tab, url: string, width = WIDTH, height = HEIGHT): Promise<void> {
  await tab.size(width, height);
  await tab.goto(url);
  await tab.run(install);
}

function sameOriginLinks(): string[] {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('a[href]')]
    .filter((a) => a.origin === location.origin && !a.hasAttribute('download'))
    .map((a) => a.href.replace(/#.*$/, ''));
  return [...new Set(links)].filter(
    (href) => !/\.(pdf|zip|jpe?g|png|webp|gif|svg|mp4|docx?|xlsx?)$/i.test(href),
  );
}

/** Puts a frame around the place and says which part of the page to photograph. */
function frame(box: Rect): Rect {
  document.getElementById('stepfree-frame')?.remove();
  const mark = document.createElement('div');
  mark.id = 'stepfree-frame';
  const around = 5;
  mark.style.cssText = `position:absolute;z-index:2147483647;pointer-events:none;box-sizing:border-box;
    left:${box.x - around}px;top:${box.y - around}px;
    width:${box.width + around * 2}px;height:${box.height + around * 2}px;
    border:3px solid #111;border-radius:4px;box-shadow:0 0 0 4px #ffcf00`;
  document.documentElement.append(mark);
  const width = Math.min(innerWidth, 800, Math.max(560, box.width + 80));
  const height = Math.min(560, Math.max(200, box.height + 100));
  const page = document.documentElement;
  const within = (value: number, most: number) => Math.max(0, Math.min(value, Math.max(0, most)));
  return {
    x: within(box.x + Math.min(box.width, width - 40) / 2 - width / 2, page.scrollWidth - width),
    y: within(box.y + Math.min(box.height, 460) / 2 - height / 2, page.scrollHeight - height),
    width,
    height,
  };
}

/** The page from the top, at half its size. Very long pages are cut. */
async function overview(tab: Tab): Promise<PageResult['view']> {
  const full = await tab.run(() => document.documentElement.scrollHeight);
  const height = Math.min(Math.max(full, HEIGHT), 4200);
  const picture = await tab.photograph('webp', { x: 0, y: 0, width: WIDTH, height }, 0.5);
  return { picture, width: WIDTH, height };
}

async function photograph(tab: Tab, findings: PageResult['findings']): Promise<void> {
  const taken = new Map<string, number>();
  for (const finding of findings) {
    const count = taken.get(finding.rule) ?? 0;
    if (!finding.box || finding.box.width < 1 || count >= PICTURES_PER_RULE) continue;
    if (finding.rule === 'focusHidden') continue;
    if (finding.box.y + finding.box.height < 0 || finding.box.x + finding.box.width < 0) continue;
    taken.set(finding.rule, count + 1);
    const part = await tab.run(frame, finding.box);
    finding.picture = await tab.photograph('webp', part);
  }
}

/** A picture without a text inside a link without a name is one fault, not two. */
function withoutRepeats(findings: Finding[]): Finding[] {
  const nameless = findings.filter(({ rule }) => rule === 'nameless').map(({ selector }) => `${selector} > `);
  return findings.filter(
    ({ rule, selector }) => rule !== 'image' || !nameless.some((start) => selector.startsWith(start)),
  );
}

export async function checkPage(browser: Browser, url: string, tabLimit = 150): Promise<PageResult> {
  const tab = await browser.open();
  try {
    await fresh(tab, url);
    const title = await tab.run(() => document.title);
    const links = await tab.run(sameOriginLinks);
    const still = [...withoutRepeats(await markup(tab)), ...(await targets(tab)), ...(await motion(tab))];

    // walking may open menus and change the page, so every following check gets a new copy
    await fresh(tab, url);
    const walk = await keyboard(tab, WIDTH, HEIGHT, tabLimit);
    await fresh(tab, url);
    const colors = await contrast(tab, WIDTH, HEIGHT);
    const cut = await spacing(tab);
    await fresh(tab, url);
    const wide: PageResult['findings'] = [...still, ...walk.findings, ...colors, ...cut];
    const view = await overview(tab);
    await photograph(tab, wide);

    await fresh(tab, url);
    const thin: PageResult['findings'] = await narrow(tab);
    await photograph(tab, thin);
    return {
      url,
      title,
      findings: [...wide, ...thin],
      stops: walk.stops,
      view,
      walked: walk.complete,
      links,
    };
  } finally {
    await tab.close().catch(() => {});
  }
}
