import React, { useEffect, useState } from 'react';
import { Member, MembershipStatus, Plan } from '../../types';
import { addMonthsISO, computeMembershipStatus, getTodayISO } from '../../utils/dates';
import { Modal } from '../ui/Modal';

interface MemberFormModalProps {
  open: boolean;
  onClose: () => void;
  plans: Plan[];
  expiringSoonDays: number;
  initialMember?: Member | null;
  onSave: (data: Omit<Member, 'id'>, existingId?: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  joinDate?: string;
  planId?: string;
  startDate?: string;
  endDate?: string;
}

export function MemberFormModal({
  open,
  onClose,
  plans,
  expiringSoonDays,
  initialMember,
  onSave,
}: MemberFormModalProps) {
  const activePlans = plans.filter((p) => p.active || p.id === initialMember?.planId);
  const defaultPlanId = initialMember?.planId || activePlans[0]?.id || plans[0]?.id || '';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [joinDate, setJoinDate] = useState(getTodayISO());
  const [planId, setPlanId] = useState(defaultPlanId);
  const [startDate, setStartDate] = useState(getTodayISO());
  const [endDate, setEndDate] = useState(addMonthsISO(getTodayISO(), 1));
  const [status, setStatus] = useState<MembershipStatus>('Active');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!open) return;
    if (initialMember) {
      setName(initialMember.name);
      setPhone(initialMember.phone);
      setEmail(initialMember.email);
      setJoinDate(initialMember.joinDate);
      setPlanId(initialMember.planId);
      setStartDate(initialMember.startDate);
      setEndDate(initialMember.endDate);
      setStatus(initialMember.status);
      setNotes(initialMember.notes || '');
    } else {
      const today = getTodayISO();
      const firstPlan = activePlans[0] || plans[0];
      const nextEnd = firstPlan ? addMonthsISO(today, firstPlan.durationMonths) : addMonthsISO(today, 1);
      setName('');
      setPhone('');
      setEmail('');
      setJoinDate(today);
      setPlanId(firstPlan?.id || '');
      setStartDate(today);
      setEndDate(nextEnd);
      setStatus(computeMembershipStatus(nextEnd, false, expiringSoonDays));
      setNotes('');
    }
    setErrors({});
  }, [open, initialMember]);

  const recalculateFromPlanAndStart = (nextPlanId: string, nextStart: string, currentStatus: MembershipStatus) => {
    const selectedPlan = plans.find((p) => p.id === nextPlanId);
    if (!selectedPlan || !nextStart) return;
    const computedEnd = addMonthsISO(nextStart, selectedPlan.durationMonths);
    setEndDate(computedEnd);
    if (currentStatus !== 'Paused') {
      setStatus(computeMembershipStatus(computedEnd, false, expiringSoonDays));
    }
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Full name is required.';
    const digits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      next.phone = 'Phone number is required.';
    } else if (digits.length < 7) {
      next.phone = 'Enter a valid phone number (at least 7 digits).';
    }
    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!joinDate) next.joinDate = 'Join date is required.';
    if (!planId) next.planId = 'Please select a membership plan.';
    if (!startDate) next.startDate = 'Start date is required.';
    if (!endDate) {
      next.endDate = 'End date is required.';
    } else if (startDate && endDate < startDate) {
      next.endDate = 'End date cannot be earlier than start date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(
      {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        joinDate,
        planId,
        startDate,
        endDate,
        status,
        notes: notes.trim() || undefined,
      },
      initialMember?.id
    );
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initialMember ? 'Edit Member' : 'Add New Member'}
      subtitle={
        initialMember
          ? 'Update member contact info, plan assignment, or membership dates.'
          : 'Create a member profile and assign an active plan.'
      }
      maxWidthClass="max-w-xl"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="member-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Full Name <span className="text-zinc-900">*</span>
            </label>
            <input
              id="member-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jordan Ellis"
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="member-phone" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Phone <span className="text-zinc-900">*</span>
            </label>
            <input
              id="member-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(555) 234-5678"
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
            />
            {errors.phone && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="member-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Email <span className="text-zinc-900">*</span>
            </label>
            <input
              id="member-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jordan@example.com"
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="member-plan" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Plan <span className="text-zinc-900">*</span>
            </label>
            <select
              id="member-plan"
              value={planId}
              onChange={(e) => {
                const nextPlan = e.target.value;
                setPlanId(nextPlan);
                recalculateFromPlanAndStart(nextPlan, startDate, status);
              }}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            >
              {activePlans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.durationLabel} — ${p.price})
                </option>
              ))}
            </select>
            {errors.planId && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.planId}</p>}
          </div>

          <div>
            <label htmlFor="member-join-date" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Join Date <span className="text-zinc-900">*</span>
            </label>
            <input
              id="member-join-date"
              type="date"
              value={joinDate}
              onChange={(e) => setJoinDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.joinDate && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.joinDate}</p>}
          </div>

          <div>
            <label htmlFor="member-start-date" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Start Date <span className="text-zinc-900">*</span>
            </label>
            <input
              id="member-start-date"
              type="date"
              value={startDate}
              onChange={(e) => {
                const nextStart = e.target.value;
                setStartDate(nextStart);
                recalculateFromPlanAndStart(planId, nextStart, status);
              }}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.startDate && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.startDate}</p>}
          </div>

          <div>
            <label htmlFor="member-end-date" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              End Date <span className="text-zinc-900">*</span>
            </label>
            <input
              id="member-end-date"
              type="date"
              value={endDate}
              onChange={(e) => {
                const nextEnd = e.target.value;
                setEndDate(nextEnd);
                if (status !== 'Paused' && nextEnd) {
                  setStatus(computeMembershipStatus(nextEnd, false, expiringSoonDays));
                }
              }}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.endDate && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.endDate}</p>}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="member-status" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Membership Status
            </label>
            <select
              id="member-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as MembershipStatus)}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            >
              <option value="Active">Active</option>
              <option value="Expiring Soon">Expiring Soon</option>
              <option value="Expired">Expired</option>
              <option value="Paused">Paused</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="member-notes" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Notes (optional)
            </label>
            <textarea
              id="member-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Preferences, medical notes, or follow-up reminders..."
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
            className="rounded-xl bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
          >
            {initialMember ? 'Save Changes' : 'Add Member'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
