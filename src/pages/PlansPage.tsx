import { Edit3, Layers, Plus, Trash2, Users } from 'lucide-react';
import { Member, Plan } from '../types';
import { formatCurrency } from '../utils/dates';

interface PlansPageProps {
  plans: Plan[];
  members: Member[];
  currencySymbol: string;
  onAddPlan: () => void;
  onEditPlan: (plan: Plan) => void;
  onDeletePlan: (plan: Plan) => void;
}

export function PlansPage({
  plans,
  members,
  currencySymbol,
  onAddPlan,
  onEditPlan,
  onDeletePlan,
}: PlansPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-950">
            Membership Plans
          </h2>
          <p className="mt-0.5 text-sm text-zinc-500">
            Create and maintain club tiers, billing durations, and rates.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddPlan}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Plan
        </button>
      </div>

      {plans.length === 0 ? (
        <div className="card-surface flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500">
            <Layers className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-zinc-950">
            No membership plans yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-zinc-500">
            Create at least one plan so you can enroll members and record payments.
          </p>
          <button
            type="button"
            onClick={onAddPlan}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
          >
            <Plus className="h-3.5 w-3.5" />
            Create First Plan
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => {
            const memberCount = members.filter((m) => m.planId === plan.id).length;
            const activeCount = members.filter(
              (m) => m.planId === plan.id && (m.status === 'Active' || m.status === 'Expiring Soon')
            ).length;

            return (
              <article
                key={plan.id}
                className="card-surface flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-zinc-400"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-600">
                        {plan.durationLabel}
                      </span>
                      <h3 className="mt-3 text-lg font-bold tracking-tight text-zinc-950">
                        {plan.name}
                      </h3>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        plan.active
                          ? 'bg-zinc-900 text-white'
                          : 'border border-zinc-200 bg-zinc-100 text-zinc-600'
                      }`}
                    >
                      {plan.active ? 'Published' : 'Archived'}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold tracking-tight tabular-nums text-zinc-950">
                      {formatCurrency(plan.price, currencySymbol)}
                    </span>
                    <span className="text-xs font-medium text-zinc-500">
                      / {plan.durationLabel.toLowerCase()}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {plan.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-600">
                    <Users className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                    <span className="tabular-nums">
                      {activeCount} active · {memberCount} total
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEditPlan(plan)}
                      aria-label={`Edit ${plan.name}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeletePlan(plan)}
                      aria-label={`Delete ${plan.name}`}
                      className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
