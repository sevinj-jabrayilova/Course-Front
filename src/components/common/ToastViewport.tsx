'use client';

import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { az } from '@/i18n/az';
import { useToastStore, type ToastVariant } from '@/lib/stores/toast-store';
import { cn } from '@/lib/utils/cn';

function ToastIcon({ variant }: { variant: ToastVariant }) {
  if (variant === 'success') {
    return (
      <CheckCircle2
        className="h-4 w-4 shrink-0 text-[var(--semantic-success)]"
        aria-hidden="true"
      />
    );
  }
  if (variant === 'error' || variant === 'warning') {
    return (
      <AlertCircle
        className={cn(
          'h-4 w-4 shrink-0',
          variant === 'error'
            ? 'text-[var(--semantic-error)]'
            : 'text-[var(--semantic-warning)]'
        )}
        aria-hidden="true"
      />
    );
  }
  return (
    <Info
      className="h-4 w-4 shrink-0 text-[var(--accent)]"
      aria-hidden="true"
    />
  );
}

export function ToastViewport() {
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="popover-shadow ui-transition flex items-center justify-between gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-[14px] text-[var(--text-primary)]"
        >
          <div className="flex items-center gap-2">
            <ToastIcon variant={toast.variant} />
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label={az.common.close}
            className="rounded-[6px] p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
