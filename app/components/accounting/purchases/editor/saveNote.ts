import { warehouseTitle } from '~/components/warehouse/common';
import { convertToPersianDigits } from '~/lib/utils';
import { settledDraft } from '~/store/accounting/helpers/purchaseDraft';
import {
  lineSummaries,
  purchaseTotals,
} from '~/store/accounting/helpers/purchaseLines';
import { purchaseWarehouse } from '~/store/accounting/helpers/purchases';
import type { MoneyAccount, PurchaseDraft } from '~/store/accounting/types';
import { formatRials } from '../../shared/format';

const ASKS = 'پیش از ثبت تأیید گرفته می‌شود.';

// The line above the save buttons: what saving the draft changes. Saving
// goods asks first, since it changes stock (a حواله مصرف takes it out); an
// expense only moves money.
export function saveNote(
  draft: PurchaseDraft,
  accounts: MoneyAccount[],
  editing: boolean
): string {
  const warehouse = purchaseWarehouse(draft);
  if (!warehouse) {
    const { paid } = purchaseTotals(settledDraft(draft));
    const account = accounts.find((a) => a.id === draft.paidFrom)?.name;
    if (paid <= 0 || !account) {
      return 'این سند موجودی انبار را تغییر نمی‌دهد.';
    }
    // Only the name is converted: the sentence's full stop would become the
    // Persian decimal sign.
    return `این سند موجودی انبار را تغییر نمی‌دهد؛ فقط ${convertToPersianDigits(account)} را ${formatRials(paid)} ریال کم می‌کند.`;
  }

  const title = warehouseTitle(warehouse);
  if (editing) {
    return `ذخیره این سند موجودی «${title}» را مطابق ردیف‌هایش به‌روز می‌کند؛ ${ASKS}`;
  }
  const count = convertToPersianDigits(
    lineSummaries(draft).filter((line) => line.filled).length
  );
  if (draft.kind === 'block') {
    return `ثبت این سند ${count} کوپ تازه به «${title}» اضافه می‌کند؛ ${ASKS}`;
  }
  if (draft.kind === 'consumption') {
    return `ثبت این حواله موجودی ${count} قلم را در «${title}» کم می‌کند؛ ${ASKS}`;
  }
  return `ثبت این سند موجودی ${count} قلم را در «${title}» افزایش می‌دهد؛ ${ASKS}`;
}
