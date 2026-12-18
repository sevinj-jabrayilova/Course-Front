'use client';

import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';
import { ErrorState } from '@/components/common/ErrorState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { az } from '@/i18n/az';
import { ROUTES } from '@/lib/constants/routes';
import { useProgress } from '@/lib/hooks/useProgress';
import { useTasks } from '@/lib/hooks/useTask';
import { usePath, useTopics } from '@/lib/hooks/useTracks';
import { useUiStore } from '@/lib/stores/ui-store';

export function ContinueCard() {
  const activeTrackId = useUiStore((s) => s.activeTrackId);
  const pathQuery = usePath();
  const topicsQuery = useTopics(activeTrackId);
  const tasksQuery = useTasks();
  const { progressQuery } = useProgress();

  if (pathQuery.isLoading || topicsQuery.isLoading) {
    return (
      <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="space-y-3">
          <Skeleton className="h-4 w-24 rounded-[6px] bg-[var(--bg-elevated)]" />
          <Skeleton className="h-6 w-64 rounded-[6px] bg-[var(--bg-elevated)]" />
          <Skeleton className="h-4 w-48 rounded-[6px] bg-[var(--bg-elevated)]" />
          <Skeleton className="h-9 w-32 rounded-[8px] bg-[var(--bg-elevated)]" />
        </div>
      </section>
    );
  }

  if (pathQuery.isError) {
    return (
      <ErrorState
        onRetry={() => {
          void pathQuery.refetch();
        }}
      />
    );
  }

  const firstItem = pathQuery.data?.[0];
  const topics = topicsQuery.data ?? [];
  const tasks = tasksQuery.data ?? [];
  const totalCompleted = progressQuery.data?.totalTasksCompleted ?? 0;

  if (!firstItem || (totalCompleted === 0 && firstItem.state === 'todo')) {
    const starterHref = firstItem?.taskId
      ? ROUTES.task(firstItem.taskId)
      : ROUTES.task('task-1');

    return (
      <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <span className="text-[12px] font-medium text-[var(--text-muted)]">
              {az.panel.continueTitle}
            </span>
            <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">
              {az.panel.firstTaskReady}
            </h2>
            <p className="text-[14px] text-[var(--text-muted)]">
              {firstItem?.reason ?? az.panel.firstTaskDescription}
            </p>
          </div>
          <Button
            asChild
            className="h-9 shrink-0 gap-1.5 rounded-[8px] bg-[var(--accent)] px-4 text-[14px] font-medium text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)]"
          >
            <Link href={starterHref}>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{az.panel.startFirstTask}</span>
            </Link>
          </Button>
        </div>
      </section>
    );
  }

  const matchedTopic = topics.find((t) => t.slug === firstItem.topicSlug);
  const matchedTask = firstItem.taskId
    ? tasks.find((t) => t.id === firstItem.taskId)
    : undefined;

  const targetHref = firstItem.taskId
    ? ROUTES.task(firstItem.taskId)
    : ROUTES.topic(firstItem.topicSlug);

  return (
    <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-medium text-[var(--text-muted)]">
              {az.panel.continueTitle}
            </span>
            <Badge
              variant="outline"
              className="rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[12px] font-medium text-[var(--text-primary)]"
            >
              {az.pathKinds[firstItem.kind]}
            </Badge>
            {matchedTask ? (
              <Badge
                variant="outline"
                className="rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-app)] px-2 py-0.5 text-[12px] text-[var(--text-muted)]"
              >
                {az.taskKinds[matchedTask.kind]}
              </Badge>
            ) : null}
          </div>

          <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">
            {matchedTask?.title ?? matchedTopic?.title ?? firstItem.topicSlug}
          </h2>

          <p className="text-[14px] text-[var(--text-muted)]">
            {firstItem.reason}
          </p>
        </div>

        <Button
          asChild
          className="h-9 shrink-0 gap-1.5 rounded-[8px] bg-[var(--accent)] px-4 text-[14px] font-medium text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)]"
        >
          <Link href={targetHref}>
            <span>{az.panel.continueCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
