import React, { useEffect, useState } from 'react';
import { Plan } from '../../types';
import { Modal } from '../ui/Modal';

interface PlanFormModalProps {
  open: boolean;
  onClose: () => void;
  currencySymbol: string;
  initialPlan?: Plan | null;
  onSave: (data: Omit<Plan, 'id'>, existingId?: string) => void;
}

export function PlanFormModal({
  open,
  onClose,
  currencySymbol,
  initialPlan,
  onSave,
}: PlanFormModalProps) {
  const [name, setName] = useState('');
  const [durationMonths, setDurationMonths] = useState('1');
  const [durationLabel, setDurationLabel] = useState('1 Month');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [active, setActive] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    if (initialPlan) {
      setName(initialPlan.name);
      setDurationMonths(String(initialPlan.durationMonths));
      setDurationLabel(initialPlan.durationLabel);
      setPrice(String(initialPlan.price));
      setDescription(initialPlan.description);
      setActive(initialPlan.active);
    } else {
      setName('');
      setDurationMonths('1');
      setDurationLabel('1 Month');
      setPrice('');
      setDescription('');
      setActive(true);
    }
    setErrors({});
  }, [open, initialPlan]);

  const handleMonthsChange = (val: string) => {
    setDurationMonths(val);
    const num = Number(val);
    if (!Number.isNaN(num) && num > 0) {
      setDurationLabel(num === 1 ? '1 Month' : `${num} Months`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Plan name is required.';
    const monthsNum = Number(durationMonths);
    if (!durationMonths || Number.isNaN(monthsNum) || monthsNum < 1) {
      nextErrors.durationMonths = 'Duration must be at least 1 month.';
    }
    if (!durationLabel.trim()) nextErrors.durationLabel = 'Duration label is required.';
    const priceNum = Number(price);
    if (!price || Number.isNaN(priceNum) || priceNum <= 0) {
      nextErrors.price = 'Price must be greater than 0.';
    }
    if (!description.trim()) nextErrors.description = 'Description is required.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSave(
      {
        name: name.trim(),
        durationMonths: Math.round(monthsNum),
        durationLabel: durationLabel.trim(),
        price: priceNum,
        description: description.trim(),
        active,
      },
      initialPlan?.id
    );
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initialPlan ? 'Edit Membership Plan' : 'Create Membership Plan'}
      subtitle="Define pricing, billing cycle duration, and included club benefits."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="plan-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
            Plan Name <span className="text-zinc-900">*</span>
          </label>
          <input
            id="plan-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Performance Quarterly"
            className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="plan-months" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Months <span className="text-zinc-900">*</span>
            </label>
            <input
              id="plan-months"
              type="number"
              min="1"
              max="60"
              value={durationMonths}
              onChange={(e) => handleMonthsChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.durationMonths && (
              <p className="mt-1 text-xs font-medium text-zinc-900">{errors.durationMonths}</p>
            )}
          </div>

          <div>
            <label htmlFor="plan-duration-label" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Display Label <span className="text-zinc-900">*</span>
            </label>
            <input
              id="plan-duration-label"
              type="text"
              value={durationLabel}
              onChange={(e) => setDurationLabel(e.target.value)}
              placeholder="e.g. 3 Months"
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.durationLabel && (
              <p className="mt-1 text-xs font-medium text-zinc-900">{errors.durationLabel}</p>
            )}
          </div>

          <div>
            <label htmlFor="plan-price" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
              Price ({currencySymbol}) <span className="text-zinc-900">*</span>
            </label>
            <input
              id="plan-price"
              type="number"
              min="1"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="195"
              className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 focus:border-zinc-900 focus:outline-none"
            />
            {errors.price && <p className="mt-1 text-xs font-medium text-zinc-900">{errors.price}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="plan-description" className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
            Description <span className="text-zinc-900">*</span>
          </label>
          <textarea
            id="plan-description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe access hours, perks, or recovery studio privileges..."
            className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
          />
          {errors.description && (
            <p className="mt-1 text-xs font-medium text-zinc-900">{errors.description}</p>
          )}
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-800">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="h-4 w-4 rounded border-zinc-300 accent-zinc-900"
          />
          <span>Available for new member sign-ups</span>
        </label>

        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
          >
            {initialPlan ? 'Save Plan' : 'Create Plan'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
