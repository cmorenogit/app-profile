import { describe, expect, it } from 'vitest';
import { playgroundStrings } from '../i18n/playground';
import { classifyDigit, counterexample, drawings, rasterize, recognize, training } from '../lib/digits';
import { sortMessage, teach, words, type Message } from '../lib/inbox';
import { review } from '../lib/order';

describe('handwriting', () => {
  it('decodes only the training split and preserves the UCI pixel range', () => {
    expect(training).toHaveLength(3823);
    expect(
      training.every(
        ({ pixels, label }) =>
          pixels.length === 64 && pixels.every((v) => v >= 0 && v <= 16) && label >= 0 && label <= 9,
      ),
    ).toBe(true);
  });
  it.each([
    ['one', 1],
    ['three', 3],
    ['seven', 7],
    ['eight', 8],
  ] as const)('recognizes %s', (key, expected) => {
    expect(recognize(drawings[key])?.digit).toBe(expected);
  });
  it('computes new predictions for freehand input even when translated and resized', () => {
    const line: [number, number][] = [
      [30, 30],
      [45, 12],
      [84, 12],
      [92, 35],
      [28, 103],
      [96, 103],
    ];
    expect(recognize([line])?.digit).toBe(2);
    expect(rasterize([line.map(([x, y]) => [x * 2 + 8, y * 2 + 15])])).toEqual(rasterize([line]));
  });
  it('does not score an empty pad, a tap or a horizontal line', () => {
    expect(recognize([])).toBeNull();
    expect(recognize([[[90, 14]]])).toBeNull();
    expect(
      recognize([
        [
          [10, 10],
          [196, 13],
        ],
      ]),
    ).toBeNull();
  });
  it('shows the actual nearest drawings in distance order', () => {
    const result = classifyDigit(training[212].pixels);
    expect(result.neighbors[0].distance).toBe(0);
    expect(result.neighbors).toHaveLength(5);
    expect(result.neighbors.every((n, i, a) => !i || n.distance >= a[i - 1].distance)).toBe(true);
  });
  it('reproduces the misread eight without training on the answer', () => {
    const r = classifyDigit(counterexample.pixels);
    expect(r.neighbors[0].distance).toBeGreaterThan(0);
    expect(counterexample.label).toBe(8);
    expect(r.digit).toBe(3);
    expect(r.count).toBe(3);
  });
});

describe('payment review', () => {
  it('leaves balances untouched until approval', () => {
    expect(review(3, 'pending').balance).toBe(75);
    expect(review(8, 'rejected').balance).toBe(50);
  });
  it('applies the credit only once and allows undo', () => {
    expect(review(3, 'approved').balance).toBe(50);
    expect(review(8, 'approved').balance).toBe(25);
    expect(review(8, 'approved').balance).toBe(25);
    expect(review(8, 'pending').balance).toBe(50);
  });
  it.each([null, 1, 7])('never applies an unmatched digit %s', (digit) => {
    expect(review(digit, 'approved')).toEqual({ order: undefined, balance: null, approved: false });
  });
});

describe.each(['es', 'en'] as const)('message routing · %s', (lang) => {
  const t = playgroundStrings[lang].train;
  const seeds: Message[] = (['payment', 'delivery'] as const).flatMap((topic) =>
    t[`${topic}Seeds`].map((text) => ({ text, topic })),
  );
  it('learns a correction and transfers it to an unseen phrase', () => {
    const input = t.samples[0];
    expect(sortMessage(seeds, input).topic).toBe('delivery');
    expect(sortMessage(seeds, t.followUp).topic).toBeNull();
    const corrected = teach(seeds, { text: input, topic: 'payment' });
    expect(sortMessage(corrected, input).topic).toBe('payment');
    expect(sortMessage(corrected, t.followUp).topic).toBe('payment');
    expect(sortMessage(corrected, t.samples[1]).topic).toBe('delivery');
    expect(sortMessage(corrected, t.samples[2]).topic).toBeNull();
    expect(seeds).toHaveLength(8);
  });
  it('can replace a training example rather than double counting it', () => {
    const example = seeds[0];
    const updated = teach(seeds, { text: example.text.toUpperCase(), topic: 'delivery' });
    expect(updated).toHaveLength(8);
    expect(sortMessage(updated, example.text).topic).toBe('delivery');
    expect(teach(updated, { text: ' 123 ! ', topic: 'payment' })).toBe(updated);
  });
  it('abstains on a tie and normalizes accents and repeated words', () => {
    expect(words('PAGO pago envío Envio')).toEqual(['pago', 'envio']);
    expect(
      sortMessage(
        [
          { text: 'test', topic: 'delivery' },
          { text: 'test', topic: 'payment' },
        ],
        'test',
      ).topic,
    ).toBeNull();
  });
});
