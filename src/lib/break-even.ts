export interface BreakEven {
  /** Sales needed to cover the cost. `null` when the margin can never cover it. */
  needed: number | null;
  /** What is left after paying the cost with the given sales. Negative if it falls short. */
  net: number;
}

export function breakEven(margin: number, cost: number, sales: number): BreakEven {
  const needed = cost === 0 ? 0 : margin === 0 ? null : Math.ceil(cost / margin);
  return { needed, net: margin * sales - cost };
}
