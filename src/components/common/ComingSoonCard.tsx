import Link from 'next/link';
import { Clock } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { az } from '@/i18n/az';
import { ROUTES } from '@/lib/constants/routes';

interface ComingSoonCardProps {
  title: string;
  subtitle: string;
  metaLabel?: string;
}

export function ComingSoonCard({
  title,
  subtitle,
  metaLabel,
}: ComingSoonCardProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          <Badge
            variant="outline"
            className="rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-muted)]"
          >
            {az.common.comingSoon}
          </Badge>
        }
      />

      <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
                {az.common.comingSoon}
              </h2>
              {metaLabel ? (
                <span className="rounded-[6px] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[12px] text-[var(--text-muted)]">
                  {metaLabel}
                </span>
              ) : null}
            </div>
            <p className="max-w-xl text-[14px] text-[var(--text-muted)]">
              {az.common.comingSoonDescription}
            </p>
            <div className="pt-2">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-[6px]"
              >
                <Link href={ROUTES.panel}>{az.common.openPanel}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
