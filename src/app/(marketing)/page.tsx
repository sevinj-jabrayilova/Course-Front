import Link from 'next/link';
import { ArrowRight, TerminalSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { az } from '@/i18n/az';
import { ROUTES } from '@/lib/constants/routes';

export default function MarketingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-app)] text-[var(--text-primary)]">
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 sm:px-6">
          <Link
            href={ROUTES.home}
            className="flex items-center gap-2 text-[14px] font-semibold text-[var(--text-primary)]"
          >
            <TerminalSquare
              className="h-4 w-4 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>{az.brand.name}</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="rounded-[6px] text-[14px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <Link href={ROUTES.login}>{az.pages.marketing.loginCta}</Link>
            </Button>
            <Button
              asChild
              size="sm"
              className="rounded-[6px] bg-[var(--accent)] text-[14px] font-medium text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)]"
            >
              <Link href={ROUTES.panel}>{az.pages.marketing.startCta}</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center px-4 py-16 sm:px-6">
        <div className="max-w-2xl space-y-6">
          <Badge
            variant="outline"
            className="rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-muted)]"
          >
            {az.common.comingSoon} · {az.common.betaBadge}
          </Badge>
          <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[32px]">
            {az.brand.name} — {az.brand.shortDescription}
          </h1>
          <p className="prose-reading text-[var(--text-muted)]">
            {az.pages.marketing.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              asChild
              className="h-9 gap-2 rounded-[8px] bg-[var(--accent)] px-4 text-[14px] font-medium text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)]"
            >
              <Link href={ROUTES.panel}>
                <span>{az.pages.marketing.startCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-9 rounded-[8px] border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
            >
              <Link href={ROUTES.register}>
                {az.pages.marketing.registerCta}
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
