export type MembershipStatus = 'Active' | 'Expiring Soon' | 'Expired' | 'Paused';

export type NavSection =
  | 'dashboard'
  | 'members'
  | 'plans'
  | 'payments'
  | 'check-ins'
  | 'settings';

export type PaymentMethod =
  | 'Cash'
  | 'Bank Transfer'
  | 'External Card Terminal'
  | 'Check'
  | 'Mobile Transfer';

export interface Plan {
  id: string;
  name: string;
  durationMonths: number;
  durationLabel: string;
  price: number;
  description: string;
  active: boolean;
}

export interface Member {
  id: string;
  name: string;
  phone: string;
  email: string;
  joinDate: string; // YYYY-MM-DD
  planId: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  status: MembershipStatus;
  notes?: string;
}

export interface Payment {
  id: string;
  memberId: string;
  planId: string;
  amount: number;
  date: string; // YYYY-MM-DD
  method: PaymentMethod;
  periodStart: string; // YYYY-MM-DD
  periodEnd: string; // YYYY-MM-DD
  note?: string;
}

export interface CheckIn {
  id: string;
  memberId: string;
  timestamp: string; // ISO string
  statusAtCheckIn: MembershipStatus;
  note?: string;
}

export interface GymSettings {
  gymName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  currencySymbol: string;
  expiringSoonDays: number;
  autoExtendOnPayment: boolean;
  allowExpiredCheckInWarning: boolean;
  staffName: string;
  staffRole: string;
  reducedMotionOverride: 'system' | 'reduce' | 'animate';
}

export interface ActivityMonthPoint {
  monthKey: string; // YYYY-MM
  label: string; // e.g., "Jul"
  signups: number;
  renewals: number;
}

export interface AppState {
  members: Member[];
  plans: Plan[];
  payments: Payment[];
  checkIns: CheckIn[];
  settings: GymSettings;
}
