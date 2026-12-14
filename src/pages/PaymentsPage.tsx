import { useMemo, useState } from 'react';
import { CreditCard, Info, Plus, Search, Trash2 } from 'lucide-react';
import { Member, Payment, PaymentMethod, Plan } from '../types';
import { formatCurrency, formatDateShort } from '../utils/dates';

interface PaymentsPageProps {
  payments: Payment[];
  members: Member[];
  plans: Plan[];
  currencySymbol: string;
  onRecordPayment: () => void;
  onViewMember: (member: Member) => void;
  onDeletePayment: (payment: Payment) => void;
}

const METHODS: (PaymentMethod | 'All')[] = [
  'All',
  'External Card Terminal',
  'Cash',
  'Bank Transfer',
  'Mobile Transfer',
  'Check',
];

export function PaymentsPage({
  payments,
  members,
  plans,
  currencySymbol,
  onRecordPayment,
  onViewMember,
  onDeletePayment,
}: PaymentsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState<PaymentMethod | 'All'>('All');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...payments]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((p) => {
        if (methodFilter !== 'All' && p.method !== methodFilter) return false;
        if (!q) return true;
        const memberName =
          members.find((m) => m.id === p.memberId)?.name.toLowerCase() || '';
        const planName =
          plans.find((pl) => pl.id === p.planId)?.name.toLowerCase() || '';
        return (
          memberName.includes(q) ||
          planName.includes(q) ||
          (p.note && p.note.toLowerCase().includes(q))
        );
      });
  }, [payments, members, plans, searchQuery, methodFilter]);

  const totalCollected = filtered.reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-950">
            Payment Ledger
          </h2>
          <p className="mt-0.5 text-sm text-zinc-500">
            Log and audit payments collected across external methods and renew memberships.
          </p>
        </div>

        <button
          type="button"
          onClick={onRecordPayment}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Record Payment
        </button>
      </div>

      {/* External Payment Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-3.5 text-sm text-zinc-700 shadow-xs">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900" aria-hidden="true" />
        <p>
          <span className="font-semibold text-zinc-950">External Payment Tracking:</span>{' '}
          Use this page to record cash, bank transfers, checks, or standalone terminal receipts. Card processing is not performed inside this app.
        </p>
      </div>

      {/* Filter & Totals Bar */}
      <div className="card-surface flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative">
            <label htmlFor="payments-search" className="sr-only">
              Search payments
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              id="payments-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search member, plan, note..."
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none sm:w-64"
            />
          </div>

          <div>
            <label htmlFor="payments-method-filter" className="sr-only">
              Filter by payment method
            </label>
            <select
              id="payments-method-filter"
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value as PaymentMethod | 'All')}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800 focus:border-zinc-900 focus:bg-white focus:outline-none sm:w-52"
            >
              {METHODS.map((m) => (
                <option key={m} value={m}>
                  {m === 'All' ? 'All Methods' : m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-zinc-100 pt-3 sm:border-t-0 sm:pt-0">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Filtered Total ({filtered.length})
          </span>
          <span className="text-lg font-bold tabular-nums text-zinc-950">
            {formatCurrency(totalCollected, currencySymbol)}
          </span>
        </div>
      </div>

      {/* Ledger Table */}
      {filtered.length === 0 ? (
        <div className="card-surface flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500">
            <CreditCard className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-zinc-950">
            No payment records found
          </h3>
          <p className="mt-1 max-w-sm text-sm text-zinc-500">
            Record a payment to track club revenue and extend a member’s coverage period.
          </p>
        </div>
      ) : (
        <div className="card-surface overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="px-5 py-3.5">Member</th>
                  <th className="px-5 py-3.5">Plan</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Method</th>
                  <th className="px-5 py-3.5">Membership Period</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filtered.map((payment) => {
                  const member = members.find((m) => m.id === payment.memberId);
                  const plan = plans.find((p) => p.id === payment.planId);
                  return (
                    <tr key={payment.id} className="hover:bg-zinc-50/70">
                      <td className="px-5 py-3.5">
                        {member ? (
                          <button
                            type="button"
                            onClick={() => onViewMember(member)}
                            className="font-semibold text-zinc-950 hover:underline"
                          >
                            {member.name}
                          </button>
                        ) : (
                          <span className="text-zinc-500">Removed member</span>
                        )}
                        {payment.note && (
                          <p className="text-xs text-zinc-500">{payment.note}</p>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-zinc-700">
                        {plan ? plan.name : 'Custom'}
                      </td>
                      <td className="px-5 py-3.5 font-semibold tabular-nums text-zinc-950">
                        {formatCurrency(payment.amount, currencySymbol)}
                      </td>
                      <td className="px-5 py-3.5 tabular-nums text-zinc-600">
                        {formatDateShort(payment.date)}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                          {payment.method}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs tabular-nums text-zinc-600">
                        {formatDateShort(payment.periodStart)} – {formatDateShort(payment.periodEnd)}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => onDeletePayment(payment)}
                          aria-label={`Delete payment record for ${member?.name || 'member'}`}
                          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
