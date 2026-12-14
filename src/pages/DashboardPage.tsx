import {
  AlertCircle,
  ArrowUpRight,
  Clock,
  CreditCard,
  Plus,
  UserCheck,
  Users,
  CheckCircle2,
} from 'lucide-react';
import {
  ActivityMonthPoint,
  CheckIn,
  GymSettings,
  Member,
  MembershipStatus,
  NavSection,
  Payment,
  Plan,
} from '../types';
import {
  diffDaysISO,
  formatCurrency,
  formatDateShort,
  formatTodayFull,
  getTodayISO,
  toISODate,
} from '../utils/dates';
import { ActivityChart } from '../components/dashboard/ActivityChart';
import { Dumbbell3D } from '../components/ui/Dumbbell3D';
import { StatusBadge } from '../components/ui/StatusBadge';

interface DashboardPageProps {
  members: Member[];
  plans: Plan[];
  payments: Payment[];
  checkIns: CheckIn[];
  settings: GymSettings;
  activity6M: ActivityMonthPoint[];
  activity12M: ActivityMonthPoint[];
  onAddMember: () => void;
  onRecordPayment: (memberId?: string) => void;
  onOpenCheckIn: () => void;
  onViewMember: (member: Member) => void;
  onNavigate: (section: NavSection, statusFilter?: MembershipStatus | 'All') => void;
}

