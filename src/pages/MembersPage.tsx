import { useMemo, useState } from 'react';
import {
  Edit3,
  Eye,
  Plus,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { Member, MembershipStatus, Plan } from '../types';
import { formatDateShort } from '../utils/dates';
import { StatusBadge } from '../components/ui/StatusBadge';

interface MembersPageProps {
  members: Member[];
  plans: Plan[];
  statusFilter: MembershipStatus | 'All';
  onStatusFilterChange: (status: MembershipStatus | 'All') => void;
  onAddMember: () => void;
  onEditMember: (member: Member) => void;
  onViewMember: (member: Member) => void;
  onDeleteMember: (member: Member) => void;
}

const STATUS_TABS: (MembershipStatus | 'All')[] = [
  'All',
  'Active',
  'Expiring Soon',
  'Expired',
  'Paused',
];

export function MembersPage({
  members,
  plans,
  statusFilter,
  onStatusFilterChange,
  onAddMember,
  onEditMember,
  onViewMember,
  onDeleteMember,
}: MembersPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [planFilter, setPlanFilter] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return members.filter((m) => {
      if (statusFilter !== 'All' && m.status !== statusFilter) return false;
      if (planFilter !== 'All' && m.planId !== planFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.phone.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q)
      );
    });
  }, [members, statusFilter, planFilter, searchQuery]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      All: members.length,
      Active: 0,
      'Expiring Soon': 0,
      Expired: 0,
      Paused: 0,
    };
    members.forEach((m) => {
      map[m.status] = (map[m.status] || 0) + 1;
    });
    return map;
  }, [members]);

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-950">
            Member Directory
          </h2>
          <p className="mt-0.5 text-sm text-zinc-500">
            Manage member profiles, plan assignments, and membership status.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddMember}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Member
        </button>
      </div>

      {/* Filters & Search Card */}
      <div className="card-surface space-y-4 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Status Pills */}
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter by membership status"
          >
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onStatusFilterChange(tab)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-zinc-900 text-white'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-zinc-200 text-zinc-700'
                    }`}
                  >
                    {counts[tab] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Plan Select */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <label htmlFor="members-search" className="sr-only">
                Search members
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                id="members-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, phone, email..."
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none sm:w-60"
              />
            </div>

            <div>
              <label htmlFor="members-plan-filter" className="sr-only">
                Filter by plan
              </label>
              <select
                id="members-plan-filter"
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800 focus:border-zinc-900 focus:bg-white focus:outline-none sm:w-48"
              >
                <option value="All">All Plans</option>
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results List */}
      {filtered.length === 0 ? (
        <div className="card-surface flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-zinc-950">
            No matching members
          </h3>
          <p className="mt-1 max-w-sm text-sm text-zinc-500">
            {members.length === 0
              ? 'Get started by adding your first gym member.'
              : 'Try clearing your search query or switching status and plan filters.'}
          </p>
          {(searchQuery || statusFilter !== 'All' || planFilter !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onStatusFilterChange('All');
                setPlanFilter('All');
              }}
              className="mt-4 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 hover:bg-zinc-50"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="card-surface hidden overflow-hidden rounded-2xl md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-100 bg-zinc-50/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    <th className="px-5 py-3.5">Member</th>
                    <th className="px-5 py-3.5">Contact</th>
                    <th className="px-5 py-3.5">Plan</th>
                    <th className="px-5 py-3.5">Start – End</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {filtered.map((member) => {
                    const planName =
                      plans.find((p) => p.id === member.planId)?.name || 'Unassigned';
                    return (
                      <tr key={member.id} className="hover:bg-zinc-50/70">
                        <td className="px-5 py-3.5">
                          <button
                            type="button"
                            onClick={() => onViewMember(member)}
                            className="font-semibold text-zinc-950 hover:underline"
                          >
                            {member.name}
                          </button>
                          <p className="text-xs text-zinc-500">
                            Joined {formatDateShort(member.joinDate)}
                          </p>
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="text-zinc-900">{member.phone}</p>
                          <p className="text-xs text-zinc-500">{member.email}</p>
                        </td>
                        <td className="px-5 py-3.5 font-medium text-zinc-800">
                          {planName}
                        </td>
                        <td className="px-5 py-3.5 text-xs tabular-nums text-zinc-600">
                          <div>{formatDateShort(member.startDate)}</div>
                          <div className="font-medium text-zinc-900">
                            to {formatDateShort(member.endDate)}
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <StatusBadge status={member.status} />
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onViewMember(member)}
                              aria-label={`View ${member.name}`}
                              className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onEditMember(member)}
                              aria-label={`Edit ${member.name}`}
                              className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteMember(member)}
                              aria-label={`Delete ${member.name}`}
                              className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filtered.map((member) => {
              const planName =
                plans.find((p) => p.id === member.planId)?.name || 'Unassigned';
              return (
                <div key={member.id} className="card-surface rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <button
                        type="button"
                        onClick={() => onViewMember(member)}
                        className="text-left text-base font-semibold text-zinc-950 hover:underline"
                      >
                        {member.name}
                      </button>
                      <p className="text-xs text-zinc-500">{member.phone}</p>
                    </div>
                    <StatusBadge status={member.status} />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-3 text-xs">
                    <div>
                      <span className="text-zinc-400">Plan</span>
                      <p className="font-medium text-zinc-800">{planName}</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Expires</span>
                      <p className="font-medium tabular-nums text-zinc-800">
                        {formatDateShort(member.endDate)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-2 border-t border-zinc-100 pt-3">
                    <button
                      type="button"
                      onClick={() => onViewMember(member)}
                      className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-800"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditMember(member)}
                      className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-800"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteMember(member)}
                      className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
