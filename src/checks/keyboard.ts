/** Goes through the page with the Tab key and watches where the focus is, as somebody without a mouse would. */
import { sleep, type Rect, type Tab } from '../browser.ts';
import type { Finding, Place } from '../finding.ts';
import type { Picture } from '../png.ts';

const MARGIN = 10;

interface Stop extends Place {
  number: number;
  /** In the window, not on the page. */
  view: Rect;
  hidden: boolean;
  covered: string | null;
  /** The blinking caret shows where the focus is. */
  caret: boolean;
  frame: boolean;
}

/** Things that move by themselves would look like a change of the focus. */
export function calm(): void {
  const style = document.createElement('style');
  style.textContent = `*, *::before, *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation-play-state: paused !important;
    scroll-behavior: auto !important;
  }`;
  document.head.append(style);
}

/** Waits until the browser has drawn what happened. */
function drawn(): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, 200);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        clearTimeout(timer);
        resolve();
      }),
    );
  });
}

function whereIsFocus(): Stop | null {
  const element = stepfree.active();
  if (!element) return null;
  const { x, y, width, height } = element.getBoundingClientRect();
  const inWindow = x + width > 0 && y + height > 0 && x < innerWidth && y < innerHeight;
  const clipped = getComputedStyle(element).clipPath === 'inset(50%)' || (width <= 1 && height <= 1);
  const type = element.getAttribute('type') ?? 'text';
  const buttons = ['checkbox', 'radio', 'range', 'button', 'submit', 'reset', 'file', 'color', 'image'];

  // a hidden box with a drawn one next to it is a common way to make checkboxes
  const label = element instanceof HTMLInputElement ? element.labels?.[0] : undefined;
  const drawnBox = label && stepfree.visible(label) && buttons.includes(type);
  const hidden = !drawnBox && (!inWindow || clipped || !stepfree.visible(element));

  let covered: string | null = null;
  if (!hidden && !drawnBox) {
    const root = element.getRootNode() as Document | ShadowRoot;
    const covers: Element[] = [];
    const steps = [0.1, 0.3, 0.5, 0.7, 0.9];
    const free = steps.some((across) =>
      steps.some((down) => {
        const px = x + width * across;
        const py = y + height * down;
        if (px < 0 || py < 0 || px >= innerWidth || py >= innerHeight) return false;
        const top = root.elementFromPoint(px, py);
        if (!top || element.contains(top) || top.contains(element) || label?.contains(top)) return true;
        covers.push(top);
        return false;
      }),
    );
    if (!free && covers.length) covered = stepfree.selector(covers[0]);
  }

  const shown = drawnBox ? label.getBoundingClientRect() : element.getBoundingClientRect();
  return {
    ...stepfree.place(element),
    number: stepfree.number(element),
    view: { x: shown.x, y: shown.y, width: shown.width, height: shown.height },
    hidden,
    covered,
    caret:
      (element instanceof HTMLTextAreaElement ||
        (element instanceof HTMLInputElement && !buttons.includes(type)) ||
        (element as HTMLElement).isContentEditable) &&
      stepfree.rgba(getComputedStyle(element).caretColor)[3] > 0,
    frame: element instanceof HTMLIFrameElement,
  };
}

/** How many pixels of two pictures differ enough to be noticed. */
function difference(a: Picture, b: Picture): number {
  if (a.width !== b.width || a.height !== b.height) return Infinity;
  let count = 0;
  for (let i = 0; i < a.data.length; i += 4) {
    const change =
      Math.abs(a.data[i] - b.data[i]) +
      Math.abs(a.data[i + 1] - b.data[i + 1]) +
      Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (change > 48) count++;
  }
  return count;
}

async function focusShows(tab: Tab, stop: Stop, width: number, height: number): Promise<boolean> {
  const x = Math.max(0, stop.view.x - MARGIN);
  const y = Math.max(0, stop.view.y - MARGIN);
  const part = {
    x,
    y,
    width: Math.min(width, stop.view.x + stop.view.width + MARGIN) - x,
    height: Math.min(height, stop.view.y + stop.view.height + MARGIN) - y,
  };
  if (part.width < 1 || part.height < 1) return true;
  // screenshots are cut out of the page, not out of the window
  const scroll = await tab.run(() => ({ x: scrollX, y: scrollY }));
  const place = { ...part, x: part.x + scroll.x, y: part.y + scroll.y };
  const withFocus = await tab.look(place);
  await tab.run(() => (stepfree.active() as HTMLElement | null)?.blur());
  await tab.run(drawn);
  const without = await tab.look(place);
  // without this the next Tab would start from nowhere and walk out of any trap
  await tab.run((n) => (stepfree.element(n) as HTMLElement).focus({ preventScroll: true }), stop.number);
  // a thin line under a short link is the least that counts
  return difference(withFocus, without) >= Math.max(8, Math.min(stop.view.width, 200) * 0.25);
}

