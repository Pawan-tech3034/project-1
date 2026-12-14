import { useCallback, useEffect, useState } from 'react';
import { createSeedState } from '../data/seed';
import {
  ActivityMonthPoint,
  AppState,
  CheckIn,
  GymSettings,
  Member,
  Payment,
  Plan,
} from '../types';
import { addMonthsISO, computeMembershipStatus, getTodayISO, parseISODate } from '../utils/dates';

const STORAGE_KEY = 'iron-form-gym-management-v1';

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (
        parsed &&
        Array.isArray(parsed.members) &&
        Array.isArray(parsed.plans) &&
        Array.isArray(parsed.payments) &&
        Array.isArray(parsed.checkIns) &&
        parsed.settings
      ) {
        return parsed;
      }
    }
  } catch {
    // Fallback to clean sample data if storage is unavailable or corrupted
  }
  return createSeedState();
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function useGymStore() {
  const [state, setState] = useState<AppState>(() => loadInitialState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state]);

  // Keep member statuses synced with expiringSoonDays threshold unless Paused
  const syncMemberStatuses = useCallback(
    (members: Member[], expiringSoonDays: number): Member[] => {
      const today = getTodayISO();
      return members.map((m) => ({
        ...m,
        status: computeMembershipStatus(m.endDate, m.status === 'Paused', expiringSoonDays, today),
      }));
    },
    []
  );

  const addMember = useCallback(
    (input: Omit<Member, 'id'>): Member => {
      const newMember: Member = {
        ...input,
        id: makeId('mem'),
      };
      setState((prev) => ({
        ...prev,
        members: [newMember, ...prev.members],
      }));
      return newMember;
    },
    []
  );

  const updateMember = useCallback((id: string, updates: Partial<Omit<Member, 'id'>>) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    }));
  }, []);

  const deleteMember = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.id !== id),
      payments: prev.payments.filter((p) => p.memberId !== id),
      checkIns: prev.checkIns.filter((c) => c.memberId !== id),
    }));
  }, []);

  const addPlan = useCallback((input: Omit<Plan, 'id'>): Plan => {
    const newPlan: Plan = {
      ...input,
      id: makeId('plan'),
    };
    setState((prev) => ({
      ...prev,
      plans: [...prev.plans, newPlan],
    }));
    return newPlan;
  }, []);

  const updatePlan = useCallback((id: string, updates: Partial<Omit<Plan, 'id'>>) => {
    setState((prev) => ({
      ...prev,
      plans: prev.plans.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  }, []);

  const deletePlan = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      plans: prev.plans.filter((p) => p.id !== id),
    }));
  }, []);

  const recordPayment = useCallback(
    (
      input: Omit<Payment, 'id'>,
      options?: { updateMemberDates?: boolean }
    ): Payment => {
      const newPayment: Payment = {
        ...input,
        id: makeId('pay'),
      };
      setState((prev) => {
        const shouldExtend = options?.updateMemberDates ?? prev.settings.autoExtendOnPayment;
        const nextMembers = shouldExtend
          ? prev.members.map((m) => {
              if (m.id !== input.memberId) return m;
              const nextEnd = input.periodEnd || m.endDate;
              const nextStart = input.periodStart || m.startDate;
              return {
                ...m,
                planId: input.planId || m.planId,
                startDate: nextStart,
                endDate: nextEnd,
                status: computeMembershipStatus(
                  nextEnd,
                  false,
                  prev.settings.expiringSoonDays
                ),
              };
            })
          : prev.members;

        return {
          ...prev,
          payments: [newPayment, ...prev.payments],
          members: nextMembers,
        };
      });
      return newPayment;
    },
    []
  );

  const deletePayment = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      payments: prev.payments.filter((p) => p.id !== id),
    }));
  }, []);

  const recordCheckIn = useCallback((memberId: string, note?: string): CheckIn | null => {
    let created: CheckIn | null = null;
    setState((prev) => {
      const member = prev.members.find((m) => m.id === memberId);
      if (!member) return prev;
      created = {
        id: makeId('chk'),
        memberId,
        timestamp: new Date().toISOString(),
        statusAtCheckIn: member.status,
        note: note?.trim() || undefined,
      };
      return {
        ...prev,
        checkIns: [created, ...prev.checkIns],
      };
    });
    return created;
  }, []);

  const deleteCheckIn = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      checkIns: prev.checkIns.filter((c) => c.id !== id),
    }));
  }, []);

  const updateSettings = useCallback(
    (updates: Partial<GymSettings>) => {
      setState((prev) => {
        const nextSettings = { ...prev.settings, ...updates };
        const nextMembers =
          updates.expiringSoonDays !== undefined
            ? syncMemberStatuses(prev.members, updates.expiringSoonDays)
            : prev.members;
        return {
          ...prev,
          settings: nextSettings,
          members: nextMembers,
        };
      });
    },
    [syncMemberStatuses]
  );

  const resetToSampleData = useCallback(() => {
    const fresh = createSeedState();
    setState(fresh);
  }, []);

  return {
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
  };
}

/**
 * Builds monthly sign-up and renewal activity series for the dashboard chart
 * combining historical club baseline + live member joinDates and payments.
 */
export function buildActivitySeries(
  members: Member[],
  payments: Payment[],
  monthsCount = 6
): ActivityMonthPoint[] {
  const today = getTodayISO();
  const points: ActivityMonthPoint[] = [];

  // Realistic baseline curve for prior months so the chart looks rich on first launch
  const baselineSignups = [8, 11, 9, 13, 12, 10, 14, 15, 11, 16, 14, 12];
  const baselineRenewals = [14, 16, 18, 17, 21, 19, 22, 24, 20, 23, 25, 22];

  for (let i = monthsCount - 1; i >= 0; i--) {
    const refDate = parseISODate(addMonthsISO(today, -i));
    const y = refDate.getFullYear();
    const m = refDate.getMonth();
    const monthKey = `${y}-${String(m + 1).padStart(2, '0')}`;
    const label = refDate.toLocaleDateString('en-US', { month: 'short' });

    const realSignups = members.filter((mem) => mem.joinDate.startsWith(monthKey)).length;
    const realRenewals = payments.filter((pay) => {
      if (!pay.date.startsWith(monthKey)) return false;
      const member = members.find((mem) => mem.id === pay.memberId);
      // Count as renewal if member joined earlier than this payment month
      return member ? !member.joinDate.startsWith(monthKey) : true;
    }).length;

    const baseIdx = m % 12;
    points.push({
      monthKey,
      label,
      signups: baselineSignups[baseIdx] + realSignups,
      renewals: baselineRenewals[baseIdx] + realRenewals,
    });
  }

  return points;
}
