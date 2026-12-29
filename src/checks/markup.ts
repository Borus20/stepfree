/** Faults that can be seen in the page itself: missing names, texts for pictures, language, headings. */
import type { Tab } from '../browser.ts';
import type { Finding, Place, RuleId } from '../finding.ts';

const BUTTONS = [
  'button',
  'link',
  'menuitem',
  'tab',
  'switch',
  'menuitemcheckbox',
  'menuitemradio',
  'option',
];
const FIELDS = ['textbox', 'searchbox', 'combobox', 'listbox', 'checkbox', 'radio', 'slider', 'spinbutton'];

interface Node {
  ignored: boolean;
  role?: { value: string };
  name?: { value: string };
  backendDOMNodeId?: number;
}

/** Buttons, links and fields for which the browser itself has no name to give to a screen reader. */
async function names(tab: Tab): Promise<Finding[]> {
  const { nodes } = await tab.send<{ nodes: Node[] }>('Accessibility.getFullAXTree');
  const found: Finding[] = [];
  for (const node of nodes) {
    const role = node.role?.value ?? '';
    const isField = FIELDS.includes(role);
    if (node.ignored || node.name?.value.trim() || node.backendDOMNodeId === undefined) continue;
    if (!isField && !BUTTONS.includes(role)) continue;
    const place = await tab.runOn(node.backendDOMNodeId, (element) => {
      if (!(element instanceof Element) || !stepfree.visible(element)) return null;
      // an option is a part of its list, and a list without a name is reported itself
      if (element instanceof HTMLOptionElement) return null;
      return stepfree.place(element);
    });
    if (!place) continue;
    found.push({
      rule: isField ? 'field' : 'nameless',
      variant: isField ? undefined : role === 'link' ? 'link' : 'button',
      ...place,
      values: {},
    });
  }
  return found;
}

function inspect(): (Place & { rule: RuleId; variant?: string; values?: Record<string, string | number> })[] {
  const { all, place, visible } = stepfree;
  const found: ReturnType<typeof inspect> = [];
  const add = (
    rule: RuleId,
    element: Element,
    values: Record<string, string | number> = {},
    variant?: string,
  ) => found.push({ rule, variant, values, ...place(element) });
  const text = (element: Element | null) => (element?.textContent ?? '').trim();

  for (const image of all('img, input[type=image], [role=img], svg[role=img]')) {
    if (!visible(image) || image.closest('[aria-hidden=true], [role=presentation], [role=none]')) continue;
    const named = image.getAttribute('aria-label')?.trim() || image.hasAttribute('aria-labelledby');
    if (named || image.getAttribute('title')?.trim()) continue;
    const alt = image.getAttribute('alt');
    if (image instanceof HTMLImageElement) {
      if (alt === null) add('image', image);
      else if (/^[\w %()-]+\.(jpe?g|png|gif|webp|avif|svg)$/i.test(alt.trim()))
        add('image', image, { alt }, 'file');
    } else if (!alt?.trim() && !text(image.querySelector('title'))) add('image', image);
  }

  for (const field of all('input, textarea')) {
    const input = field as HTMLInputElement;
    if (!input.placeholder?.trim() || !visible(input) || input.labels?.length) continue;
    if (input.hasAttribute('aria-label') || input.hasAttribute('aria-labelledby') || input.title) continue;
    add('placeholder', input, { text: input.placeholder });
  }

  for (const frame of all('iframe')) {
    if (visible(frame) && !frame.getAttribute('title')?.trim() && !frame.getAttribute('aria-label')?.trim())
      add('frame', frame);
  }

  for (const attribute of ['aria-labelledby', 'aria-describedby', 'for']) {
    for (const element of all(`[${attribute}]`)) {
      const root = element.getRootNode() as Document | ShadowRoot;
      const missing = element
        .getAttribute(attribute)!
        .split(/\s+/)
        .filter((id) => id && !root.getElementById(id));
      if (missing.length && visible(element)) add('reference', element, { attribute, id: missing[0] });
    }
  }

  const viewport = document.querySelector('meta[name=viewport]');
  const content = viewport?.getAttribute('content') ?? '';
  const most = Number(/maximum-scale\s*=\s*([\d.]+)/.exec(content)?.[1] ?? 10);
  if (/user-scalable\s*=\s*(no|0)/.test(content) || most < 2) add('zoom', viewport!);

  for (const element of all('audio[autoplay], video[autoplay]')) {
    const media = element as HTMLMediaElement;
    if (!media.muted && !media.hasAttribute('muted') && !(media.duration <= 3)) add('sound', media);
  }

  const root = document.documentElement;
  const sample = (document.body?.innerText ?? '').slice(0, 20_000);
  const language = root.lang.trim().toLowerCase().split('-')[0];
  if (!language) add('language', root);
  else {
    // only writing systems that belong to few languages can be told apart with certainty
    const letters = sample.match(/\p{L}/gu)?.length ?? 0;
    const share = (script: RegExp) => (sample.match(script)?.length ?? 0) / Math.max(1, letters);
    const scripts: [RegExp, string[]][] = [
      [/\p{Script=Cyrillic}/gu, ['ru', 'uk', 'bg', 'sr', 'be', 'mk', 'kk', 'ky', 'mn', 'tg', 'uz', 'tt']],
      [/\p{Script=Arabic}/gu, ['ar', 'fa', 'ur', 'ps', 'ckb', 'ug', 'sd', 'ku']],
      [/\p{Script=Hebrew}/gu, ['he', 'yi', 'iw']],
      [/\p{Script=Greek}/gu, ['el']],
      [/\p{Script=Hangul}/gu, ['ko']],
      [/[\p{Script=Hiragana}\p{Script=Katakana}]/gu, ['ja']],
      [/\p{Script=Thai}/gu, ['th']],
      [/\p{Script=Devanagari}/gu, ['hi', 'mr', 'ne', 'sa', 'kok', 'mai', 'bho']],
    ];
    const other = scripts.find(([script, languages]) => share(script) > 0.6 && !languages.includes(language));
    if (letters > 80 && other) add('language', root, { lang: root.lang }, 'wrong');
  }
  if (!document.title.trim()) add('title', root);

  const headings = all('h1, h2, h3, h4, h5, h6, [role=heading]').filter(visible);
  const levelOf = (h: Element) => Number(h.getAttribute('aria-level') ?? /\d/.exec(h.tagName)?.[0] ?? 2);
  if (!headings.some((h) => levelOf(h) === 1)) add('headings', document.body, {}, 'none');
  headings.forEach((heading, i) => {
    const before = i ? levelOf(headings[i - 1]) : 0;
    if (before && levelOf(heading) > before + 1)
      add('headings', heading, { from: before, to: levelOf(heading) }, 'jump');
  });
  if (!all('main, [role=main]').some(visible)) add('main', document.body);

  return found;
}

export async function markup(tab: Tab): Promise<Finding[]> {
  const whole: RuleId[] = ['zoom', 'language', 'title', 'main'];
  const seen = (await tab.run(inspect)).map((finding) => ({
    ...finding,
    values: finding.values ?? {},
    box: whole.includes(finding.rule) || finding.variant === 'none' ? null : finding.box,
  }));
  return [...(await names(tab)), ...seen];
}
