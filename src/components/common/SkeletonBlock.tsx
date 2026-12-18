import { Skeleton } from '@/components/ui/skeleton';
import { az } from '@/i18n/az';

export function PageSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label={az.common.loading}>
      <div className="space-y-2">
        <Skeleton className="h-7 w-48 rounded-[6px] bg-[var(--bg-elevated)]" />
        <Skeleton className="h-4 w-80 max-w-full rounded-[6px] bg-[var(--bg-elevated)]" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton className="h-32 rounded-[8px] bg-[var(--bg-surface)]" />
        <Skeleton className="h-32 rounded-[8px] bg-[var(--bg-surface)]" />
      </div>
    </div>
  );
}
