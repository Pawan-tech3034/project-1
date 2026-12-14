import { useState } from 'react';
import { ActivityMonthPoint } from '../../types';

interface ActivityChartProps {
  series6M: ActivityMonthPoint[];
  series12M: ActivityMonthPoint[];
}

export function ActivityChart({ series6M, series12M }: ActivityChartProps) {
  const [range, setRange] = useState<'6M' | '12M'>('6M');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const data = range === '6M' ? series6M : series12M;
  const maxVal = Math.max(
    10,
    ...data.map((d) => Math.max(d.signups, d.renewals))
  );
  // Round ceiling up to a clean multiple of 5
  const yMax = Math.ceil(maxVal / 5) * 5 + 5;
  const ticks = [0, Math.round(yMax * 0.33), Math.round(yMax * 0.66), yMax];

  const totalSignups = data.reduce((acc, d) => acc + d.signups, 0);
  const totalRenewals = data.reduce((acc, d) => acc + d.renewals, 0);

  return (
    <div className="card-surface rounded-2xl p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-zinc-950">
            Membership Activity
          </h3>
          <p className="mt-0.5 text-sm text-zinc-500">
            New sign-ups and membership renewals over time
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-4 text-xs font-medium text-zinc-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-zinc-900" aria-hidden="true" />
              Sign-ups ({totalSignups})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-zinc-300" aria-hidden="true" />
              Renewals ({totalRenewals})
            </span>
          </div>

          <div
            className="inline-flex rounded-xl border border-zinc-200 bg-zinc-100 p-0.5"
            role="group"
            aria-label="Chart timeframe"
          >
            {(['6M', '12M'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setRange(opt);
                  setHoveredIndex(null);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  range === opt
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Area */}
      <div className="mt-6">
        <div className="relative flex h-56 items-end gap-2 sm:gap-3">
          {/* Y-axis grid lines */}
          <div
            className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-7"
            aria-hidden="true"
          >
            {[...ticks].reverse().map((tick, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-6 text-right text-[11px] tabular-nums text-zinc-400">
                  {tick}
                </span>
                <div className="h-px flex-1 border-b border-dashed border-zinc-200" />
              </div>
            ))}
          </div>

          {/* Bars */}
          <div className="relative z-10 flex h-full w-full items-end gap-1.5 pl-8 sm:gap-3">
            {data.map((point, idx) => {
              const signupPct = Math.max(4, (point.signups / yMax) * 100);
              const renewalPct = Math.max(4, (point.renewals / yMax) * 100);
              const isHovered = hoveredIndex === idx;

              return (
                <div
                  key={point.monthKey}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex(null)}
                  tabIndex={0}
                  aria-label={`${point.label}: ${point.signups} sign-ups, ${point.renewals} renewals`}
                >
                  {isHovered && (
                    <div className="absolute -top-2 z-20 -translate-y-full rounded-xl border border-zinc-200 bg-zinc-950 px-3 py-2 text-xs text-white shadow-lg whitespace-nowrap">
                      <p className="font-semibold text-zinc-100">{point.label}</p>
                      <p className="mt-0.5 tabular-nums text-zinc-300">
                        Sign-ups: <span className="font-medium text-white">{point.signups}</span>
                      </p>
                      <p className="tabular-nums text-zinc-300">
                        Renewals: <span className="font-medium text-white">{point.renewals}</span>
                      </p>
                    </div>
                  )}

                  <div className="flex h-[calc(100%-1.75rem)] w-full items-end justify-center gap-1 px-0.5 sm:gap-1.5">
                    <div
                      className={`w-full max-w-[16px] rounded-t-md transition-all duration-300 ${
                        isHovered ? 'bg-zinc-950' : 'bg-zinc-900'
                      }`}
                      style={{ height: `${signupPct}%` }}
                    />
                    <div
                      className={`w-full max-w-[16px] rounded-t-md transition-all duration-300 ${
                        isHovered ? 'bg-zinc-400' : 'bg-zinc-300'
                      }`}
                      style={{ height: `${renewalPct}%` }}
                    />
                  </div>

                  <span className="mt-2 h-5 text-[11px] font-medium text-zinc-500">
                    {point.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
