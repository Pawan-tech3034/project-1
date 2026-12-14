import React, { useEffect, useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import { GymSettings } from '../types';

interface SettingsPageProps {
  settings: GymSettings;
  onSaveSettings: (updates: Partial<GymSettings>) => void;
  onRequestResetData: () => void;
}

export function SettingsPage({
  settings,
  onSaveSettings,
  onRequestResetData,
}: SettingsPageProps) {
  const [form, setForm] = useState<GymSettings>(settings);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.gymName.trim()) nextErrors.gymName = 'Gym name is required.';
    if (!form.staffName.trim()) nextErrors.staffName = 'Staff display name is required.';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (form.expiringSoonDays < 1 || form.expiringSoonDays > 60) {
      nextErrors.expiringSoonDays = 'Threshold must be between 1 and 60 days.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSaveSettings({
      ...form,
      gymName: form.gymName.trim(),
      tagline: form.tagline.trim(),
      address: form.address.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      staffName: form.staffName.trim(),
      staffRole: form.staffRole.trim(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-zinc-950">
          Club Settings
        </h2>
        <p className="mt-0.5 text-sm text-zinc-500">
          Configure your gym identity, renewal thresholds, and front-desk preferences.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Gym Profile */}
        <section className="card-surface rounded-2xl p-6">
          <h3 className="text-base font-semibold text-zinc-950">Gym Identity</h3>
          <p className="mt-0.5 text-sm text-zinc-500">
            Displayed across the sidebar, dashboard welcome banner, and member summaries.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="set-gym-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Gym Name <span className="text-zinc-900">*</span>
              </label>
              <input
                id="set-gym-name"
                type="text"
                value={form.gymName}
                onChange={(e) => setForm({ ...form, gymName: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
              />
              {errors.gymName && (
                <p className="mt-1 text-xs font-medium text-zinc-900">{errors.gymName}</p>
              )}
            </div>

            <div>
              <label htmlFor="set-tagline" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Tagline
              </label>
              <input
                id="set-tagline"
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="set-address" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Address
              </label>
              <input
                id="set-address"
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="set-phone" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Club Phone
              </label>
              <input
                id="set-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="set-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Front Desk Email
              </label>
              <input
                id="set-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-zinc-900">{errors.email}</p>
              )}
            </div>
          </div>
        </section>

        {/* Operations & Staff Preferences */}
        <section className="card-surface rounded-2xl p-6">
          <h3 className="text-base font-semibold text-zinc-950">
            Operations &amp; Staff Preferences
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="set-staff-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Staff Name <span className="text-zinc-900">*</span>
              </label>
              <input
                id="set-staff-name"
                type="text"
                value={form.staffName}
                onChange={(e) => setForm({ ...form, staffName: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
              />
              {errors.staffName && (
                <p className="mt-1 text-xs font-medium text-zinc-900">{errors.staffName}</p>
              )}
            </div>

            <div>
              <label htmlFor="set-staff-role" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Staff Role
              </label>
              <input
                id="set-staff-role"
                type="text"
                value={form.staffRole}
                onChange={(e) => setForm({ ...form, staffRole: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="set-currency" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Currency Symbol
              </label>
              <select
                id="set-currency"
                value={form.currencySymbol}
                onChange={(e) => setForm({ ...form, currencySymbol: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
              >
                <option value="$">$ (USD)</option>
                <option value="€">€ (EUR)</option>
                <option value="£">£ (GBP)</option>
                <option value="₹">₹ (INR)</option>
              </select>
            </div>

            <div>
              <label htmlFor="set-expiring-days" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Expiring Soon Window (Days)
              </label>
              <input
                id="set-expiring-days"
                type="number"
                min="1"
                max="60"
                value={form.expiringSoonDays}
                onChange={(e) =>
                  setForm({ ...form, expiringSoonDays: Number(e.target.value) || 0 })
                }
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 focus:border-zinc-900 focus:outline-none"
              />
              {errors.expiringSoonDays && (
                <p className="mt-1 text-xs font-medium text-zinc-900">
                  {errors.expiringSoonDays}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="set-motion" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
                3D Dashboard Visual Motion
              </label>
              <select
                id="set-motion"
                value={form.reducedMotionOverride}
                onChange={(e) =>
                  setForm({
                    ...form,
                    reducedMotionOverride: e.target.value as GymSettings['reducedMotionOverride'],
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
              >
                <option value="system">Respect system reduced-motion setting (Recommended)</option>
                <option value="reduce">Static 3D pose (Reduced motion)</option>
                <option value="animate">Always animate smoothly</option>
              </select>
            </div>
          </div>

          <div className="mt-5 space-y-3 border-t border-zinc-100 pt-4">
            <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-800">
              <input
                type="checkbox"
                checked={form.autoExtendOnPayment}
                onChange={(e) =>
                  setForm({ ...form, autoExtendOnPayment: e.target.checked })
                }
                className="h-4 w-4 rounded border-zinc-300 accent-zinc-900"
              />
              <span>Automatically update member expiry dates when recording a payment</span>
            </label>

            <label className="flex cursor-pointer items-center gap-3 text-sm text-zinc-800">
              <input
                type="checkbox"
                checked={form.allowExpiredCheckInWarning}
                onChange={(e) =>
                  setForm({ ...form, allowExpiredCheckInWarning: e.target.checked })
                }
                className="h-4 w-4 rounded border-zinc-300 accent-zinc-900"
              />
              <span>Show front-desk renewal warning when checking in expired or paused members</span>
            </label>
          </div>
        </section>

        {/* Save Bar & Data Reset */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onRequestResetData}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to Sample Data
          </button>

          <div className="flex items-center gap-3">
            {savedNotice && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800"
              >
                <Check className="h-4 w-4" />
                Settings saved
              </span>
            )}
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800"
            >
              <Save className="h-4 w-4" />
              Save Preferences
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
