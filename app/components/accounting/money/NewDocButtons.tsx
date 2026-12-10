import type { ReactNode } from 'react';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Button } from '~/components/ui/button';
import { cn } from '~/lib/utils';
import type { MoneyDirection } from '~/store/accounting/types';

// «دریافت جدید» and «پرداخت جدید».
export default function NewDocButtons({
  onNew,
  className,
}: {
  onNew: (direction: MoneyDirection) => void;
  className?: string;
}): ReactNode {
  const button = (
    direction: MoneyDirection,
    label: string,
    icon: ReactNode
  ) => (
    <Button
      onClick={() => onNew(direction)}
      className={cn(
        'h-10 gap-2 rounded-xl bg-brand-800 font-bold text-white hover:bg-brand-900 hover:cursor-pointer',
        className
      )}
    >
      {icon}
      {label}
    </Button>
  );

  return (
    <>
      {button('receipt', 'دریافت جدید', <ArrowDownLeft />)}
      {button('payment', 'پرداخت جدید', <ArrowUpRight />)}
    </>
  );
}
