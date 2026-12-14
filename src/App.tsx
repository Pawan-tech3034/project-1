import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { MemberDetailModal } from './components/modals/MemberDetailModal';
import { MemberFormModal } from './components/modals/MemberFormModal';
import { PaymentFormModal } from './components/modals/PaymentFormModal';
import { PlanFormModal } from './components/modals/PlanFormModal';
import { QuickCheckInModal } from './components/modals/QuickCheckInModal';
import { ConfirmModal } from './components/ui/Modal';
import { CheckInsPage } from './pages/CheckInsPage';
import { DashboardPage } from './pages/DashboardPage';
import { MembersPage } from './pages/MembersPage';
import { PaymentsPage } from './pages/PaymentsPage';
import { PlansPage } from './pages/PlansPage';
import { SettingsPage } from './pages/SettingsPage';
import { buildActivitySeries, useGymStore } from './store/useGymStore';
import { CheckIn, Member, MembershipStatus, NavSection, Payment, Plan } from './types';
import { computeMembershipStatus } from './utils/dates';

const SECTION_TITLES: Record<NavSection, string> = {
  dashboard: 'Dashboard',
  members: 'Members',
  plans: 'Membership Plans',
  payments: 'Payments',
  'check-ins': 'Check-ins',
  settings: 'Settings',
};

type ConfirmAction =
  | { kind: 'member'; item: Member }
  | { kind: 'plan'; item: Plan }
  | { kind: 'payment'; item: Payment }
  | { kind: 'check-in'; item: CheckIn }
  | { kind: 'reset' }
  | null;

