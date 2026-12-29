import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LANGUAGES } from '../src/texts/index.ts';

const names = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

function strings(value: object, path = ''): [string, string][] {
  return Object.entries(value).flatMap(([key, inner]) =>
    typeof inner === 'string' ? [[`${path}${key}`, inner]] : strings(inner, `${path}${key}/`),
  ) as [string, string][];
}

test('every translation keeps the words that are filled in', () => {
  const english = strings(LANGUAGES.en);
  for (const [language, texts] of Object.entries(LANGUAGES)) {
    const translated = new Map(strings(texts));
    for (const [key, text] of english) {
      assert.deepEqual(names(translated.get(key) ?? ''), names(text), `${language}: ${key}`);
      if (language !== 'en' && text.length > 25)
        assert.notEqual(translated.get(key), text, `${language}: ${key} is not translated`);
    }
  }
});
