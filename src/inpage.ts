/**
 * Small helpers that are installed in the page before the checks run. Everything inside `install` runs in the browser.
 */
import type { Place } from './finding.ts';

export interface Helpers {
  place(element: Element): Place;
  selector(element: Element): string;
  visible(element: Element): boolean;
  /** Everything on the page, open shadow roots included. */
  all(css?: string): Element[];
  rgba(color: string): [number, number, number, number];
  number(element: Element): number;
  element(number: number): Element | undefined;
  active(): Element | null;
  /** Can be reached with the Tab key, as far as the markup tells. */
  tabbable(element: Element): boolean;
}

declare global {
  var stepfree: Helpers;
}

export function install(): void {
  const canvas = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true })!;
  const numbers = new WeakMap<Element, number>();
  const elements: Element[] = [];

  function selector(element: Element): string {
    const root = element.getRootNode() as Document | ShadowRoot;
    const parts: string[] = [];
    for (let e: Element | null = element; e; e = e.parentElement) {
      // ids with many digits are usually made by a program and change with every visit
      if (e.id && !/\d{3}|[:.]/.test(e.id) && root.querySelectorAll(`#${CSS.escape(e.id)}`).length === 1) {
        parts.unshift(`#${CSS.escape(e.id)}`);
        break;
      }
      const same = [...(e.parentElement?.children ?? [])].filter((other) => other.tagName === e.tagName);
      const tag = e.tagName.toLowerCase();
      parts.unshift(same.length > 1 ? `${tag}:nth-of-type(${same.indexOf(e) + 1})` : tag);
      if (root.querySelectorAll(parts.join(' > ')).length === 1) break;
    }
    const own = parts.join(' > ');
    return root instanceof ShadowRoot ? `${selector(root.host)} >>> ${own}` : own;
  }

  function visible(element: Element): boolean {
    const { width, height } = element.getBoundingClientRect();
    if (width < 1 || height < 1) return false;
    return element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  }

  function all(css = '*', root: Document | ShadowRoot = document): Element[] {
    const found = [...root.querySelectorAll(css)];
    for (const element of root.querySelectorAll('*')) {
      if (element.shadowRoot) found.push(...all(css, element.shadowRoot));
    }
    return found;
  }

  function place(element: Element): Place {
    const { x, y, width, height } = element.getBoundingClientRect();
    const shallow = element.cloneNode(false) as Element;
    for (const name of ['srcset', 'style', 'd', 'nonce', 'integrity']) {
      if ((shallow.getAttribute(name)?.length ?? 0) > 60) shallow.removeAttribute(name);
    }
    const src = shallow.getAttribute('src');
    if (src?.startsWith('data:')) shallow.setAttribute('src', 'data:…');
    const large = element.matches('html, body, main, select');
    const text = (large ? '' : (element.textContent ?? '')).replace(/\s+/g, ' ').trim();
    const short = text.length > 60 ? `${text.slice(0, 60)}…` : text;
    let html = shallow.outerHTML;
    const end = html.lastIndexOf('</');
    if (end > 0)
      html = html.slice(0, end) + short.replace(/&/g, '&amp;').replace(/</g, '&lt;') + html.slice(end);
    return {
      selector: selector(element),
      html: html.length > 320 ? `${html.slice(0, 320)}…` : html,
      box: { x: x + scrollX, y: y + scrollY, width, height },
    };
  }

  function rgba(color: string): [number, number, number, number] {
    canvas.clearRect(0, 0, 1, 1);
    canvas.fillStyle = '#000';
    canvas.fillStyle = color;
    canvas.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  }

  function number(element: Element): number {
    let n = numbers.get(element);
    if (n === undefined) {
      n = elements.push(element) - 1;
      numbers.set(element, n);
    }
    return n;
  }

  function active(): Element | null {
    let e = document.activeElement;
    while (e?.shadowRoot?.activeElement) e = e.shadowRoot.activeElement;
    return e === document.body || e === document.documentElement ? null : e;
  }

  function tabbable(element: Element): boolean {
    const e = element as HTMLElement;
    if (e.tabIndex < 0 || e.matches(':disabled') || e.closest('[inert]') || !visible(e)) return false;
    if (e instanceof HTMLInputElement && e.type === 'radio' && e.name && !e.checked) {
      // a group of radio buttons is one stop
      const group = [...document.querySelectorAll<HTMLInputElement>('input[type=radio]')].filter(
        (other) => other.name === e.name && other.form === e.form,
      );
      return !group.some((other) => other.checked) && group[0] === e;
    }
    return true;
  }

  globalThis.stepfree = {
    place,
    selector,
    visible,
    all,
    rgba,
    number,
    element: (n) => elements[n],
    active,
    tabbable,
  };
}
