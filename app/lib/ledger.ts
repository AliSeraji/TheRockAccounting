// Shared by the append-only logs: the money ledger now, the stock log later.
// Neither edits what it has written, so a document that changes is restated:
// what it held is reversed, then its new lines are written.

export interface RestateOptions<L> {
  // Lines with the same key hold the same thing, e.g. one account on one date.
  keyOf: (line: L) => string;
  amountOf: (line: L) => number;
  // Amounts are compared after rounding to this many decimals.
  decimals: number;
}

// Cancels what a document held under one key. `line` is one of the held lines
// with that key, to say what is being reversed.
export type Reversal<L> = { line: L; amount: number };

export type Restatement<L> = { reversals: Reversal<L>[]; postings: L[] };

const round = (amount: number, decimals: number): number =>
  parseFloat(amount.toFixed(decimals));

// Each key's total, rounded. Keys that total zero drop out.
function totals<L>(
  lines: L[],
  { keyOf, amountOf, decimals }: RestateOptions<L>
): Map<string, Reversal<L>> {
  const sums = new Map<string, Reversal<L>>();
  for (const line of lines) {
    const key = keyOf(line);
    const previous = sums.get(key);
    sums.set(key, {
      line: previous?.line ?? line,
      amount: (previous?.amount ?? 0) + amountOf(line),
    });
  }
  const result = new Map<string, Reversal<L>>();
  for (const [key, sum] of sums) {
    const amount = round(sum.amount, decimals);
    if (amount !== 0) result.set(key, { line: sum.line, amount });
  }
  return result;
}

const sameTotals = <L>(
  a: Map<string, Reversal<L>>,
  b: Map<string, Reversal<L>>
): boolean =>
  a.size === b.size &&
  [...a].every(([key, { amount }]) => b.get(key)?.amount === amount);

// What to write so that a document holding `held` holds `wanted` instead.
// Null when both already total the same per key. Otherwise every key `held`
// totals to is reversed, then each non-zero `wanted` line is written.
export function restate<L>(
  held: L[],
  wanted: L[],
  options: RestateOptions<L>
): Restatement<L> | null {
  const before = totals(held, options);
  if (sameTotals(before, totals(wanted, options))) return null;
  return {
    reversals: [...before.values()].map(({ line, amount }) => ({
      line,
      amount: -amount,
    })),
    postings: wanted.filter(
      (line) => round(options.amountOf(line), options.decimals) !== 0
    ),
  };
}
