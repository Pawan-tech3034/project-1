import {
  Calendar,
  CreditCard,
  Edit3,
  Mail,
  PauseCircle,
  Phone,
  PlayCircle,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { CheckIn, Member, Payment, Plan } from '../../types';
import {
  diffDaysISO,
  formatCurrency,
  formatDateShort,
  formatTimeAgoOrClock,
} from '../../utils/dates';
import { Modal } from '../ui/Modal';
import { StatusBadge } from '../ui/StatusBadge';

interface MemberDetailModalProps {
  member: Member | null;
  onClose: () => void;
  plans: Plan[];
  payments: Payment[];
  checkIns: CheckIn[];
  currencySymbol: string;
  onEdit: (member: Member) => void;
  onDelete: (member: Member) => void;
  onRecordPayment: (member: Member) => void;
  onCheckIn: (member: Member) => void;
  onTogglePause: (member: Member) => void;
}

export function MemberDetailModal({
  member,
  onClose,
  plans,
  payments,
  checkIns,
  currencySymbol,
  onEdit,
  onDelete,
  onRecordPayment,
  onCheckIn,
  onTogglePause,
}: MemberDetailModalProps) {
  if (!member) return null;

  const plan = plans.find((p) => p.id === member.planId);
  const memberPayments = payments
    .filter((p) => p.memberId === member.id)
    .sort((a, b) => b.date.localeCompare(a.date));
  const memberCheckIns = checkIns
    .filter((c) => c.memberId === member.id)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));

  const daysRemaining = diffDaysISO(member.endDate);
  const daysText =
    member.status === 'Paused'
      ? 'Membership paused'
      : daysRemaining < 0
      ? `${Math.abs(daysRemaining)} day${Math.abs(daysRemaining) === 1 ? '' : 's'} overdue`
      : daysRemaining === 0
      ? 'Expires today'
      : `${daysRemaining} day${daysRemaining === 1 ? '' : 's'} remaining`;

  return (
    <Modal
      open={Boolean(member)}
      onClose={onClose}
      title={member.name}
      subtitle={`Member since ${formatDateShort(member.joinDate)}`}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-6">
        {/* Status & Quick Actions */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={member.status} size="md" />
            <span className="text-xs font-medium text-zinc-600">{daysText}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onCheckIn(member)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              <UserCheck className="h-3.5 w-3.5" />
              Check In
            </button>
            <button
              type="button"
              onClick={() => onRecordPayment(member)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
            >
              <CreditCard className="h-3.5 w-3.5" />
              Record Payment
            </button>
            <button
              type="button"
              onClick={() => onTogglePause(member)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
            >
              {member.status === 'Paused' ? (
                <>
                  <PlayCircle className="h-3.5 w-3.5" />
                  Resume
                </>
              ) : (
                <>
                  <PauseCircle className="h-3.5 w-3.5" />
                  Pause
                </>
              )}
            </button>
          </div>
        </div>

        {/* Contact & Membership Details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Contact Information
            </h4>
            <div className="mt-3 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-zinc-800">
                <Phone className="h-4 w-4 text-zinc-400" />
                <span>{member.phone}</span>
              </div>
              <div className="flex items-center gap-2.5 text-zinc-800">
                <Mail className="h-4 w-4 text-zinc-400" />
                <span className="truncate">{member.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-zinc-800">
                <Calendar className="h-4 w-4 text-zinc-400" />
                <span>Joined {formatDateShort(member.joinDate)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Membership Cycle
            </h4>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Current Plan</span>
                <span className="font-semibold text-zinc-950">
                  {plan ? plan.name : 'Unassigned'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Start Date</span>
                <span className="tabular-nums text-zinc-900">
                  {formatDateShort(member.startDate)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">End Date</span>
                <span className="font-medium tabular-nums text-zinc-950">
                  {formatDateShort(member.endDate)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {member.notes && (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700">
            <span className="font-semibold text-zinc-900">Notes: </span>
            {member.notes}
          </div>
        )}

        {/* Recent Payments & Check-ins */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Payment History ({memberPayments.length})
            </h4>
            {memberPayments.length === 0 ? (
              <p className="mt-3 text-xs text-zinc-500">No payments logged yet.</p>
            ) : (
              <ul className="mt-3 divide-y divide-zinc-100">
                {memberPayments.slice(0, 4).map((p) => (
                  <li key={p.id} className="flex items-center justify-between py-2 text-xs">
                    <div>
                      <p className="font-medium text-zinc-900">{p.method}</p>
                      <p className="text-zinc-500">{formatDateShort(p.date)}</p>
                    </div>
                    <span className="font-semibold tabular-nums text-zinc-950">
                      {formatCurrency(p.amount, currencySymbol)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Check-In History ({memberCheckIns.length})
            </h4>
            {memberCheckIns.length === 0 ? (
              <p className="mt-3 text-xs text-zinc-500">No check-ins recorded yet.</p>
            ) : (
              <ul className="mt-3 divide-y divide-zinc-100">
                {memberCheckIns.slice(0, 4).map((c) => (
                  <li key={c.id} className="flex items-center justify-between py-2 text-xs">
                    <span className="font-medium text-zinc-800">
                      {formatTimeAgoOrClock(c.timestamp)}
                    </span>
                    <StatusBadge status={c.statusAtCheckIn} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Footer Edit / Delete */}
        <div className="flex items-center justify-between border-t border-zinc-100 pt-4">
          <button
            type="button"
            onClick={() => onDelete(member)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:border-zinc-900 hover:bg-zinc-50 hover:text-zinc-950"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete Member
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(member);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 hover:bg-zinc-50"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit Profile
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
