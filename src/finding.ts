import type { Rect } from './browser.ts';

/**
 * Every fault the program knows. `weight` says how much it matters to a person: "stop" means that somebody cannot go
 * on at all, "hard" that it takes effort, "advice" that it is no breach of WCAG but would help.
 */
export const RULES = {
  trap: { wcag: '2.1.2', level: 'A', weight: 'stop', page: 'no-keyboard-trap' },
  mouseOnly: { wcag: '2.1.1', level: 'A', weight: 'stop', page: 'keyboard' },
  nameless: { wcag: '4.1.2', level: 'A', weight: 'stop', page: 'name-role-value' },
  field: { wcag: '3.3.2', level: 'A', weight: 'stop', page: 'labels-or-instructions' },
  focusUnseen: { wcag: '2.4.7', level: 'AA', weight: 'hard', page: 'focus-visible' },
  focusCovered: { wcag: '2.4.11', level: 'AA', weight: 'hard', page: 'focus-not-obscured-minimum' },
  focusHidden: { wcag: '2.4.3', level: 'A', weight: 'hard', page: 'focus-order' },
  placeholder: { wcag: '3.3.2', level: 'A', weight: 'hard', page: 'labels-or-instructions' },
  image: { wcag: '1.1.1', level: 'A', weight: 'hard', page: 'non-text-content' },
  frame: { wcag: '4.1.2', level: 'A', weight: 'hard', page: 'name-role-value' },
  reference: { wcag: '1.3.1', level: 'A', weight: 'hard', page: 'info-and-relationships' },
  contrast: { wcag: '1.4.3', level: 'AA', weight: 'hard', page: 'contrast-minimum' },
  narrow: { wcag: '1.4.10', level: 'AA', weight: 'hard', page: 'reflow' },
  spacing: { wcag: '1.4.12', level: 'AA', weight: 'hard', page: 'text-spacing' },
  zoom: { wcag: '1.4.4', level: 'AA', weight: 'hard', page: 'resize-text' },
  target: { wcag: '2.5.8', level: 'AA', weight: 'hard', page: 'target-size-minimum' },
  motion: { wcag: '2.2.2', level: 'A', weight: 'hard', page: 'pause-stop-hide' },
  sound: { wcag: '1.4.2', level: 'A', weight: 'hard', page: 'audio-control' },
  language: { wcag: '3.1.1', level: 'A', weight: 'hard', page: 'language-of-page' },
  title: { wcag: '2.4.2', level: 'A', weight: 'hard', page: 'page-titled' },
  headings: { wcag: '1.3.1', level: 'A', weight: 'advice', page: 'info-and-relationships' },
  main: { wcag: '2.4.1', level: 'A', weight: 'advice', page: 'bypass-blocks' },
} as const;

export type RuleId = keyof typeof RULES;
export type Weight = (typeof RULES)[RuleId]['weight'];
export const RULE_IDS = Object.keys(RULES) as RuleId[];

export interface Finding {
  rule: RuleId;
  /** Which sentence describes the case when a rule has more than one. */
  variant?: string;
  selector: string;
  /** The opening tag and the beginning of the text. */
  html: string;
  /** Place on the page, for the picture. */
  box: Rect | null;
  values: Record<string, string | number>;
  /** The changed code, when the program can tell what it should be. */
  fix?: string;
}

/** What the functions that run in the page say about an element. */
export interface Place {
  selector: string;
  html: string;
  box: Rect;
}
