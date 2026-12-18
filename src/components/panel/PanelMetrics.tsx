'use client';

import { ErrorState } from '@/components/common/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';
import { az } from '@/i18n/az';
import { useProgress } from '@/lib/hooks/useProgress';
import { useTopics } from '@/lib/hooks/useTracks';
import { useUiStore } from '@/lib/stores/ui-store';
import type { Capability } from '@/lib/types';
import { topicState } from '@/lib/utils/capability';

export function PanelMetrics() {
  const activeTrackId = useUiStore((s) => s.activeTrackId);
  const { progressQuery } = useProgress();
  const topicsQuery = useTopics(activeTrackId);

  if (progressQuery.isLoading || topicsQuery.isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
          >
            <Skeleton className="h-8 w-16 rounded-[6px] bg-[var(--bg-elevated)]" />
            <Skeleton className="mt-2 h-4 w-32 rounded-[6px] bg-[var(--bg-elevated)]" />
          </div>
        ))}
      </div>
    );
  }

  if (progressQuery.isError || topicsQuery.isError) {
    return (
      <ErrorState
        onRetry={() => {
          void progressQuery.refetch();
          void topicsQuery.refetch();
        }}
      />
    );
  }

  const progress = progressQuery.data;
  const topics = topicsQuery.data ?? [];
  const capabilities = progress?.capabilities ?? [];

  const capMap = new Map<string, Capability>();
  for (const cap of capabilities) {
    capMap.set(cap.topicSlug, cap);
  }

  const attemptedCaps = capabilities.filter((cap) => cap.attempts > 0);
  const averageScore =
    attemptedCaps.length > 0
      ? Math.round(
          attemptedCaps.reduce((sum, cap) => sum + cap.score, 0) /
            attemptedCaps.length
        )
      : 0;

  const masteredCount = topics.filter(
    (topic) => topicState(topic, capMap.get(topic.slug), capMap) === 'mastered'
  ).length;

  const cards = [
    {
      id: 'completed',
      value: String(progress?.totalTasksCompleted ?? 0),
      label: az.panel.metrics.completedTasks,
    },
    {
      id: 'avg-score',
      value: `${averageScore}%`,
      label: az.panel.metrics.averageScore,
    },
    {
      id: 'mastered',
      value: `${masteredCount}/${topics.length}`,
      label: az.panel.metrics.masteredTopics,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.id}
          className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
        >
          <div className="text-[28px] leading-tight font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {card.value}
          </div>
          <div className="mt-1 text-[12px] text-[var(--text-muted)]">
            {card.label}
          </div>
        </div>
      ))}
    </div>
  );
}
