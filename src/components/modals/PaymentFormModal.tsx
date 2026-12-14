import React, { useEffect, useState } from 'react';
import { Info } from 'lucide-react';
import { Member, Payment, PaymentMethod, Plan } from '../../types';
import { addMonthsISO, getTodayISO } from '../../utils/dates';
import { Modal } from '../ui/Modal';

interface PaymentFormModalProps {
  open: boolean;
  onClose: () => void;
  members: Member[];
  plans: Plan[];
  currencySymbol: string;
  defaultAutoExtend: boolean;
  initialMemberId?: string;
  onRecord: (
    data: Omit<Payment, 'id'>,
    options: { updateMemberDates: boolean }
  ) => void;
}

const PAYMENT_METHODS: PaymentMethod[] = [
  'External Card Terminal',
  'Cash',
  'Bank Transfer',
  'Mobile Transfer',
  'Check',
];

export function PaymentFormModal({
  open,
  onClose,
  members,
  plans,
  currencySymbol,
  defaultAutoExtend,
  initialMemberId,
  onRecord,
}: PaymentFormModalProps) {
  const [memberId, setMemberId] = useState('');
  const [planId, setPlanId] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(getTodayISO());
  const [method, setMethod] = useState<PaymentMethod>('External Card Terminal');
  const [periodStart, setPeriodStart] = useState(getTodayISO());
  const [periodEnd, setPeriodEnd] = useState(addMonthsISO(getTodayISO(), 1));
  const [updateMemberDates, setUpdateMemberDates] = useState(defaultAutoExtend);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    const today = getTodayISO();
    const targetMember =
      members.find((m) => m.id === initialMemberId) || members[0];
    const targetPlan =
      plans.find((p) => p.id === targetMember?.planId) || plans[0];

    // If member's current membership is still active/expiring in future, start renewal from endDate; otherwise today
    const suggestedStart =
      targetMember && targetMember.endDate >= today
        ? targetMember.endDate
        : today;
    const suggestedEnd = targetPlan
      ? addMonthsISO(suggestedStart, targetPlan.durationMonths)
      : addMonthsISO(suggestedStart, 1);

    setMemberId(targetMember?.id || '');
    setPlanId(targetPlan?.id || '');
    setAmount(targetPlan ? String(targetPlan.price) : '');
    setDate(today);
    setMethod('External Card Terminal');
    setPeriodStart(suggestedStart);
    setPeriodEnd(suggestedEnd);
    setUpdateMemberDates(defaultAutoExtend);
    setNote('');
    setErrors({});
  }, [open, initialMemberId, members, plans, defaultAutoExtend]);

  const handleMemberChange = (nextMemberId: string) => {
    setMemberId(nextMemberId);
    const m = members.find((mem) => mem.id === nextMemberId);
    if (!m) return;
    const p = plans.find((pl) => pl.id === m.planId) || plans[0];
    if (p) {
      setPlanId(p.id);
      setAmount(String(p.price));
      const today = getTodayISO();
      const nextStart = m.endDate >= today ? m.endDate : today;
      setPeriodStart(nextStart);
      setPeriodEnd(addMonthsISO(nextStart, p.durationMonths));
    }
  };

  const handlePlanChange = (nextPlanId: string) => {
    setPlanId(nextPlanId);
    const p = plans.find((pl) => pl.id === nextPlanId);
    if (p) {
      setAmount(String(p.price));
      if (periodStart) {
        setPeriodEnd(addMonthsISO(periodStart, p.durationMonths));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!memberId) nextErrors.memberId = 'Please select a member.';
    if (!planId) nextErrors.planId = 'Please select a plan.';
    const numericAmount = Number(amount);
    if (!amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      nextErrors.amount = 'Enter a positive payment amount.';
    }
    if (!date) nextErrors.date = 'Payment date is required.';
    if (!periodStart) nextErrors.periodStart = 'Period start is required.';
    if (!periodEnd) {
      nextErrors.periodEnd = 'Period end is required.';
    } else if (periodStart && periodEnd < periodStart) {
      nextErrors.periodEnd = 'Period end cannot be before start date.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onRecord(
      {
        memberId,
        planId,
        amount: numericAmount,
        date,
        method,
        periodStart,
        periodEnd,
        note: note.trim() || undefined,
      },
      { updateMemberDates }
    );
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Record Payment"
      subtitle="Log a payment collected at the desk or via external transfer."
      maxWidthClass="max-w-xl"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="flex items-start gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-zinc-700" aria-hidden="true" />
          <span>
            This ledger records payments collected outside the app (cash, bank transfer, or standalone card terminal). No card processing occurs here.
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="pay-member" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Member <span className="text-zinc-900">*</span>
            </label>
            <select
              id="pay-member"
              value={memberId}
              onChange={(e) => handleMemberChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            >
              {members.length === 0 ? (
                <option value="">No members available</option>
              ) : (
                members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.status})
                  </option>
                ))
              )}
            </select>
            {errors.memberId && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.memberId}</p>}
          </div>

          <div>
            <label htmlFor="pay-plan" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Plan <span className="text-zinc-900">*</span>
            </label>
            <select
              id="pay-plan"
              value={planId}
              onChange={(e) => handlePlanChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            >
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.durationLabel})
                </option>
              ))}
            </select>
            {errors.planId && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.planId}</p>}
          </div>

          <div>
            <label htmlFor="pay-amount" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Amount ({currencySymbol}) <span className="text-zinc-900">*</span>
            </label>
            <input
              id="pay-amount"
              type="number"
              min="1"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.amount && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.amount}</p>}
          </div>

          <div>
            <label htmlFor="pay-date" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Payment Date <span className="text-zinc-900">*</span>
            </label>
            <input
              id="pay-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.date && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.date}</p>}
          </div>

          <div>
            <label htmlFor="pay-method" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Payment Method
            </label>
            <select
              id="pay-method"
              value={method}
              onChange={(e) => setMethod(e.target.value as PaymentMethod)}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pay-period-start" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Period Start <span className="text-zinc-900">*</span>
            </label>
            <input
              id="pay-period-start"
              type="date"
              value={periodStart}
              onChange={(e) => {
                const nextStart = e.target.value;
                setPeriodStart(nextStart);
                const p = plans.find((pl) => pl.id === planId);
                if (p && nextStart) {
                  setPeriodEnd(addMonthsISO(nextStart, p.durationMonths));
                }
              }}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.periodStart && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.periodStart}</p>}
          </div>

          <div>
            <label htmlFor="pay-period-end" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Period End <span className="text-zinc-900">*</span>
            </label>
            <input
              id="pay-period-end"
              type="date"
              value={periodEnd}
              onChange={(e) => setPeriodEnd(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.periodEnd && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.periodEnd}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-800">
              <input
                type="checkbox"
                checked={updateMemberDates}
                onChange={(e) => setUpdateMemberDates(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300 accent-zinc-900"
              />
              <span>Update member’s active plan &amp; expiry date to match this period</span>
            </label>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="pay-note" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Reference / Receipt Note (optional)
            </label>
            <input
              id="pay-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Terminal slip #4109 or bank ref"
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={members.length === 0}
            className="rounded-xl bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-40"
          >
            Record Payment
          </button>
        </div>
      </form>
    </Modal>
  );
}