export function App() {
  const {
    state,
    addMember,
    updateMember,
    deleteMember,
    addPlan,
    updatePlan,
    deletePlan,
    recordPayment,
    deletePayment,
    recordCheckIn,
    deleteCheckIn,
    updateSettings,
    resetToSampleData,
  } = useGymStore();

  const [section, setSection] = useState<NavSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [memberStatusFilter, setMemberStatusFilter] = useState<
    MembershipStatus | 'All'
  >('All');

  // Modals
  const [memberFormOpen, setMemberFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [viewingMemberId, setViewingMemberId] = useState<string | null>(null);

  const [planFormOpen, setPlanFormOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentDefaultMemberId, setPaymentDefaultMemberId] = useState<
    string | undefined
  >(undefined);

  const [checkInModalOpen, setCheckInModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const viewingMember = useMemo(
    () => state.members.find((m) => m.id === viewingMemberId) || null,
    [state.members, viewingMemberId]
  );

  const activity6M = useMemo(
    () => buildActivitySeries(state.members, state.payments, 6),
    [state.members, state.payments]
  );
  const activity12M = useMemo(
    () => buildActivitySeries(state.members, state.payments, 12),
    [state.members, state.payments]
  );

  const attentionCount = useMemo(
    () =>
      state.members.filter(
        (m) => m.status === 'Expired' || m.status === 'Expiring Soon'
      ).length,
    [state.members]
  );

  const handleNavigate = (
    nextSection: NavSection,
    statusFilter?: MembershipStatus | 'All'
  ) => {
    setSection(nextSection);
    if (statusFilter !== undefined) {
      setMemberStatusFilter(statusFilter);
    }
  };

  const handleOpenAddMember = () => {
    setEditingMember(null);
    setMemberFormOpen(true);
  };

  const handleOpenEditMember = (member: Member) => {
    setEditingMember(member);
    setMemberFormOpen(true);
  };

  const handleOpenRecordPayment = (memberId?: string) => {
    setPaymentDefaultMemberId(memberId);
    setPaymentModalOpen(true);
  };

  const handleTogglePauseMember = (member: Member) => {
    const isCurrentlyPaused = member.status === 'Paused';
    const nextStatus = isCurrentlyPaused
      ? computeMembershipStatus(
          member.endDate,
          false,
          state.settings.expiringSoonDays
        )
      : 'Paused';
    updateMember(member.id, { status: nextStatus });
    showToast(
      isCurrentlyPaused
        ? `Resumed membership for ${member.name}.`
        : `Paused membership for ${member.name}.`
    );
  };

  const renderConfirmDialog = () => {
    if (!confirmAction) return null;

    if (confirmAction.kind === 'member') {
      return (
        <ConfirmModal
          open
          onClose={() => setConfirmAction(null)}
          title="Delete Member"
          description={`Are you sure you want to remove ${confirmAction.item.name}? This will also delete their recorded payments and check-in history.`}
          confirmLabel="Delete Member"
          onConfirm={() => {
            if (viewingMemberId === confirmAction.item.id) {
              setViewingMemberId(null);
            }
            deleteMember(confirmAction.item.id);
            showToast(`Removed ${confirmAction.item.name}.`);
          }}
        />
      );
    }

    if (confirmAction.kind === 'plan') {
      const assignedCount = state.members.filter(
        (m) => m.planId === confirmAction.item.id
      ).length;
      return (
        <ConfirmModal
          open
          onClose={() => setConfirmAction(null)}
          title="Delete Plan"
          description={
            assignedCount > 0
              ? `"${confirmAction.item.name}" is currently assigned to ${assignedCount} member${assignedCount === 1 ? '' : 's'}. Deleting it will leave those members unassigned until edited.`
              : `Delete membership plan "${confirmAction.item.name}"? This action cannot be undone.`
          }
          confirmLabel="Delete Plan"
          onConfirm={() => {
            deletePlan(confirmAction.item.id);
            showToast(`Deleted plan "${confirmAction.item.name}".`);
          }}
        />
      );
    }

    if (confirmAction.kind === 'payment') {
      return (
        <ConfirmModal
          open
          onClose={() => setConfirmAction(null)}
          title="Delete Payment Record"
          description="Remove this payment entry from the ledger? Member expiry dates will not be automatically reverted."
          confirmLabel="Delete Payment"
          onConfirm={() => {
            deletePayment(confirmAction.item.id);
            showToast('Payment record removed.');
          }}
        />
      );
    }

    if (confirmAction.kind === 'check-in') {
      return (
        <ConfirmModal
          open
          onClose={() => setConfirmAction(null)}
          title="Remove Check-In"
          description="Remove this check-in entry from the front-desk visit log?"
          confirmLabel="Remove Check-In"
          onConfirm={() => {
            deleteCheckIn(confirmAction.item.id);
            showToast('Check-in entry removed.');
          }}
        />
      );
    }

    return (
      <ConfirmModal
        open
        onClose={() => setConfirmAction(null)}
        title="Reset Sample Data"
        description="Restore all members, plans, payments, check-ins, and settings to the default demo dataset? Any local changes will be replaced."
        confirmLabel="Reset Data"
        onConfirm={() => {
          resetToSampleData();
          setViewingMemberId(null);
          showToast('Sample data restored.');
        }}
      />
    );
  };

  return (
    <div className="min-h-screen bg-[#E5E7EB] text-zinc-950">
      <Sidebar
        activeSection={section}
        onNavigate={(s) => handleNavigate(s)}
        gymName={state.settings.gymName}
        tagline={state.settings.tagline}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        attentionCount={attentionCount}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <TopBar
          title={SECTION_TITLES[section] || 'Club Management'}
          members={state.members}
          settings={state.settings}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onSelectMember={(m) => setViewingMemberId(m.id)}
          onNavigate={(s) => handleNavigate(s)}
          onRequestResetData={() => setConfirmAction({ kind: 'reset' })}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {section === 'dashboard' && (
            <DashboardPage
              members={state.members}
              plans={state.plans}
              payments={state.payments}
              checkIns={state.checkIns}
              settings={state.settings}
              activity6M={activity6M}
              activity12M={activity12M}
              onAddMember={handleOpenAddMember}
              onRecordPayment={handleOpenRecordPayment}
              onOpenCheckIn={() => setCheckInModalOpen(true)}
              onViewMember={(m) => setViewingMemberId(m.id)}
              onNavigate={handleNavigate}
            />
          )}

          {section === 'members' && (
            <MembersPage
              members={state.members}
              plans={state.plans}
              statusFilter={memberStatusFilter}
              onStatusFilterChange={setMemberStatusFilter}
              onAddMember={handleOpenAddMember}
              onEditMember={handleOpenEditMember}
              onViewMember={(m) => setViewingMemberId(m.id)}
              onDeleteMember={(m) => setConfirmAction({ kind: 'member', item: m })}
            />
          )}

          {section === 'plans' && (
            <PlansPage
              plans={state.plans}
              members={state.members}
              currencySymbol={state.settings.currencySymbol}
              onAddPlan={() => {
                setEditingPlan(null);
                setPlanFormOpen(true);
              }}
              onEditPlan={(p) => {
                setEditingPlan(p);
                setPlanFormOpen(true);
              }}
              onDeletePlan={(p) => setConfirmAction({ kind: 'plan', item: p })}
            />
          )}

          {section === 'payments' && (
            <PaymentsPage
              payments={state.payments}
              members={state.members}
              plans={state.plans}
              currencySymbol={state.settings.currencySymbol}
              onRecordPayment={() => handleOpenRecordPayment()}
              onViewMember={(m) => setViewingMemberId(m.id)}
              onDeletePayment={(p) => setConfirmAction({ kind: 'payment', item: p })}
            />
          )}

          {section === 'check-ins' && (
            <CheckInsPage
              members={state.members}
              plans={state.plans}
              checkIns={state.checkIns}
              settings={state.settings}
              onRecordCheckIn={(memberId, note) => {
                const mem = state.members.find((m) => m.id === memberId);
                recordCheckIn(memberId, note);
                if (mem) showToast(`Checked in ${mem.name}.`);
              }}
              onDeleteCheckIn={(c) => setConfirmAction({ kind: 'check-in', item: c })}
              onViewMember={(m) => setViewingMemberId(m.id)}
            />
          )}

          {section === 'settings' && (
            <SettingsPage
              settings={state.settings}
              onSaveSettings={(updates) => {
                updateSettings(updates);
                showToast('Club preferences updated.');
              }}
              onRequestResetData={() => setConfirmAction({ kind: 'reset' })}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <MemberFormModal
        open={memberFormOpen}
        onClose={() => setMemberFormOpen(false)}
        plans={state.plans}
        expiringSoonDays={state.settings.expiringSoonDays}
        initialMember={editingMember}
        onSave={(data, existingId) => {
          if (existingId) {
            updateMember(existingId, data);
            showToast(`Updated ${data.name}.`);
          } else {
            addMember(data);
            showToast(`Added ${data.name} to members.`);
          }
        }}
      />

      <MemberDetailModal
        member={viewingMember}
        onClose={() => setViewingMemberId(null)}
        plans={state.plans}
        payments={state.payments}
        checkIns={state.checkIns}
        currencySymbol={state.settings.currencySymbol}
        onEdit={(m) => handleOpenEditMember(m)}
        onDelete={(m) => setConfirmAction({ kind: 'member', item: m })}
        onRecordPayment={(m) => handleOpenRecordPayment(m.id)}
        onCheckIn={(m) => {
          recordCheckIn(m.id);
          showToast(`Checked in ${m.name}.`);
        }}
        onTogglePause={handleTogglePauseMember}
      />

      <PlanFormModal
        open={planFormOpen}
        onClose={() => setPlanFormOpen(false)}
        currencySymbol={state.settings.currencySymbol}
        initialPlan={editingPlan}
        onSave={(data, existingId) => {
          if (existingId) {
            updatePlan(existingId, data);
            showToast(`Updated plan "${data.name}".`);
          } else {
            addPlan(data);
            showToast(`Created plan "${data.name}".`);
          }
        }}
      />

      <PaymentFormModal
        open={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        members={state.members}
        plans={state.plans}
        currencySymbol={state.settings.currencySymbol}
        defaultAutoExtend={state.settings.autoExtendOnPayment}
        initialMemberId={paymentDefaultMemberId}
        onRecord={(data, options) => {
          const mem = state.members.find((m) => m.id === data.memberId);
          recordPayment(data, options);
          showToast(
            mem
              ? `Recorded payment for ${mem.name}.`
              : 'Payment recorded.'
          );
        }}
      />

      <QuickCheckInModal
        open={checkInModalOpen}
        onClose={() => setCheckInModalOpen(false)}
        members={state.members}
        onCheckIn={(memberId) => {
          const mem = state.members.find((m) => m.id === memberId);
          recordCheckIn(memberId);
          if (mem) showToast(`Checked in ${mem.name}.`);
        }}
      />

      {renderConfirmDialog()}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm font-medium text-white shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-zinc-300" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
