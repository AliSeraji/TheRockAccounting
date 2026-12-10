import {
  ArrowLeftRight,
  Banknote,
  Landmark,
  LayoutDashboard,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react';
import type { AccountingTabId } from '~/store/accounting/types';

export interface AccountingSection {
  id: AccountingTabId;
  title: string;
  desc: string;
  icon: LucideIcon;
}

// The accounting page's tabs, in order. Each one is also a PageTab.
export const ACCOUNTING_SECTIONS: AccountingSection[] = [
  {
    id: 'overview',
    title: 'خلاصه',
    desc: 'موجودی صندوق و بانک‌ها، طلب‌ها و بدهی‌ها، و سررسید چک‌ها',
    icon: LayoutDashboard,
  },
  {
    id: 'purchases',
    title: 'خرید و هزینه',
    desc: 'اسناد خرید سنگ، کوپ و کالا، و هزینه‌های شرکت',
    icon: ShoppingCart,
  },
  {
    id: 'money',
    title: 'دریافت و پرداخت',
    desc: 'دریافت از مشتریان و پرداخت به تامین‌کنندگان',
    icon: ArrowLeftRight,
  },
  {
    id: 'cheques',
    title: 'چک‌ها',
    desc: 'چک‌های دریافتی و پرداختی و سررسید آن‌ها',
    icon: Banknote,
  },
  {
    id: 'treasury',
    title: 'صندوق و بانک',
    desc: 'حساب‌های صندوق و بانک، گردش حساب و انتقال',
    icon: Landmark,
  },
];
