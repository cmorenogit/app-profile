import { describe, expect, it } from 'vitest';
import { en } from '../data/home/en';
import { es } from '../data/home/es';

/** Lists every text with its path, so a list with a missing item is caught too. */
function texts(node: unknown, path = ''): [string, string][] {
  if (typeof node === 'string') return [[path, node]];
  return Object.entries(node as object).flatMap(([key, value]) => texts(value, `${path}/${key}`));
}

const placeholders = (text: string) => (text.match(/\{\w+\}|<\w+/g) ?? []).sort();

describe('home copy', () => {
  const spanish = new Map(texts(es));
  const english = new Map(texts(en));

  it('has the same texts in both languages', () => {
    expect([...english.keys()].sort()).toEqual([...spanish.keys()].sort());
  });

  it('keeps placeholders and markup in every translation', () => {
    for (const [path, text] of spanish) {
      expect(placeholders(english.get(path)!), path).toEqual(placeholders(text));
    }
  });
});
