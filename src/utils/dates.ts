import { MembershipStatus } from '../types';

/** Returns YYYY-MM-DD for a Date in local time. */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Parses YYYY-MM-DD safely as local midnight. */
export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/** Returns today's YYYY-MM-DD string. */
export function getTodayISO(): string {
  return toISODate(new Date());
}

/** Adds days to a YYYY-MM-DD date string. */
export function addDaysISO(iso: string, days: number): string {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

/** Adds months to a YYYY-MM-DD date string. */
export function addMonthsISO(iso: string, months: number): string {
  const date = parseISODate(iso);
  const originalDay = date.getDate();
  date.setMonth(date.getMonth() + months);
  // Clamp end-of-month rollover
  if (date.getDate() < originalDay) {
    date.setDate(0);
  }
  return toISODate(date);
}

/** Whole day difference (target - reference). */
export function diffDaysISO(targetISO: string, referenceISO = getTodayISO()): number {
  const target = parseISODate(targetISO).getTime();
  const ref = parseISODate(referenceISO).getTime();
  return Math.round((target - ref) / (1000 * 60 * 60 * 24));
}

/** Formats YYYY-MM-DD as e.g. "Dec 14, 2026". */
export function formatDateShort(iso: string): string {
  if (!iso) return '—';
  const date = parseISODate(iso);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/** Formats today's full welcome date, e.g. "Monday, December 14, 2026". */
export function formatTodayFull(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

/** Formats an ISO timestamp for check-in time display. */
export function formatTimeAgoOrClock(timestampISO: string): string {
  const date = new Date(timestampISO);
  const today = getTodayISO();
  const dateISO = toISODate(date);
  const timeStr = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  if (dateISO === today) {
    return `Today, ${timeStr}`;
  }
  if (dateISO === addDaysISO(today, -1)) {
    return `Yesterday, ${timeStr}`;
  }
  return `${formatDateShort(dateISO)}, ${timeStr}`;
}

/** Computes effective status given endDate, paused flag, and threshold days. */
export function computeMembershipStatus(
  endDate: string,
  isPaused: boolean,
  expiringSoonDays = 10,
  referenceISO = getTodayISO()
): MembershipStatus {
  if (isPaused) return 'Paused';
  const remaining = diffDaysISO(endDate, referenceISO);
  if (remaining < 0) return 'Expired';
  if (remaining <= expiringSoonDays) return 'Expiring Soon';
  return 'Active';
}

export function formatCurrency(amount: number, symbol = '$'): string {
  return `${symbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}
