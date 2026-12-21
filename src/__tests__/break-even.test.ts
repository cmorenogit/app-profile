import { describe, expect, it } from 'vitest';
import { breakEven } from '../lib/break-even';

describe('breakEven', () => {
  it('rounds up to whole sales', () => {
    expect(breakEven(75, 300, 6)).toEqual({ needed: 4, net: 150 });
    expect(breakEven(80, 300, 3)).toEqual({ needed: 4, net: -60 });
  });

  it('needs no sales when there is no cost', () => {
    expect(breakEven(75, 0, 0)).toEqual({ needed: 0, net: 0 });
    expect(breakEven(0, 0, 5)).toEqual({ needed: 0, net: 0 });
  });

  it('never covers the cost without margin', () => {
    expect(breakEven(0, 300, 10)).toEqual({ needed: null, net: -300 });
  });
});
