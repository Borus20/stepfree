/** What happens to the page on a narrow screen, with wider spaced text, under a thumb and when it moves. */
import { sleep, type Tab } from '../browser.ts';
import type { Finding, Place } from '../finding.ts';

/** Targets smaller than 24 by 24 pixels that have a neighbour too close, as WCAG 2.5.8 counts it. */
function smallTargets(): (Place & { width: number; height: number })[] {
  const { all, visible, place } = stepfree;
  const targets = all(
    'a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [role=checkbox], [role=radio], [role=switch], [role=tab], [role=menuitem]',
  )
    .filter((element) => visible(element) && !element.matches(':disabled'))
    .map((element) => {
      const own = element.getBoundingClientRect();
      // pressing the label works too
      const label = element instanceof HTMLInputElement ? element.labels?.[0]?.getBoundingClientRect() : null;
      const box = label && label.width * label.height > own.width * own.height ? label : own;
      return { element, box, small: box.width < 23.5 || box.height < 23.5 };
    });

  const inSentence = (element: Element) => {
    if (getComputedStyle(element).display !== 'inline') return false;
    const around = element.parentElement;
    const words = (node: Element | null) => (node?.textContent ?? '').replace(/\s+/g, ' ').trim().length;
    const links = [...(around?.querySelectorAll('a, button') ?? [])].reduce(
      (sum, link) => sum + words(link),
      0,
    );
    return words(around) - links > 12;
  };

  return targets
    .filter(({ element, box, small }) => {
      if (!small || inSentence(element)) return false;
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      return targets.some((other) => {
        if (other.element === element || other.element.contains(element) || element.contains(other.element))
          return false;
        const b = other.box;
        const ox = b.x + b.width / 2;
        const oy = b.y + b.height / 2;
        if (other.small && Math.hypot(ox - x, oy - y) < 24) return true;
        const dx = Math.max(b.left - x, 0, x - b.right);
        const dy = Math.max(b.top - y, 0, y - b.bottom);
        return Math.hypot(dx, dy) < 12;
      });
    })
    .map(({ element, box }) => ({
      ...place(element),
      width: Math.round(box.width),
      height: Math.round(box.height),
    }));
}

export async function targets(tab: Tab): Promise<Finding[]> {
  const small = await tab.run(smallTargets);
  return small.map(({ width, height, ...place }) => ({
    rule: 'target',
    ...place,
    values: { width, height },
  }));
}

/** Marks everything in which text is cut off now, and returns what was not marked by the call before. */
function cutText(first: boolean): Place[] {
  const { all, visible, place, number } = stepfree;
  const known = ((globalThis as any).cutBefore ??= new Set<number>()) as Set<number>;
  const found: Element[] = [];
  for (const element of all('body *')) {
    if (!visible(element) || !element.textContent?.trim() || element.closest('svg')) continue;
    if (element.closest('[aria-hidden=true]')) continue;
    const style = getComputedStyle(element);
    const hides = (value: string) => value === 'hidden' || value === 'clip';
    const down = hides(style.overflowY) && element.scrollHeight > element.clientHeight + 3;
    const across = hides(style.overflowX) && element.scrollWidth > element.clientWidth + 3;
    if ((!down && !across) || element.clientHeight < 8 || element.clientWidth < 8) continue;
    if (first) known.add(number(element));
    else if (!known.has(number(element))) found.push(element);
  }
  return found
    .filter((element) => !found.some((other) => other !== element && element.contains(other)))
    .map(place);
}

/** The spacing a reader may choose according to WCAG 1.4.12. */
function widerSpacing(): void {
  const style = document.createElement('style');
  style.textContent = `* {
    line-height: 1.5 !important;
    letter-spacing: 0.12em !important;
    word-spacing: 0.16em !important;
  }
  p { margin-bottom: 2em !important; }`;
  document.head.append(style);
}

export async function spacing(tab: Tab): Promise<Finding[]> {
  await tab.run(cutText, true);
  await tab.run(widerSpacing);
  await sleep(150);
  const cut = await tab.run(cutText, false);
  return cut.map((place) => ({ rule: 'spacing', ...place, values: {} }));
}

/** What sticks out when the window is 320 pixels wide: a phone, or a computer with the page enlarged to 400%. */
function tooWide(): { width: number; places: Place[] } {
  const { all, visible, place } = stepfree;
  const page = Math.max(document.documentElement.scrollWidth, document.body?.scrollWidth ?? 0);
  const cutsPage = [document.documentElement, document.body].some((e) =>
    ['hidden', 'clip'].includes(getComputedStyle(e).overflowX),
  );
  if (page <= innerWidth + 1 && !cutsPage) return { width: page, places: [] };

  const scrolls = (element: Element) => {
    for (let e = element.parentElement; e && e !== document.body; e = e.parentElement) {
      if (getComputedStyle(e).overflowX !== 'visible') return true;
    }
    return false;
  };
  const wide = all('body *').filter((element) => {
    // tables, code and pictures of data may be wider than the screen
    if (element.closest('table, pre, svg, canvas, [aria-hidden=true]') || !visible(element)) return false;
    const { left, right } = element.getBoundingClientRect();
    if (right <= innerWidth + 1 || left >= innerWidth - 10 || right < 0) return false;
    const matters = element.textContent?.trim() || element.matches('img, input, select, button, video');
    return Boolean(matters) && !scrolls(element);
  });
  const last = wide.filter((element) => !wide.some((other) => other !== element && element.contains(other)));
  const width = Math.round(Math.max(page, ...last.map((e) => e.getBoundingClientRect().right)));
  return { width, places: last.slice(0, 5).map(place) };
}

export async function narrow(tab: Tab): Promise<Finding[]> {
  await tab.size(320, 640);
  await sleep(350);
  const { width, places } = await tab.run(tooWide);
  if (width <= 321) return [];
  return places.map((place) => ({ rule: 'narrow', ...place, values: { width } }));
}

/** Endless animations that go on although the visitor has asked the system for less movement. */
function moving(): Place[] {
  const elements = document
    .getAnimations()
    .filter((animation) => animation.playState === 'running')
    .filter((animation) => animation.effect?.getComputedTiming().endTime === Infinity)
    .map((animation) => (animation.effect as KeyframeEffect).target)
    .filter((element): element is Element => element !== null && stepfree.visible(element))
    .filter((element) => element.getBoundingClientRect().width >= 16);
  return [...new Set(elements)].map(stepfree.place);
}

export async function motion(tab: Tab): Promise<Finding[]> {
  const features = [{ name: 'prefers-reduced-motion', value: 'reduce' }];
  await tab.send('Emulation.setEmulatedMedia', { features });
  await sleep(200);
  const places = await tab.run(moving);
  await tab.send('Emulation.setEmulatedMedia', { features: [] });
  return places.map((place) => ({ rule: 'motion', ...place, values: {} }));
}
