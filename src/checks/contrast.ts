/**
 * Measures the contrast of text on the pixels that are really behind it, so pictures, gradients and see-through
 * layers count as they look.
 */
import type { Rect, Tab } from '../browser.ts';
import { contrast as ratioOf, hex, mix, readable, type Rgb } from '../color.ts';
import type { Finding, Place } from '../finding.ts';
import type { Picture } from '../png.ts';
import { calm } from './keyboard.ts';

const SCREENS = 14;

interface Text extends Place {
  lines: Rect[];
  color: [number, number, number, number];
  opacity: number;
  large: boolean;
  size: number;
}

/** The texts that are in the window now and were not measured before. */
function textsInWindow(): Text[] {
  const { all, visible, place, rgba, number } = stepfree;
  const done = ((globalThis as any).measured ??= new Set<number>()) as Set<number>;
  const found: Text[] = [];

  for (const element of all('body *')) {
    if (
      done.has(number(element)) ||
      !visible(element) ||
      element.closest('svg, :disabled, [aria-disabled=true]')
    )
      continue;
    const field = element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement;
    const own = [...element.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim());
    const placeholder = field && !element.value && element.placeholder.trim();
    if (!own.length && !placeholder && !(field && element.value.trim() && element.type !== 'range')) continue;
    if (element instanceof HTMLInputElement && ['checkbox', 'radio', 'color', 'range'].includes(element.type))
      continue;

    const rects: DOMRect[] = [];
    if (field) rects.push(element.getBoundingClientRect());
    for (const node of own) {
      const range = document.createRange();
      range.selectNodeContents(node);
      rects.push(...range.getClientRects());
    }
    const lines = rects
      .filter((r) => r.width > 2 && r.height > 4)
      .filter((r) => r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth)
      .slice(0, 3);
    if (!lines.length) continue;
    const { x, y, width, height } = lines[0];
    const root = element.getRootNode() as Document | ShadowRoot;
    const top = root.elementFromPoint(x + width / 2, y + height / 2);
    if (!top || !(element.contains(top) || top.contains(element))) continue;

    done.add(number(element));
    const style = getComputedStyle(element);
    const color = placeholder ? getComputedStyle(element, '::placeholder').color : style.webkitTextFillColor;
    let opacity = 1;
    for (let e: Element | null = element; e; e = e.parentElement)
      opacity *= Number(getComputedStyle(e).opacity);
    const size = parseFloat(style.fontSize);
    found.push({
      ...place(element),
      lines: lines.map((r) => ({ x: r.x, y: r.y, width: r.width, height: r.height })),
      color: rgba(color),
      opacity,
      size: Math.round(size * 10) / 10,
      large: size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700),
    });
  }
  return found;
}

function hideText(hidden: boolean): Promise<void> {
  const id = 'stepfree-hide-text';
  document.getElementById(id)?.remove();
  if (hidden) {
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `*, *::before, *::after, *::placeholder {
      color: transparent !important;
      -webkit-text-fill-color: transparent !important;
      -webkit-text-stroke-color: transparent !important;
      text-shadow: none !important;
      text-decoration-color: transparent !important;
      caret-color: transparent !important;
      transition: none !important;
    }`;
    document.head.append(style);
  }
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

/** What is behind the letters: one colour for each pixel that a letter covers. */
function behind(text: Text, shown: Picture, bare: Picture): Rgb[] {
  const colors: Rgb[] = [];
  for (const line of text.lines) {
    const right = Math.min(shown.width, Math.ceil(line.x + line.width));
    const bottom = Math.min(shown.height, Math.ceil(line.y + line.height));
    for (let y = Math.floor(line.y); y < bottom; y++) {
      for (let x = Math.floor(line.x); x < right; x++) {
        const i = (y * shown.width + x) * 4;
        const { data } = bare;
        const change =
          Math.abs(shown.data[i] - data[i]) +
          Math.abs(shown.data[i + 1] - data[i + 1]) +
          Math.abs(shown.data[i + 2] - data[i + 2]);
        if (change > 5) colors.push([data[i], data[i + 1], data[i + 2]]);
      }
    }
  }
  return colors;
}

function judge(text: Text, shown: Picture, bare: Picture): Finding | null {
  const alpha = text.color[3] * text.opacity;
  if (alpha < 0.05) return null;
  const pixels = behind(text, shown, bare);
  if (pixels.length < 12) return null;
  const own = text.color.slice(0, 3) as Rgb;
  const measured = pixels
    .map((under) => ({ under, ratio: ratioOf(mix(own, under, alpha), under) }))
    .sort((a, b) => a.ratio - b.ratio);
  // the worst tenth is left out: it may be the edge of a neighbour
  const worst = measured[Math.floor(measured.length * 0.1)];
  const middle = measured[measured.length >> 1];
  const wanted = text.large ? 3 : 4.5;
  if (worst.ratio >= wanted - 0.005) return null;

  const varied = middle.ratio - worst.ratio > 0.8;
  const now = mix(own, worst.under, alpha).map(Math.round) as Rgb;
  const better = varied ? null : readable(now, worst.under, wanted);
  return {
    rule: 'contrast',
    variant: varied ? 'picture' : undefined,
    selector: text.selector,
    html: text.html,
    box: text.box,
    values: {
      // rounded down, so that 4.49 does not look like a pass
      ratio: Math.floor(worst.ratio * 100) / 100,
      wanted,
      color: hex(now),
      background: hex(worst.under),
      size: text.size,
    },
    fix: better ? `color: ${hex(better)};` : undefined,
  };
}

export async function contrast(tab: Tab, width: number, height: number): Promise<Finding[]> {
  const found: Finding[] = [];
  await tab.run(calm);
  for (let screen = 0; screen < SCREENS; screen++) {
    // screens overlap a little, or a line cut by the edge would never be seen whole
    const more = await tab.run(
      (y) => {
        scrollTo(0, y);
        return Math.abs(scrollY - y) < 2;
      },
      screen * (height - 80),
    );
    if (!more && screen > 0 && (await tab.run(() => scrollY)) <= (screen - 1) * (height - 80)) break;
    await tab.run(hideText, false);
    const texts = await tab.run(textsInWindow);
    if (texts.length) {
      const { x, y } = await tab.run(() => ({ x: scrollX, y: scrollY }));
      const shown = await tab.look({ x, y, width, height });
      await tab.run(hideText, true);
      const bare = await tab.look({ x, y, width, height });
      await tab.run(hideText, false);
      for (const text of texts) {
        const finding = judge(text, shown, bare);
        if (finding) found.push(finding);
      }
    }
    if (!more) break;
  }
  await tab.run(() => scrollTo(0, 0));
  return found;
}
