'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { az } from '@/i18n/az';
import { ROUTES } from '@/lib/constants/routes';
import { useProgress } from '@/lib/hooks/useProgress';
import { useTopics } from '@/lib/hooks/useTracks';
import { useUiStore } from '@/lib/stores/ui-store';

export function WeakTopicsCard() {
  const activeTrackId = useUiStore((s) => s.activeTrackId);
  const { progressQuery } = useProgress();
  const topicsQuery = useTopics(activeTrackId);

  if (progressQuery.isLoading || topicsQuery.isLoading) {
    return (
      <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <Skeleton className="mb-4 h-5 w-36 rounded-[6px] bg-[var(--bg-elevated)]" />
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <Skeleton
              key={item}
              className="h-11 w-full rounded-[6px] bg-[var(--bg-elevated)]"
            />
          ))}
        </div>
      </section>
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

  const topics = topicsQuery.data ?? [];
  const capabilities = progressQuery.data?.capabilities ?? [];

  const rows = capabilities
    .filter((cap) => cap.attempts > 0 && cap.score < 85)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map((cap) => {
      const topic = topics.find((t) => t.slug === cap.topicSlug);
      return {
        cap,
        title: topic?.title ?? cap.topicSlug,
      };
    });

  return (
    <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
          {az.panel.weakTopics.title}
        </h2>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title={az.panel.weakTopics.empty}
          description={az.common.emptyDescription}
        />
      ) : (
        <ul className="divide-y divide-[var(--border-subtle)]">
          {rows.map(({ cap, title }) => {
            const isEstimated = cap.confidence < 0.3;
            return (
              <li
                key={cap.topicSlug}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="truncate text-[14px] font-medium text-[var(--text-primary)]">
                    {title}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--text-muted)]">
                    <span className="font-mono text-[var(--semantic-warning)]">
                      {cap.score}%
                    </span>
                    {isEstimated ? (
                      <Badge
                        variant="outline"
                        className="rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0 text-[12px] font-normal text-[var(--text-muted)]"
                      >
                        {az.panel.weakTopics.estimatedBadge}
                      </Badge>
                    ) : null}
                    <span>·</span>
                    <span>
                      {cap.attempts} {az.panel.weakTopics.questionsSuffix}
                    </span>
                  </div>
                </div>

                <Link
                  href={ROUTES.topic(cap.topicSlug)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-app)] px-2.5 py-1.5 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                >
                  <span>{az.panel.weakTopics.practiceLink}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
