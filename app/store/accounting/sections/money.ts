import type { StateCreator } from 'zustand';
import { newId } from '~/lib/id';
import { can } from '~/lib/permissions';
import { useCustomersStore } from '~/store/customers/useCustomers';
import {
  invoiceReceived,
  invoiceTotal,
  isSalesInvoice,
} from '~/store/invoices/helpers';
import { useInvoicesStore } from '~/store/invoices/useInvoicesStore';
import type {
  AccountingStore,
  DocSaveResult,
  LedgerLine,
  MoneyDoc,
  MoneySlice,
  SourceRef,
} from '../types';
import {
  allocatedTo,
  invoiceTitle,
  isLinkedTo,
  settleableDocs,
  settledDocProblems,
} from '../helpers/allocations';
import {
  chequeLineProblems,
  prepareChequeLines,
  writeCheques,
} from '../helpers/chequeDocs';
import { lostChequesTotal } from '../helpers/cheques';
import { entriesToPost } from '../helpers/ledger';
import {
  MONEY_LABELS,
  cleanMoneyDraft,
  moneyDocLines,
  moneyDocProblems,
  writeLinkedDoc,
} from '../helpers/money';
import { DEFAULT_CASH_ID } from '../helpers/treasury';
import { takeNumber } from './numbering';

const refused = (problem: string): DocSaveResult => ({
  ok: false,
  problems: [problem],
});

const SOURCE_NAMES: Record<SourceRef['type'], string> = {
  invoice: 'فاکتور',
  purchase: 'سند خرید',
};

export const createMoneySlice: StateCreator<
  AccountingStore,
  [],
  [],
  MoneySlice
> = (set, get) => ({
  moneyDocs: [],

  saveMoneyDoc: (input, id) => {
    const {
      moneyDocs,
      moneyAccounts,
      purchases,
      entries,
      counters,
      cheques,
      opening,
    } = get();
    const existing = moneyDocs.find((doc) => doc.id === id);
    if (id && !existing) return refused('سند پیدا نشد');
    if (existing?.source) {
      return refused(
        `این ${MONEY_LABELS[existing.direction]} از ${SOURCE_NAMES[existing.source.type]} ثبت شده و فقط از همان‌جا تغییر می‌کند`
      );
    }
    if (existing && !can('editAccountingDoc')) {
      return refused('اجازه ویرایش این سند را ندارید');
    }
    if (existing && existing.direction !== input.direction) {
      return refused('نوع سند ثبت‌شده را نمی‌توان تغییر داد');
    }

    const draft = prepareChequeLines(cleanMoneyDraft(input), {
      cheques,
      accounts: moneyAccounts,
      docId: existing?.id,
    });
    const people = useCustomersStore.getState().customers;
    const settleable = settleableDocs(
      draft.direction,
      draft.personId,
      {
        invoices: useInvoicesStore.getState().invoices,
        purchases,
        moneyDocs,
        opening,
      },
      existing?.id
    );
    const problems = [
      ...moneyDocProblems(draft, {
        accounts: moneyAccounts,
        people,
        settleable,
        saved: existing,
        lost: existing ? lostChequesTotal(cheques, existing.id) : 0,
      }),
      ...chequeLineProblems(draft, { cheques, saved: existing }),
    ];
    if (problems.length > 0) return { ok: false, problems };

    const now = new Date().toISOString();
    const numbered = existing
      ? { number: existing.number, counters }
      : takeNumber(counters, draft.direction);
    // Its cheque lines become its cheques, and each line takes its cheque's
    // id.
    const written = writeCheques(
      cheques,
      {
        ...draft,
        id: existing?.id ?? newId(),
        number: numbered.number,
        personName:
          people.find((person) => person.id === draft.personId)?.businessName ??
          '',
        source: null,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      },
      now
    );
    const doc: MoneyDoc = written.doc;
    // Balanced by construction, so never null.
    const added =
      entriesToPost(
        entries,
        { type: doc.direction, id: doc.id },
        doc.date,
        moneyDocLines(doc),
        now
      ) ?? [];

    set({
      moneyDocs: existing
        ? moneyDocs.map((other) => (other.id === doc.id ? doc : other))
        : [doc, ...moneyDocs],
      entries: [...entries, ...added],
      counters: numbered.counters,
      cheques: written.cheques,
    });
    return { ok: true, id: doc.id, number: doc.number };
  },

  invoiceMoneyProblems: (invoice, id) => {
    const { moneyDocs, moneyAccounts } = get();
    const problems: string[] = [];
    const target = id ? ({ type: 'invoice', id } as const) : undefined;
    const linked = target
      ? moneyDocs.find((doc) => isLinkedTo(doc, target))
      : undefined;

    if (invoiceReceived(invoice) > 0) {
      const accountId = invoice.data.receivedAccountId || DEFAULT_CASH_ID;
      const account = moneyAccounts.find((a) => a.id === accountId);
      const kept = linked?.instruments.some((i) => i.accountId === accountId);
      if (!account) problems.push('حساب «دریافتی» پیدا نشد');
      else if (!account.isActive && !kept) {
        problems.push(`حساب «${account.name}» غیرفعال است`);
      }
    }
    if (target) {
      problems.push(
        ...settledDocProblems(
          target,
          {
            title: invoiceTitle(invoice.data.invoiceNumber),
            total: invoiceTotal(invoice),
            personId: invoice.data.customerId,
            isDebt: isSalesInvoice(invoice),
          },
          moneyDocs,
          'receipt'
        )
      );
    }
    return problems;
  },

  postInvoice: (invoice) => {
    const { entries, moneyDocs, counters, moneyAccounts } = get();
    const now = new Date().toISOString();
    const { customerId, invoiceDate, buyer, receivedAccountId } = invoice.data;
    const isSale = isSalesInvoice(invoice);
    const total = invoiceTotal(invoice);

    // A sales invoice charges its customer; a pre-invoice charges nothing.
    const lines: LedgerLine[] =
      isSale && total !== 0
        ? [
            { account: { kind: 'person', id: customerId }, amount: total },
            { account: { kind: 'sales' }, amount: -total },
          ]
        : [];
    const charged =
      entriesToPost(
        entries,
        { type: 'invoice', id: invoice.id },
        invoiceDate,
        lines,
        now
      ) ?? [];

    // «دریافتی» settles the invoice as far as other receipts left it open;
    // on a pre-invoice it is an advance, on account.
    const source = { type: 'invoice', id: invoice.id } as const;
    const received = invoiceReceived(invoice);
    const open = Math.max(
      0,
      total -
        allocatedTo(
          moneyDocs.filter((doc) => !isLinkedTo(doc, source)),
          source
        )
    );
    const linked = writeLinkedDoc(
      {
        moneyDocs,
        counters,
        entries: [...entries, ...charged],
        moneyAccounts,
      },
      {
        direction: 'receipt',
        source,
        personId: customerId,
        personName: buyer.trim(),
        date: invoiceDate,
        amount: received,
        accountId: receivedAccountId || DEFAULT_CASH_ID,
        settle: isSale ? Math.min(received, open) : 0,
      },
      now
    );

    set({
      entries: [...entries, ...charged, ...linked.added],
      moneyDocs: linked.moneyDocs,
      counters: linked.counters,
    });
  },
});