export function DashboardPage({
  members,
  plans,
  payments,
  checkIns,
  settings,
  activity6M,
  activity12M,
  onAddMember,
  onRecordPayment,
  onOpenCheckIn,
  onViewMember,
  onNavigate,
}: DashboardPageProps) {
  const totalMembers = members.length;
  const activeMembers = members.filter((m) => m.status === 'Active').length;
  const expiringSoon = members.filter((m) => m.status === 'Expiring Soon').length;
  const overdueRenewals = members.filter((m) => m.status === 'Expired').length;

  const todayISO = getTodayISO();
  const todaysCheckInsCount = checkIns.filter(
    (c) => toISODate(new Date(c.timestamp)) === todayISO
  ).length;

  const attentionList = [...members]
    .filter((m) => m.status === 'Expired' || m.status === 'Expiring Soon')
    .sort((a, b) => a.endDate.localeCompare(b.endDate));

  const recentPayments = [...payments]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  const firstName = settings.staffName.split(' ')[0] || 'Team';

  const summaryCards: {
    label: string;
    value: number;
    subtext: string;
    icon: typeof Users;
    filter: MembershipStatus | 'All';
  }[] = [
    {
      label: 'Total Members',
      value: totalMembers,
      subtext: `${todaysCheckInsCount} checked in today`,
      icon: Users,
      filter: 'All',
    },
    {
      label: 'Active Members',
      value: activeMembers,
      subtext: `${totalMembers ? Math.round((activeMembers / totalMembers) * 100) : 0}% of roster`,
      icon: CheckCircle2,
      filter: 'Active',
    },
    {
      label: 'Expiring Soon',
      value: expiringSoon,
      subtext: `Within ${settings.expiringSoonDays} days`,
      icon: Clock,
      filter: 'Expiring Soon',
    },
    {
      label: 'Overdue Renewals',
      value: overdueRenewals,
      subtext: 'Requires follow-up',
      icon: AlertCircle,
      filter: 'Expired',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner + Tasteful 3D Fitness Visual */}
      <section className="card-surface overflow-hidden rounded-2xl">
        <div className="grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-12 md:p-7">
          <div className="space-y-4 md:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" aria-hidden="true" />
              <span>{formatTodayFull()}</span>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Welcome back, {firstName}.
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600">
                Here is today’s club overview for{' '}
                <span className="font-semibold text-zinc-900">{settings.gymName}</span>.{' '}
                {attentionList.length > 0
                  ? `${attentionList.length} membership${attentionList.length === 1 ? '' : 's'} need renewal attention.`
                  : 'All active memberships are currently up to date.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onAddMember}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-zinc-800"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Member
              </button>

              <button
                type="button"
                onClick={() => onRecordPayment()}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
              >
                <CreditCard className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                Record Payment
              </button>

              <button
                type="button"
                onClick={onOpenCheckIn}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
              >
                <UserCheck className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                Check In Member
              </button>
            </div>
          </div>

          {/* 3D Animated Monochrome Fitness Visual */}
          <div className="md:col-span-4">
            <div className="relative flex h-44 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-[radial-gradient(circle_at_center,_#ffffff_0%,_#f4f4f5_62%,_#e4e4e7_100%)] sm:h-48">
              <div className="h-full w-full">
                <Dumbbell3D reducedMotionOverride={settings.reducedMotionOverride} />
              </div>
              <div className="pointer-events-none absolute bottom-2.5 left-3 rounded-full border border-zinc-200/80 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-600 backdrop-blur-xs">
                Studio Edition
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Metric Cards */}
      <section aria-label="Membership summary metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map(({ label, value, subtext, icon: Icon, filter }) => (
          <button
            key={label}
            type="button"
            onClick={() => onNavigate('members', filter)}
            className="card-surface group flex flex-col justify-between rounded-2xl p-5 text-left transition-all hover:border-zinc-400"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                {label}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-800 transition-colors group-hover:bg-zinc-900 group-hover:text-white">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-3xl font-bold tracking-tight tabular-nums text-zinc-950">
                {value}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 group-hover:text-zinc-900">
                View
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-500">{subtext}</p>
          </button>
        ))}
      </section>

      {/* Activity Chart + Memberships Needing Attention */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <ActivityChart series6M={activity6M} series12M={activity12M} />
        </div>

        <section className="card-surface flex flex-col rounded-2xl p-6 xl:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold tracking-tight text-zinc-950">
                Memberships Needing Attention
              </h3>
              <p className="mt-0.5 text-sm text-zinc-500">
                Expiring soon or overdue renewals
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('members', 'Expiring Soon')}
              className="text-xs font-semibold text-zinc-700 hover:text-zinc-950"
            >
              See all
            </button>
          </div>

          {attentionList.length === 0 ? (
            <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-6 text-center">
              <CheckCircle2 className="h-7 w-7 text-zinc-400" />
              <p className="mt-2 text-sm font-medium text-zinc-800">
                Zero overdue or expiring accounts
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                All members have active coverage.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-zinc-100">
              {attentionList.slice(0, 5).map((member) => {
                const days = diffDaysISO(member.endDate);
                const planName =
                  plans.find((p) => p.id === member.planId)?.name || 'Plan';
                return (
                  <li
                    key={member.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onViewMember(member)}
                        className="truncate text-left text-sm font-semibold text-zinc-950 hover:underline"
                      >
                        {member.name}
                      </button>
                      <p className="truncate text-xs text-zinc-500">
                        {planName} ·{' '}
                        {days < 0
                          ? `Expired ${formatDateShort(member.endDate)}`
                          : `Expires ${formatDateShort(member.endDate)}`}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <StatusBadge status={member.status} />
                      <button
                        type="button"
                        onClick={() => onRecordPayment(member.id)}
                        className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
                      >
                        Renew
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Recent Payments Table */}
      <section className="card-surface overflow-hidden rounded-2xl">
        <div className="flex flex-col justify-between gap-2 border-b border-zinc-100 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-semibold tracking-tight text-zinc-950">
              Recent Payments
            </h3>
            <p className="mt-0.5 text-sm text-zinc-500">
              Latest payments logged from cash, transfers, or external terminals
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('payments')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-zinc-950"
          >
            View full ledger
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {recentPayments.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-zinc-500">
            No payments have been recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="px-6 py-3">Member</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Method</th>
                  <th className="px-6 py-3 text-right">Period</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {recentPayments.map((payment) => {
                  const member = members.find((m) => m.id === payment.memberId);
                  return (
                    <tr key={payment.id} className="hover:bg-zinc-50/70">
                      <td className="px-6 py-3.5 font-medium text-zinc-950">
                        {member ? (
                          <button
                            type="button"
                            onClick={() => onViewMember(member)}
                            className="hover:underline"
                          >
                            {member.name}
                          </button>
                        ) : (
                          <span className="text-zinc-500">Removed member</span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 font-semibold tabular-nums text-zinc-950">
                        {formatCurrency(payment.amount, settings.currencySymbol)}
                      </td>
                      <td className="px-6 py-3.5 tabular-nums text-zinc-600">
                        {formatDateShort(payment.date)}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                          {payment.method}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right text-xs tabular-nums text-zinc-500">
                        {formatDateShort(payment.periodStart)} – {formatDateShort(payment.periodEnd)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
