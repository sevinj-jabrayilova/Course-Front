import { Inbox } from 'lucide-react';
import type { ReactNode } from 'react';
import { az } from '@/i18n/az';

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({
  title = az.common.emptyTitle,
  description = az.common.emptyDescription,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-12 text-center">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]">
        <Inbox className="h-4 w-4" aria-hidden="true" />
      </div>
      <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
        {title}
      </h2>
      <p className="mt-1 max-w-md text-[14px] text-[var(--text-muted)]">
        {description}
      </p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
