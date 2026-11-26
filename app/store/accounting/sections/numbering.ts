import type { StateCreator } from 'zustand';
import type { AccountingStore, NumberSeries, NumberingSlice } from '../types';

type Counters = NumberingSlice['counters'];

// The next number of `series`, and the counters after taking it. Saving a
// new document writes both in its set().
export const takeNumber = (
  counters: Counters,
  series: NumberSeries
): { number: string; counters: Counters } => ({
  number: String(counters[series]),
  counters: { ...counters, [series]: counters[series] + 1 },
});

export const createNumberingSlice: StateCreator<
  AccountingStore,
  [],
  [],
  NumberingSlice
> = () => ({
  counters: {
    purchase: 1,
    expense: 1,
    receipt: 1,
    payment: 1,
    transfer: 1,
    consumption: 1,
  },
});
