import type { MoneyDirection, MoneyMethod } from '~/store/accounting/types';

// How the receipt and payment forms word each part.
export interface MoneyFormText {
  title: string;
  editTitle: string;
  person: string;
  personPlaceholder: string;
  instruments: string;
  // The account field of each method that has one: where the money went,
  // or came from.
  account: Partial<Record<MoneyMethod, string>>;
  allocations: string;
  allocationHint: string;
  pickPersonFirst: string;
  nothingOpen: string;
  // The settled document's column and this document's share of it.
  docColumn: string;
  share: string;
  // What isn't allocated: money on account, or paid in advance.
  unallocated: string;
  total: string;
  submit: string;
}

export const FORM_TEXT: Record<MoneyDirection, MoneyFormText> = {
  receipt: {
    title: 'دریافت جدید',
    editTitle: 'ویرایش دریافت',
    person: 'از شخص',
    personPlaceholder: 'نام مشتری را بنویسید و از فهرست انتخاب کنید',
    instruments: 'روش‌های دریافت',
    account: { cash: 'به صندوق', transfer: 'به حساب' },
    allocations: 'تخصیص به فاکتورهای باز',
    allocationHint:
      'از قدیمی‌ترین فاکتور خودکار پر می‌شود؛ هر مبلغ را می‌توانید تغییر دهید.',
    pickPersonFirst: 'پس از انتخاب شخص، فاکتورهای باز او این‌جا می‌آیند.',
    nothingOpen: 'این شخص فاکتور بازی ندارد؛ همه مبلغ علی‌الحساب او می‌ماند.',
    docColumn: 'فاکتور',
    share: 'این دریافت',
    unallocated: 'علی‌الحساب',
    total: 'جمع دریافت',
    submit: 'ثبت دریافت',
  },
  payment: {
    title: 'پرداخت جدید',
    editTitle: 'ویرایش پرداخت',
    person: 'به شخص',
    personPlaceholder: 'نام تامین‌کننده را بنویسید و از فهرست انتخاب کنید',
    instruments: 'روش‌های پرداخت',
    account: {
      cash: 'از صندوق',
      transfer: 'از حساب',
      issuedCheque: 'از دسته‌چک',
    },
    allocations: 'تخصیص به خریدهای باز',
    allocationHint:
      'از قدیمی‌ترین خرید خودکار پر می‌شود؛ هر مبلغ را می‌توانید تغییر دهید.',
    pickPersonFirst: 'پس از انتخاب شخص، خریدهای باز او این‌جا می‌آیند.',
    nothingOpen:
      'خرید یا هزینه بازی با این شخص نیست؛ همه مبلغ پیش‌پرداخت می‌ماند.',
    docColumn: 'سند',
    share: 'این پرداخت',
    unallocated: 'پیش‌پرداخت',
    total: 'جمع پرداخت',
    submit: 'ثبت پرداخت',
  },
};
