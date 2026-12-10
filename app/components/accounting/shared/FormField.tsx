import { useId, type ReactNode } from 'react';
import { Field, FieldLabel } from '~/components/ui/field';
import { cn } from '~/lib/utils';

// A labelled field of an accounting form. «(اختیاری)» stays on the label
// line, so fields side by side keep their inputs in line.
export default function FormField({
  label,
  optional = false,
  className,
  children,
}: {
  label: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}): ReactNode {
  const labelId = useId();
  return (
    <Field aria-labelledby={labelId} className={cn('gap-2', className)}>
      <FieldLabel id={labelId} className="gap-1 pr-1 text-slate-700">
        {label}
        {optional && (
          <span className="font-normal text-slate-500">(اختیاری)</span>
        )}
      </FieldLabel>
      {children}
    </Field>
  );
}
