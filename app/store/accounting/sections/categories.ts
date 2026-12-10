import type { StateCreator } from 'zustand';
import { newId } from '~/lib/id';
import { normalizeName } from '../../customers/helpers';
import type {
  AccountingStore,
  CategoriesSlice,
  ExpenseCategory,
} from '../types';

const SEED_NAMES = [
  'حقوق و دستمزد',
  'اجاره',
  'آب و برق و گاز',
  'حمل و نقل',
  'تعمیر و نگهداری',
  'سوخت',
  'پذیرایی',
  'ملزومات مصرفی',
  'سایر',
];

// Fixed ids, so the server and client renders agree.
const seedCategories: ExpenseCategory[] = SEED_NAMES.map((name, index) => ({
  id: String(index + 1),
  name,
  isActive: true,
}));

// «ملزومات مصرفی», where a new حواله مصرف books its goods.
export const SUPPLIES_CATEGORY_ID = String(
  SEED_NAMES.indexOf('ملزومات مصرفی') + 1
);

// Whether `name` is blank or already names a category other than `id`.
const isTaken = (
  categories: ExpenseCategory[],
  name: string,
  id?: string
): boolean => {
  const target = normalizeName(name);
  return (
    !target ||
    categories.some((c) => c.id !== id && normalizeName(c.name) === target)
  );
};

export const createCategoriesSlice: StateCreator<
  AccountingStore,
  [],
  [],
  CategoriesSlice
> = (set, get) => ({
  expenseCategories: seedCategories,

  addExpenseCategory: (name) => {
    if (isTaken(get().expenseCategories, name)) return null;
    const id = newId();
    set((state) => ({
      expenseCategories: [
        ...state.expenseCategories,
        { id, name: name.trim(), isActive: true },
      ],
    }));
    return id;
  },

  renameExpenseCategory: (id, name) => {
    if (isTaken(get().expenseCategories, name, id)) return false;
    set((state) => ({
      expenseCategories: state.expenseCategories.map((c) =>
        c.id === id ? { ...c, name: name.trim() } : c
      ),
    }));
    return true;
  },

  setExpenseCategoryActive: (id, active) =>
    set((state) => ({
      expenseCategories: state.expenseCategories.map((c) =>
        c.id === id ? { ...c, isActive: active } : c
      ),
    })),
});
