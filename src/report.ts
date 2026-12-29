/** Writes the result as one HTML file that can be opened, sent and printed without anything else. */
import { readFileSync } from 'node:fs';
import type { PageResult } from './check.ts';
import { RULES, type Finding, type Weight } from './finding.ts';
import { group, type Group } from './group.ts';
import { fill, LANGUAGES, type Language } from './texts/index.ts';
import type { RuleText } from './texts/en.ts';

const STYLE = readFileSync(new URL('./report.css', import.meta.url), 'utf8');
const WEIGHTS: Weight[] = ['stop', 'hard', 'advice'];
const MOST_OTHERS = 30;

export interface Result {
  site: string;
  date: Date;
  pages: PageResult[];
  failed: { url: string; reason: string }[];
}

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Code inside an Arabic sentence would otherwise be shown with its brackets and quotes in the wrong order. */
function sentence(text: string, language: Language): string {
  if (language !== 'ar') return escape(text);
  const latin = /[A-Za-z0-9@:<#][\x20-\x7e]*[A-Za-z0-9>)"%]/g;
  let from = 0;
  let html = '';
  for (const { 0: code, index } of text.matchAll(latin)) {
    html += `${escape(text.slice(from, index))}<bdi dir="ltr">${escape(code)}</bdi>`;
    from = index + code.length;
  }
  return html + escape(text.slice(from));
}
const data = (picture: string) => `data:image/webp;base64,${picture}`;

function sentences(finding: Finding, language: Language): { what: string; fix: string } {
  const { rules } = LANGUAGES[language];
  const key = finding.variant ? `${finding.rule}.${finding.variant}` : finding.rule;
  const { what, fix } = rules[key as RuleText];
  const number = new Intl.NumberFormat(language === 'ar' ? 'ar-u-nu-latn' : language, { useGrouping: false });
  const values = Object.fromEntries(
    Object.entries(finding.values).map(([name, value]) => [
      name,
      typeof value === 'number' ? number.format(value) : value,
    ]),
  );
  return { what: fill(what, values), fix };
}

function samples({ rule, values, fix }: Finding, language: Language): string {
  if (rule !== 'contrast') return '';
  const t = LANGUAGES[language];
  const sample = (label: string, color: string | number) => `<div>
      <svg width="76" height="44" aria-hidden="true">
        <rect width="76" height="44" fill="${values.background}"/>
        <text x="38" y="30" fill="${color}">Aa</text>
      </svg>
      <span>${label}<br><bdi dir="ltr">${color}</bdi></span>
    </div>`;
  const better = /#\w{6}/.exec(fix ?? '')?.[0];
  return `<div class="colors">${sample(t.now, values.color)}${better ? sample(t.better, better) : ''}</div>`;
}

function article({ first, others }: Group, language: Language, manyPages: boolean): string {
  const t = LANGUAGES[language];
  const { wcag, level, page } = RULES[first.rule];
  const { what, fix } = sentences(first, language);
  const link = (url: string) => `<a href="${escape(url)}"><bdi dir="ltr">${escape(shortAddress(url))}</bdi></a>`;
  const rest = others
    .slice(0, MOST_OTHERS)
    .map((spot) => `<li>${manyPages ? `${link(spot.url)} ` : ''}<code>${escape(spot.selector)}</code></li>`);
  if (others.length > MOST_OTHERS) rest.push('<li>…</li>');
  const picture = first.picture ? `<div><img src="${data(first.picture)}" alt="${t.picture}"></div>` : '';

  return `<article class="${picture ? '' : 'plain'}">
  <div>
    <h3>${sentence(what, language)}</h3>
    <dl>
      <dt>${t.change}</dt>
      <dd>${sentence(fix, language)}${first.fix ? `<code>${escape(first.fix)}</code>` : ''}${samples(first, language)}</dd>
      <dt>${t.place}</dt>
      <dd>${manyPages ? link(first.url) : ''}<code>${escape(first.selector)}</code></dd>
      <dt>${t.code}</dt>
      <dd><code>${escape(first.html)}</code></dd>
    </dl>
    ${others.length ? `<details><summary>${fill(t.more, { count: others.length })}</summary><ul>${rest.join('')}</ul></details>` : ''}
    <p class="wcag"><a href="https://www.w3.org/WAI/WCAG22/Understanding/${page}">${fill(t.rule, { number: wcag, level })}</a></p>
  </div>
  ${picture}
</article>`;
}

function shortAddress(url: string): string {
  const { pathname, search } = new URL(url);
  return decodeURI(pathname) + search;
}

/** The page with a line from stop to stop. */
function way({ url, title, stops, walked, view }: PageResult, language: Language): string {
  const t = LANGUAGES[language];
  const middle = stops.map(({ x, y, width, height }) => ({
    x: Math.min(view.width - 16, Math.max(16, x + Math.min(width / 2, 90))),
    y: y + height / 2,
  }));
  const line = middle.map(({ x, y }) => `${Math.round(x)},${Math.round(y)}`).join(' ');
  const dots = middle.map(
    ({ x, y }, i) =>
      `<circle cx="${Math.round(x)}" cy="${Math.round(y)}" r="16" fill="#ffcf00" stroke="#17191c" stroke-width="3"/>` +
      `<text x="${Math.round(x)}" y="${Math.round(y) + 6}"${i > 98 ? ' style="font-size:13px"' : ''}>${i + 1}</text>`,
  );
  const count = fill(walked ? t.wayStops : t.wayCut, { count: stops.length });
  const name = title || shortAddress(url);
  return `<div class="way">
  <h3><a href="${escape(url)}">${escape(name)}</a></h3>
  <p>${stops.length ? count : t.wayNone}</p>
  ${
    stops.length
      ? `<div class="map" tabindex="0" role="region" aria-label="${escape(`${t.way}: ${name}`)}">
    <svg viewBox="0 0 ${view.width} ${view.height}" role="img" aria-label="${t.wayPicture}">
      <image href="${data(view.picture)}" width="${view.width}" height="${view.height}" opacity=".55"/>
      <polyline points="${line}" fill="none" stroke="#17191c" stroke-width="7" stroke-linejoin="round"/>
      <polyline points="${line}" fill="none" stroke="#ffcf00" stroke-width="3" stroke-linejoin="round"/>
      ${dots.join('\n      ')}
    </svg>
  </div>`
      : ''
  }
</div>`;
}

export function report({ site, date, pages, failed }: Result, language: Language): string {
  const t = LANGUAGES[language];
  const groups = group(pages);
  const title = escape(fill(t.title, { site }));
  const locale = language === 'ar' ? 'ar-u-nu-latn' : language;
  const parts = WEIGHTS.map((weight) => {
    const own = groups.filter(({ first }) => RULES[first.rule].weight === weight);
    if (!own.length) return '';
    return `<section>
<h2 id="${weight}">${t.weights[weight]} <span class="count">(${own.length})</span></h2>
${own.map((one) => article(one, language, pages.length > 1)).join('\n')}
</section>`;
  });

  return `<!doctype html>
<html lang="${language}" dir="${language === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
${STYLE}</style>
</head>
<body>
<div class="paving"></div>
<header>
  <h1>${title}</h1>
  <dl class="facts">
    <div><dt>${t.date}</dt><dd>${new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(date)}</dd></div>
    <div><dt>${t.pages}</dt><dd>${pages.length}</dd></div>
  </dl>
  <p class="limits">${groups.length ? '' : `<strong>${t.clean}</strong> `}${t.limits}</p>
</header>
<main>
${parts.filter(Boolean).join('\n')}
<section>
<h2>${t.way}</h2>
<p class="limits">${t.wayText}</p>
${pages.map((page) => way(page, language)).join('\n')}
</section>
${
  failed.length
    ? `<section><h2>${t.failed}</h2><ul>${failed.map(({ url, reason }) => `<li>${escape(url)} <code>${escape(reason)}</code></li>`).join('')}</ul></section>`
    : ''
}
</main>
</body>
</html>
`;
}
