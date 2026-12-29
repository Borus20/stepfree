/** Puts the same fault from many places together: it is usually corrected in one template or one style. */
import type { PageResult } from './check.ts';
import { RULE_IDS, RULES, type Finding } from './finding.ts';

export interface Spot extends Finding {
  url: string;
  picture?: string;
}

export interface Group {
  /** The place that is shown, with a picture if there is one. */
  first: Spot;
  others: Spot[];
}

const ORDER = ['stop', 'hard', 'advice'];

function sameness(finding: Finding): string {
  const { rule, variant, html, values } = finding;
  if (rule === 'contrast' && !variant) return `${rule} ${values.color} ${values.background}`;
  if (rule === 'headings' || rule === 'reference') return `${rule} ${JSON.stringify(values)}`;
  const tag = /^<([\w-]+)/.exec(html)?.[1];
  const names = /\sclass="([^"]*)"/.exec(html)?.[1] ?? '';
  return `${rule} ${variant} ${tag} ${names}`;
}

export function group(pages: PageResult[]): Group[] {
  const groups = new Map<string, Spot[]>();
  for (const { url, findings } of pages) {
    for (const finding of findings) {
      const key = sameness(finding);
      groups.set(key, [...(groups.get(key) ?? []), { ...finding, url }]);
    }
  }
  return [...groups.values()]
    .map((spots) => {
      const first = spots.find((spot) => spot.picture) ?? spots[0];
      return { first, others: spots.filter((spot) => spot !== first) };
    })
    .sort(
      (a, b) =>
        ORDER.indexOf(RULES[a.first.rule].weight) - ORDER.indexOf(RULES[b.first.rule].weight) ||
        RULE_IDS.indexOf(a.first.rule) - RULE_IDS.indexOf(b.first.rule) ||
        b.others.length - a.others.length,
    );
}
