'use client';

import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import Link from 'next/link';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { az } from '@/i18n/az';
import { ROUTES } from '@/lib/constants/routes';
import { useProgress } from '@/lib/hooks/useProgress';
import { usePath, useTopics } from '@/lib/hooks/useTracks';
import { useUiStore } from '@/lib/stores/ui-store';
import type { Capability } from '@/lib/types';
import { topicState } from '@/lib/utils/capability';
import { formatDurationMinutes } from '@/lib/utils/format';

export function NextStepCard() {
  const activeTrackId = useUiStore((s) => s.activeTrackId);
  const topicsQuery = useTopics(activeTrackId);
  const pathQuery = usePath();
  const { progressQuery } = useProgress();

  if (
    topicsQuery.isLoading ||
    pathQuery.isLoading ||
    progressQuery.isLoading
  ) {
    return (
      <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <Skeleton className="mb-3 h-4 w-28 rounded-[6px] bg-[var(--bg-elevated)]" />
        <Skeleton className="mb-2 h-6 w-48 rounded-[6px] bg-[var(--bg-elevated)]" />
        <Skeleton className="mb-4 h-12 w-full rounded-[6px] bg-[var(--bg-elevated)]" />
        <Skeleton className="h-9 w-full rounded-[8px] bg-[var(--bg-elevated)]" />
      </section>
    );
  }

  if (topicsQuery.isError || pathQuery.isError || progressQuery.isError) {
    return (
      <ErrorState
        onRetry={() => {
          void topicsQuery.refetch();
          void pathQuery.refetch();
          void progressQuery.refetch();
        }}
      />
    );
  }

  const topics = [...(topicsQuery.data ?? [])].sort(
    (a, b) => a.order - b.order
  );
  const capabilities = progressQuery.data?.capabilities ?? [];
  const capMap = new Map<string, Capability>();
  for (const cap of capabilities) {
    capMap.set(cap.topicSlug, cap);
  }

  const secondPathSlug = pathQuery.data?.[1]?.topicSlug;
  const nextTopic =
    topics.find(
      (t) =>
        t.slug === secondPathSlug &&
        topicState(t, capMap.get(t.slug), capMap) !== 'locked'
    ) ??
    topics.find((t) => {
      const state = topicState(t, capMap.get(t.slug), capMap);
      return state === 'available' || state === 'practiced';
    }) ??
    topics[0];

  if (!nextTopic) {
    return (
      <EmptyState
        title={az.panel.nextStep.title}
        description={az.panel.nextStep.empty}
      />
    );
  }

  const state = topicState(nextTopic, capMap.get(nextTopic.slug), capMap);

  return (
    <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--text-muted)]">
          <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span>{az.panel.nextStep.title}</span>
        </div>
        <Badge
          variant="outline"
          className="rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[12px] text-[var(--text-muted)]"
        >
          {az.topicState[state]}
        </Badge>
      </div>

      <h2 className="text-[16px] leading-snug font-semibold text-[var(--text-primary)]">
        {nextTopic.title}
      </h2>

      <p className="mt-2 text-[14px] text-[var(--text-muted)]">
        {nextTopic.summary}
      </p>

      <div className="mt-3 flex items-center gap-1.5 text-[12px] text-[var(--text-subtle)]">
        <Clock className="h-4 w-4" aria-hidden="true" />
        <span>{formatDurationMinutes(nextTopic.estimatedMinutes)}</span>
      </div>

      <div className="mt-5">
        <Button
          asChild
          variant="outline"
          className="h-9 w-full justify-between rounded-[8px] border-[var(--border-subtle)] bg-[var(--bg-app)] text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
        >
          <Link href={ROUTES.topic(nextTopic.slug)}>
            <span>{az.panel.nextStep.openTopic}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
