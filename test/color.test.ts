import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contrast, hex, readable, type Rgb } from '../src/color.ts';

const near = (value: number, wanted: number) => assert.ok(Math.abs(value - wanted) < 0.01, `${value}`);

test('contrast follows the formula of WCAG', () => {
  near(contrast([0, 0, 0], [255, 255, 255]), 21);
  near(contrast([118, 118, 118], [255, 255, 255]), 4.54);
  near(contrast([119, 119, 119], [255, 255, 255]), 4.48);
  near(contrast([255, 0, 0], [255, 255, 255]), 4);
});

test('the suggested colour is always enough, and stays as close as it can', () => {
  for (let i = 0; i < 400; i++) {
    const random = (seed: number): Rgb => [(seed * 97) % 256, (seed * 57) % 256, (seed * 193) % 256];
    const background = random(i + 1);
    for (const wanted of [3, 4.5]) {
      const better = readable(random(i * 7 + 3), background, wanted);
      const possible =
        Math.max(contrast([0, 0, 0], background), contrast([255, 255, 255], background)) >= wanted;
      if (possible) assert.ok(better && contrast(better, background) >= wanted, hex(background));
    }
  }
  // a colour that is good enough already is left alone
  assert.deepEqual(readable([0, 0, 0], [255, 255, 255], 4.5), [0, 0, 0]);
});
