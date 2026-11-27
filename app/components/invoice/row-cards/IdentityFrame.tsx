import { useEffect, useRef, type ReactNode } from 'react';
import { Label } from '../../ui/label';
import { cn } from '~/lib/utils';
import { CARD_TEXT_SIZE } from './styles';

type IdentityPart = 'type' | 'code';

const INPUT = cn(
  'h-11 rounded-none border-0 bg-transparent text-slate-900 focus-visible:ring-0',
  CARD_TEXT_SIZE
);

// The looks of the two inputs a frame holds.
export const IDENTITY_TYPE_INPUT = `${INPUT} px-3 font-semibold`;
export const IDENTITY_CODE_INPUT = `${INPUT} px-2 text-center text-slate-700`;

// A row card's type and code side by side in one bordered field: `type` and
// `code` are the inputs (or, read-only, the values) it frames. `autoFocus`
// focuses one of them when the card opens on a row just added.
export default function IdentityFrame({
  typeLabel,
  codeLabel,
  type,
  code,
  autoFocus,
}: {
  typeLabel: string;
  codeLabel: string;
  type: ReactNode;
  code: ReactNode;
  autoFocus?: IdentityPart;
}): ReactNode {
  const fieldRef = useRef<HTMLDivElement>(null);

  // The inputs take no ref, so they are found in the frame: type first, then
  // code.
  useEffect(() => {
    if (!autoFocus) return;
    const inputs = fieldRef.current?.querySelectorAll('input');
    inputs?.[autoFocus === 'type' ? 0 : 1]?.focus();
  }, [autoFocus]);

  return (
    <div
      ref={fieldRef}
      className="flex h-11.5 overflow-hidden rounded-[10px] border border-slate-200 bg-white transition-[border-color,box-shadow] duration-200 hover:border-slate-300 focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-400/25 motion-reduce:transition-none"
    >
      <Label className="flex min-w-0 flex-1 font-normal">
        <span className="sr-only">{typeLabel}</span>
        {type}
      </Label>
      {/* ltr keeps a code like TRV-024 in reading order. */}
      <Label
        dir="ltr"
        className="flex w-24 shrink-0 border-r border-slate-200 bg-slate-50 font-normal"
      >
        <span className="sr-only">{codeLabel}</span>
        {code}
      </Label>
    </div>
  );
}
