import { convertToPersianDigits, formatRialAmount } from '~/lib/utils';

// An amount in rials as the accounting pages show it: Persian digits with
// ٬ separators, no unit.
export const formatRials = (amount: number): string =>
  formatRialAmount(convertToPersianDigits(String(amount)));
