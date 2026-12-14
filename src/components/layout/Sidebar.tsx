import {
  LayoutDashboard,
  Users,
  Layers,
  CreditCard,
  UserCheck,
  Settings,
  X,
  Dumbbell,
} from 'lucide-react';
import { NavSection } from '../../types';

interface SidebarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  gymName: string;
  tagline: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  attentionCount: number;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'plans', label: 'Plans', icon: Layers },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'check-ins', label: 'Check-ins', icon: UserCheck },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({
  activeSection,
  onNavigate,
  gymName,
  tagline,
  mobileOpen,
  onCloseMobile,
  attentionCount,
}: SidebarProps) {
  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-6">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-xs">
              <Dumbbell className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-wider text-zinc-950 uppercase">
                {gymName}
              </p>
              <p className="truncate text-xs text-zinc-500">{tagline}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Primary navigation" className="space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-zinc-900 text-white shadow-xs'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-[18px] w-[18px] ${
                      isActive ? 'text-white' : 'text-zinc-500'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </span>
                {id === 'members' && attentionCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-zinc-200 text-zinc-800'
                    }`}
                    title={`${attentionCount} memberships needing attention`}
                  >
                    {attentionCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Desk Card */}
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Front Desk
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700">
            <span className="h-2 w-2 rounded-full bg-zinc-900" aria-hidden="true" />
            Local Sync
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-zinc-600">
          All member records, payments, and check-ins persist automatically in this browser.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 lg:border-r lg:border-zinc-200 lg:bg-white">
        {navContent}
      </aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <div
            className="fixed inset-0 bg-zinc-950/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-zinc-200 bg-white shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
