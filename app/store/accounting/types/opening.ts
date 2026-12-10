import type { WarehouseId } from '../../warehouse/types';
import type { ChequeDetails, ChequeDirection } from './cheques';

// The opening balances (افتتاحیه): where the company stood on the day it
// started using the app. They are one document, `{ type: 'opening', id:
// OPENING_ID }`, entered on the settings page and corrected there.

// What a cash box or bank account held.
export type OpeningMoney = {
  accountId: string;
  // Rials, Latin digits.
  amount: string;
};

// What a person owed the company (+) or the company owed them (−), from
// before the app: paper invoices, unpaid bills, advances.
export type OpeningPerson = {
  // The line's key in the form.
  id: number;
  personId: string;
  personName: string;
  // Rials, Latin digits, signed.
  amount: string;
};

// What a warehouse item held, in its warehouse's measure: pieces of stone,
// a block's cubic metres, or a misc or raw item's own unit.
export type OpeningStock = {
  // The line's key in the form.
  id: number;
  warehouse: WarehouseId;
  itemId: string;
  quantity: string;
  // What one cost, in rials; '' when unknown. The stock's value goes to the
  // warehouse's inventory, and a حواله مصرف falls back on it for an item
  // never bought since.
  unitCost: string;
};

// A customer's cheque in our hands, or one of ours not yet cleared. Saving
// makes it a cheque record like any other, whose `origin` is the opening.
export type OpeningCheque = ChequeDetails & {
  // The line's key in the form.
  id: number;
  direction: ChequeDirection;
  // Rials, Latin digits.
  amount: string;
  // An issued cheque's bank account; '' for a received one.
  accountId: string;
  // Who handed it over, or who it was written to.
  personId: string;
  personName: string;
  // The cheque record it became; absent until saved.
  chequeId?: string;
};

// What the opening form hands in.
export type OpeningDraft = {
  // Jalali y/m/d: the day the figures stand on. Everything posts on it.
  date: string;
  money: OpeningMoney[];
  people: OpeningPerson[];
  stock: OpeningStock[];
  cheques: OpeningCheque[];
};

export type OpeningBalances = OpeningDraft & {
  // ISO timestamps
  createdAt: string;
  updatedAt: string;
};

export type OpeningSaveResult =
  | { ok: true }
  | { ok: false; problems: string[] };

export interface OpeningSlice {
  // Null until they are first saved.
  opening: OpeningBalances | null;
  // Checks everything first, then writes the opening balances, their ledger
  // lines, their cheques and their stock; a correction reverses what they
  // held. Needs `can('enterOpeningBalances')`. Clears `openingDraft`.
  saveOpening: (draft: OpeningDraft) => OpeningSaveResult;
  // The form's working copy, kept here so it outlives the settings tab;
  // null while the form shows what is saved.
  openingDraft: OpeningDraft | null;
  setOpeningDraft: (draft: OpeningDraft | null) => void;
}