/** Things that react to a click but cannot be reached with the keyboard. */
function onlyForMouse(): Place[] {
  const { all, visible, place } = stepfree;
  const interactive =
    'a[href], button, input, select, textarea, summary, label, option, video, audio, iframe, [tabindex], [contenteditable]';
  const listeners = (globalThis as any).getEventListeners as ((e: Element) => object) | undefined;
  const found: Element[] = [];
  for (const element of all('body *')) {
    if (element.closest(interactive) || element.querySelector(interactive) || !visible(element)) continue;
    if (element.closest('[aria-hidden=true], svg') && !(element instanceof SVGSVGElement)) continue;
    const pointer = getComputedStyle(element).cursor === 'pointer';
    const parentPointer =
      element.parentElement && getComputedStyle(element.parentElement).cursor === 'pointer';
    const listens = 'click' in (listeners?.(element) ?? {}) || element.hasAttribute('onclick');
    // a listener alone may only close a menu when the background is clicked; a hand says "press me"
    if (pointer && (listens || !parentPointer)) found.push(element);
  }
  return found
    .filter((element) => !found.some((other) => other !== element && other.contains(element)))
    .map(place);
}

/** What should have been a stop and was not. */
function passedBy(seen: number[]): Place[] {
  const dialog = document.querySelector(':modal');
  return stepfree
    .all()
    .filter((element) => stepfree.tabbable(element) && !seen.includes(stepfree.number(element)))
    .filter((element) => !(element instanceof HTMLIFrameElement) && (!dialog || dialog.contains(element)))
    .map(stepfree.place);
}

export interface Walk {
  findings: Finding[];
  /** The places the focus stopped at, in order. */
  stops: Rect[];
  /** False when the page had more stops than the program is willing to walk. */
  complete: boolean;
}

export async function keyboard(tab: Tab, width: number, height: number, limit: number): Promise<Walk> {
  const findings: Finding[] = [];
  await tab.run(calm);
  for (const place of await tab.run(onlyForMouse)) findings.push({ rule: 'mouseOnly', ...place, values: {} });

  const expected = await tab.run(() =>
    stepfree
      .all()
      .filter(stepfree.tabbable)
      .map((element) => stepfree.number(element)),
  );
  const visited: Stop[] = [];
  const seen = new Set<number>();
  let complete = false;
  let same = 0;
  let turn: Stop | null = null;
  let nowhere = 0;

  for (let i = 0; i < limit; i++) {
    await tab.press('Tab');
    await tab.run(drawn);
    let stop = await tab.run(whereIsFocus);
    if (!stop) {
      // either the end of the page, or a script that takes the focus away again
      nowhere++;
      if (expected.every((n) => seen.has(n)) || nowhere > expected.length + 1) {
        complete = true;
        break;
      }
      continue;
    }
    const last = visited.at(-1);
    if (stop.frame && last?.number === stop.number) continue;

    if (seen.has(stop.number)) {
      if (nowhere && stop.number === visited[0].number) {
        complete = true;
        break;
      }
      if (
        stop.number === visited[0].number &&
        last?.number !== stop.number &&
        expected.every((n) => seen.has(n))
      ) {
        complete = true;
        break;
      }
      same++;
      if (same === 1) turn = stop;
      if (same < 3) continue;
      // three times around the same places: perhaps Escape lets out
      await tab.press('Escape');
      await tab.press('Tab');
      await sleep(50);
      stop = await tab.run(whereIsFocus);
      if (stop && seen.has(stop.number)) {
        const missed = expected.filter((n) => !seen.has(n)).length;
        if (missed || last?.number === stop.number) {
          const { selector, html, box } = turn ?? stop;
          findings.push({ rule: 'trap', selector, html, box, values: { missed } });
        }
        break;
      }
      same = 0;
      if (!stop) {
        complete = true;
        break;
      }
    }

    seen.add(stop.number);
    visited.push(stop);
    const { selector, html, box } = stop;
    if (stop.hidden) findings.push({ rule: 'focusHidden', selector, html, box, values: {} });
    else if (stop.covered)
      findings.push({ rule: 'focusCovered', selector, html, box, values: { cover: stop.covered } });
    else if (!stop.caret && !stop.frame && !(await focusShows(tab, stop, width, height)))
      findings.push({ rule: 'focusUnseen', selector, html, box, values: {} });
  }
  if (complete) {
    const skipped = await tab.run(passedBy, [...seen]);
    for (const place of skipped)
      findings.push({ rule: 'mouseOnly', variant: 'skipped', ...place, values: {} });
  }
  return { findings, stops: visited.map((stop) => stop.box), complete };
}
