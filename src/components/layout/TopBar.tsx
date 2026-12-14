import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  Menu,
  RotateCcw,
  Search,
  Settings as SettingsIcon,
  User,
} from 'lucide-react';
import { GymSettings, Member, NavSection } from '../../types';
import { formatDateShort } from '../../utils/dates';
import { StatusBadge } from '../ui/StatusBadge';

interface TopBarProps {
  title: string;
  members: Member[];
  settings: GymSettings;
  onOpenMobileMenu: () => void;
  onSelectMember: (member: Member) => void;
  onNavigate: (section: NavSection) => void;
  onRequestResetData: () => void;
}

export function TopBar({
  title,
  members,
  settings,
  onOpenMobileMenu,
  onSelectMember,
  onNavigate,
  onRequestResetData,
}: TopBarProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement | null>(null);
  const notifRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchFocused(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const trimmed = query.trim().toLowerCase();
  const searchResults = trimmed
    ? members
        .filter(
          (m) =>
            m.name.toLowerCase().includes(trimmed) ||
            m.phone.toLowerCase().includes(trimmed) ||
            m.email.toLowerCase().includes(trimmed)
        )
        .slice(0, 6)
    : [];

  const attentionMembers = members
    .filter((m) => m.status === 'Expired' || m.status === 'Expiring Soon')
    .sort((a, b) => a.endDate.localeCompare(b.endDate));

  const initials = settings.staffName
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Hamburger + Page Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-700 hover:bg-zinc-50 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl">
            {title}
          </h1>
        </div>

        {/* Center/Right: Search, Notifications, Staff Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Global Member Search */}
          <div ref={searchRef} className="relative hidden md:block">
            <label htmlFor="topbar-search" className="sr-only">
              Search members by name, phone, or email
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-zinc-400"
                aria-hidden="true"
              />
              <input
                id="topbar-search"
                type="search"
                value={query}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search members, phone..."
                className="w-60 rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:w-72 focus:border-zinc-400 focus:bg-white focus:outline-none lg:w-72 lg:focus:w-80"
              />
            </div>

            {searchFocused && trimmed.length > 0 && (
              <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl">
                <div className="border-b border-zinc-100 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Members ({searchResults.length})
                </div>
                {searchResults.length === 0 ? (
                  <div className="px-4 py-5 text-center text-sm text-zinc-500">
                    No members match “{query}”
                  </div>
                ) : (
                  <ul className="divide-y divide-zinc-100">
                    {searchResults.map((m) => (
                      <li key={m.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectMember(m);
                            setSearchFocused(false);
                            setQuery('');
                          }}
                          className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left hover:bg-zinc-50"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-zinc-900">
                              {m.name}
                            </p>
                            <p className="truncate text-xs text-zinc-500">{m.phone}</p>
                          </div>
                          <StatusBadge status={m.status} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label={`Notifications (${attentionMembers.length} alerts)`}
              aria-expanded={notifOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950"
            >
              <Bell className="h-[18px] w-[18px]" />
              {attentionMembers.length > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-zinc-900 px-1 text-[10px] font-semibold text-white tabular-nums">
                  {attentionMembers.length}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[90vw] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
                  <span className="text-sm font-semibold text-zinc-950">
                    Membership Alerts
                  </span>
                  <span className="text-xs font-medium text-zinc-500 tabular-nums">
                    {attentionMembers.length} needing attention
                  </span>
                </div>
                {attentionMembers.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-zinc-500">
                    All memberships are in good standing.
                  </div>
                ) : (
                  <ul className="max-h-72 divide-y divide-zinc-100 overflow-y-auto">
                    {attentionMembers.slice(0, 6).map((m) => (
                      <li key={m.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectMember(m);
                            setNotifOpen(false);
                          }}
                          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-zinc-50"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-zinc-900">
                              {m.name}
                            </p>
                            <p className="text-xs text-zinc-500">
                              {m.status === 'Expired' ? 'Expired' : 'Expires'}{' '}
                              {formatDateShort(m.endDate)}
                            </p>
                          </div>
                          <StatusBadge status={m.status} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="border-t border-zinc-100 bg-zinc-50 px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('members');
                      setNotifOpen(false);
                    }}
                    className="w-full text-center text-xs font-semibold text-zinc-800 hover:text-zinc-950"
                  >
                    View all members
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Staff Profile Menu */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-expanded={profileOpen}
              aria-label="Staff profile menu"
              className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white py-1.5 pr-2.5 pl-1.5 text-left transition-colors hover:bg-zinc-50"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 text-xs font-semibold text-white">
                {initials || <User className="h-4 w-4" />}
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold leading-tight text-zinc-900">
                  {settings.staffName}
                </p>
                <p className="text-[11px] leading-tight text-zinc-500">
                  {settings.staffRole}
                </p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-zinc-200 bg-white py-1.5 shadow-xl">
                <div className="border-b border-zinc-100 px-4 py-2.5 sm:hidden">
                  <p className="text-sm font-semibold text-zinc-900">
                    {settings.staffName}
                  </p>
                  <p className="text-xs text-zinc-500">{settings.staffRole}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('settings');
                    setProfileOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <SettingsIcon className="h-4 w-4 text-zinc-500" />
                  <span>Club Settings</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onRequestResetData();
                  }}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <RotateCcw className="h-4 w-4 text-zinc-500" />
                  <span>Reset Sample Data</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
