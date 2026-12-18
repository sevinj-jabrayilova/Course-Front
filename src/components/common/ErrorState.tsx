import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { az } from '@/i18n/az';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = az.common.errorTitle,
  description = az.common.errorDescription,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-[8px] border border-[var(--semantic-error)]/30 bg-[var(--bg-surface)] px-6 py-12 text-center"
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[6px] bg-[var(--semantic-error-muted)] text-[var(--semantic-error)]">
        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
      </div>
      <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
        {title}
      </h2>
      <p className="mt-1 max-w-md text-[14px] text-[var(--text-muted)]">
        {description}
      </p>
      {onRetry ? (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="mt-4 gap-1.5 rounded-[6px]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{az.common.retry}</span>
        </Button>
      ) : null}
    </div>
  );
}
