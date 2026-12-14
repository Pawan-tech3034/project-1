import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Search,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { CheckIn, GymSettings, Member, Plan } from '../types';
import {
  formatDateShort,
  formatTimeAgoOrClock,
  getTodayISO,
  toISODate,
} from '../utils/dates';
import { StatusBadge } from '../components/ui/StatusBadge';

interface CheckInsPageProps {
  members: Member[];
  plans: Plan[];
  checkIns: CheckIn[];
  settings: GymSettings;
  onRecordCheckIn: (memberId: string, note?: string) => void;
  onDeleteCheckIn: (checkIn: CheckIn) => void;
  onViewMember: (member: Member) => void;
}

export function CheckInsPage({
  members,
  plans,
  checkIns,
  settings,
  onRecordCheckIn,
  onDeleteCheckIn,
  onViewMember,
}: CheckInsPageProps) {
  const [query, setQuery] = useState('');
  const [note, setNote] = useState('');
  const [recentSuccessName, setRecentSuccessName] = useState<string | null>(null);

  const searchMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members.slice(0, 6);
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.phone.toLowerCase().includes(q)
    );
  }, [members, query]);

  const todayISO = getTodayISO();
  const sortedCheckIns = useMemo(
    () => [...checkIns].sort((a, b) => b.timestamp.localeCompare(a.timestamp)),
    [checkIns]
  );

  const todaysCount = sortedCheckIns.filter(
    (c) => toISODate(new Date(c.timestamp)) === todayISO
  ).length;

  const handleCheckIn = (member: Member) => {
    onRecordCheckIn(member.id, note);
    setNote('');
    setRecentSuccessName(member.name);
    window.setTimeout(() => {
      setRecentSuccessName((prev) => (prev === member.name ? null : prev));
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-950">
            Front Desk Check-ins
          </h2>
          <p className="mt-0.5 text-sm text-zinc-500">
            Search members by name or phone number to record club visits.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm shadow-xs">
          <span className="h-2 w-2 rounded-full bg-zinc-900" aria-hidden="true" />
          <span className="font-semibold tabular-nums text-zinc-950">{todaysCount}</span>
          <span className="text-zinc-500">check-ins today</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Search & Record Visit */}
        <section className="card-surface rounded-2xl p-6 lg:col-span-6">
          <h3 className="text-base font-semibold tracking-tight text-zinc-950">
            Record Member Visit
          </h3>
          <p className="mt-0.5 text-sm text-zinc-500">
            Look up a member and tap Check In.
          </p>

          <div className="mt-4 space-y-3">
            <div className="relative">
              <label htmlFor="checkin-member-search" className="sr-only">
                Search member by name or phone
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                id="checkin-member-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or phone..."
                className="w-full rounded-xl border border-zinc-300 bg-white py-2.5 pr-4 pl-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="checkin-note" className="sr-only">
                Optional desk note
              </label>
              <input
                id="checkin-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Optional visit note (e.g. towel issued, guest pass)..."
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {recentSuccessName && (
            <div
              role="status"
              className="mt-4 flex items-center gap-2 rounded-xl border border-zinc-900 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white"
            >
              <Check className="h-4 w-4" />
              <span>Checked in {recentSuccessName}.</span>
            </div>
          )}

          <div className="mt-4">
            {searchMatches.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 px-4 py-8 text-center text-sm text-zinc-500">
                No members match “{query}”.
              </div>
            ) : (
              <ul className="divide-y divide-zinc-100 rounded-2xl border border-zinc-200 bg-white">
                {searchMatches.map((member) => {
                  const planName =
                    plans.find((p) => p.id === member.planId)?.name || 'Plan';
                  const hasWarning =
                    settings.allowExpiredCheckInWarning &&
                    (member.status === 'Expired' || member.status === 'Paused');

                  return (
                    <li key={member.id} className="p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onViewMember(member)}
                              className="truncate text-sm font-semibold text-zinc-950 hover:underline"
                            >
                              {member.name}
                            </button>
                            <StatusBadge status={member.status} />
                          </div>
                          <p className="mt-0.5 text-xs text-zinc-500">
                            {member.phone} · {planName} · Ends {formatDateShort(member.endDate)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCheckIn(member)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                        >
                          <UserCheck className="h-3.5 w-3.5" />
                          Check In
                        </button>
                      </div>

                      {hasWarning && (
                        <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-700">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-zinc-800" />
                          <span>
                            {member.status === 'Expired'
                              ? 'Membership expired — collect renewal after check-in.'
                              : 'Membership is currently paused.'}
                          </span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Right: Visit Log */}
        <section className="card-surface rounded-2xl p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold tracking-tight text-zinc-950">
                Recent Check-Ins
              </h3>
              <p className="mt-0.5 text-sm text-zinc-500">
                Chronological front-desk visit log
              </p>
            </div>
            <span className="text-xs font-medium tabular-nums text-zinc-500">
              {sortedCheckIns.length} total
            </span>
          </div>

          {sortedCheckIns.length === 0 ? (
            <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 px-4 py-12 text-center">
              <UserCheck className="h-7 w-7 text-zinc-400" />
              <p className="mt-2 text-sm font-medium text-zinc-800">
                No check-ins logged yet
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                Search for a member on the left to record today’s first visit.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-zinc-100">
              {sortedCheckIns.map((chk) => {
                const member = members.find((m) => m.id === chk.memberId);
                return (
                  <li
                    key={chk.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {member ? (
                          <button
                            type="button"
                            onClick={() => onViewMember(member)}
                            className="truncate text-sm font-semibold text-zinc-950 hover:underline"
                          >
                            {member.name}
                          </button>
                        ) : (
                          <span className="text-sm text-zinc-500">Removed member</span>
                        )}
                        <StatusBadge status={chk.statusAtCheckIn} />
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {formatTimeAgoOrClock(chk.timestamp)}
                        {chk.note ? ` · ${chk.note}` : ''}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteCheckIn(chk)}
                      aria-label={`Remove check-in for ${member?.name || 'member'}`}
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
