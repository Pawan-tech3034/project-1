import { useEffect, useState } from 'react';
import { Check, Search, UserCheck } from 'lucide-react';
import { Member } from '../../types';
import { formatDateShort } from '../../utils/dates';
import { Modal } from '../ui/Modal';
import { StatusBadge } from '../ui/StatusBadge';

interface QuickCheckInModalProps {
  open: boolean;
  onClose: () => void;
  members: Member[];
  onCheckIn: (memberId: string, note?: string) => void;
}

export function QuickCheckInModal({
  open,
  onClose,
  members,
  onCheckIn,
}: QuickCheckInModalProps) {
  const [query, setQuery] = useState('');
  const [justCheckedInId, setJustCheckedInId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setJustCheckedInId(null);
  }, [open]);

  const trimmed = query.trim().toLowerCase();
  const matches = members
    .filter((m) => {
      if (!trimmed) return true;
      return (
        m.name.toLowerCase().includes(trimmed) ||
        m.phone.toLowerCase().includes(trimmed) ||
        m.email.toLowerCase().includes(trimmed)
      );
    })
    .slice(0, 8);

  const handleCheck = (member: Member) => {
    onCheckIn(member.id);
    setJustCheckedInId(member.id);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Check In Member"
      subtitle="Search by member name or phone number to log a visit."
      maxWidthClass="max-w-lg"
    >
      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="quick-checkin-search" className="sr-only">
            Search member by name or phone
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            id="quick-checkin-search"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type member name or phone..."
            className="w-full rounded-xl border border-zinc-300 bg-white py-2.5 pr-4 pl-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
          />
        </div>

        {matches.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 px-4 py-8 text-center text-sm text-zinc-500">
            No members match “{query}”.
          </div>
        ) : (
          <ul className="max-h-80 divide-y divide-zinc-100 overflow-y-auto rounded-2xl border border-zinc-200 bg-white">
            {matches.map((m) => {
              const isChecked = justCheckedInId === m.id;
              return (
                <li
                  key={m.id}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-semibold text-zinc-950">
                        {m.name}
                      </p>
                      <StatusBadge status={m.status} />
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      {m.phone} · Ends {formatDateShort(m.endDate)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCheck(m)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isChecked
                        ? 'border border-zinc-300 bg-zinc-100 text-zinc-900'
                        : 'bg-zinc-900 text-white hover:bg-zinc-800'
                    }`}
                  >
                    {isChecked ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Logged
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-3.5 w-3.5" />
                        Check In
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Modal>
  );
}
