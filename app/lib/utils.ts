import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const yekan = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه'];

const dahgan = [
  '',
  '',
  'بیست',
  'سی',
  'چهل',
  'پنجاه',
  'شصت',
  'هفتاد',
  'هشتاد',
  'نود',
];

const dahyek = [
  'ده',
  'یازده',
  'دوازده',
  'سیزده',
  'چهارده',
  'پانزده',
  'شانزده',
  'هفده',
  'هجده',
  'نوزده',
];

const sadgan = [
  '',
  'یکصد',
  'دویست',
  'سیصد',
  'چهارصد',
  'پانصد',
  'ششصد',
  'هفتصد',
  'هشتصد',
  'نهصد',
];

const baseName = ['', 'هزار', 'میلیون', 'میلیارد', 'تریلیون'];

function threeDigitToWords(num: number): string {
  if (num === 0) return '';

  const sad = Math.floor(num / 100);
  const dah = Math.floor((num % 100) / 10);
  const yek = num % 10;

  const parts: string[] = [];

  if (sad > 0) {
    parts.push(sadgan[sad]);
  }

  if (dah === 1) {
    parts.push(dahyek[yek]);
  } else {
    if (dah > 1) {
      parts.push(dahgan[dah]);
    }
    if (yek > 0) {
      parts.push(yekan[yek]);
    }
  }

  return parts.join(' و ');
}

export function numberToWords(num: number): string {
  if (num === 0) return 'صفر';
  if (num < 0) return 'منفی ' + numberToWords(-num);

  num = Math.floor(num);

  const parts: string[] = [];
  let baseIndex = 0;

  while (num > 0) {
    const threeDigits = num % 1000;
    if (threeDigits > 0) {
      const words = threeDigitToWords(threeDigits);
      if (baseIndex > 0) {
        parts.unshift(`${words} ${baseName[baseIndex]}`);
      } else {
        parts.unshift(words);
      }
    }
    num = Math.floor(num / 1000);
    baseIndex++;
  }

  return parts.join(' و ') + ' ریال';
}

export function formatNumber(num: number): string {
  return num.toLocaleString('fa-IR');
}

// Latin digits as Persian ones. A dot between two digits is a decimal
// point and becomes «/», the Persian decimal separator («۲/۵»); any other
// dot, such as a sentence's full stop, stays.
export function convertToPersianDigits(num: string | number): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(num)
    .replace(/\d/g, (digit) => persianDigits[Number(digit)])
    .replace(/(?<=[۰-۹])\.(?=[۰-۹])/g, '/');
}

// A number as a numeric field shows it while it is typed: every dot is a
// decimal point, a trailing one included («۲/» before the next digit).
export const toPersianNumberInput = (value: string): string =>
  convertToPersianDigits(value).replace(/\./g, '/');

export function convertToEnDigits(num: string | number): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(num).replace(/[۰-۹]/g, (digit) =>
    String(persianDigits.indexOf(digit))
  );
}

// Text as suggestion lists compare it: trimmed, lowercase, with English
// digits. An input shows Persian digits while a stored code may hold either,
// so both sides go through this.
export function searchKey(text: string): string {
  return convertToEnDigits(text).trim().toLowerCase();
}

// Whether text contains the query, both compared by searchKey.
export function matchesQuery(text: string, query: string): boolean {
  return searchKey(text).includes(searchKey(query));
}

export function persianNumberToText(num: string | number): string {
  const englishNum = convertToEnDigits(num);
  const parsed = parseFloat(englishNum);
  if (isNaN(parsed)) return '';
  return numberToWords(parsed);
}

// Splits a multi-line note into its non-empty lines, one per bullet point.
export const splitNoteLines = (text: string): string[] =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

export const cleanTrailingZeros = (str: string): string => {
  if (str.includes('.') && !str.endsWith('.')) {
    return str.replace(/\.?0+$/, '');
  }
  return str;
};

export const formatRialAmount = (num: string | number): string => {
  const newNum = typeof num === 'number' ? convertToPersianDigits(num) : num;
  return newNum.replace(/(?<=[۰-۹])(?=([۰-۹]{3})+(?![۰-۹]))/g, '٬');
};

export const handleArrowNavigation = (e: React.KeyboardEvent<HTMLElement>) => {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;

  if (e.defaultPrevented) return;

  const cell = (e.target as HTMLElement).closest('td');
  const row = cell?.closest('tr');
  if (!cell || !row) return;

  const col = Array.from(row.children).indexOf(cell);
  const targetRow =
    e.key === 'ArrowUp' ? row.previousElementSibling : row.nextElementSibling;
  const input = targetRow?.children[col]?.querySelector('input');
  if (!input) return;

  e.preventDefault();
  input.focus();
};
