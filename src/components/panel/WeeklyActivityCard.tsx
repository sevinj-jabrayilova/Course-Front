'use client';

import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';
import { az } from '@/i18n/az';
import { useProgress } from '@/lib/hooks/useProgress';
import { cn } from '@/lib/utils/cn';
import { formatDateAz } from '@/lib/utils/format';

export function WeeklyActivityCard() {
  const { activityQuery } = useProgress();

  if (activityQuery.isLoading) {
    return (
      <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <Skeleton className="mb-4 h-5 w-36 rounded-[6px] bg-[var(--bg-elevated)]" />
        <Skeleton className="h-28 w-full rounded-[6px] bg-[var(--bg-elevated)]" />
      </section>
    );
  }

  if (activityQuery.isError) {
    return (
      <ErrorState
        onRetry={() => {
          void activityQuery.refetch();
        }}
      />
    );
  }

  const entries = activityQuery.data ?? [];
  const totalCount = entries.reduce((sum, entry) => sum + entry.count, 0);
  const maxCount = Math.max(1, ...entries.map((entry) => entry.count));

  return (
    <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
          {az.panel.weeklyActivity.title}
        </h2>
        <span className="text-[12px] text-[var(--text-muted)]">
          {totalCount} {az.panel.weeklyActivity.tasksSuffix}
        </span>
      </div>

      {entries.length === 0 || totalCount === 0 ? (
        <EmptyState
          title={az.panel.weeklyActivity.empty}
          description={az.common.emptyDescription}
        />
      ) : (
        <div
          className="grid grid-cols-7 items-end gap-2 pt-2"
          role="img"
          aria-label={az.panel.weeklyActivity.title}
        >
          {entries.slice(-7).map((entry, idx) => {
            const heightPercent =
              entry.count === 0
                ? 10
                : Math.max(20, Math.round((entry.count / maxCount) * 100));
            const dayLabel =
              az.panel.weeklyActivity.dayLabels[idx] ?? formatDateAz(entry.date);

            return (
              <div
                key={entry.date}
                title={`${formatDateAz(entry.date)} — ${entry.count} ${az.panel.weeklyActivity.tasksSuffix}`}
                className="flex flex-col items-center gap-1.5"
              >
                <span className="font-mono text-[12px] text-[var(--text-muted)]">
                  {entry.count}
                </span>
                <div className="flex h-24 w-full items-end justify-center">
                  <div
                    className={cn(
                      'ui-transition w-full max-w-[28px] rounded-[6px]',
                      entry.count > 0
                        ? 'bg-[var(--accent)]'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
                    )}
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
                <span className="text-[12px] text-[var(--text-subtle)]">
                  {dayLabel}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
