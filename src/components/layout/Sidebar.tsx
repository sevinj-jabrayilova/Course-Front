'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  BookOpen,
  Code2,
  FileCode2,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  TerminalSquare,
  Timer,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { az } from '@/i18n/az';
import { ROUTES } from '@/lib/constants/routes';
import { useUiStore } from '@/lib/stores/ui-store';
import { cn } from '@/lib/utils/cn';

interface NavItem {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
}

const NAV_ITEMS: NavItem[] = [
  { href: ROUTES.panel, label: az.nav.panel, icon: LayoutDashboard },
  { href: ROUTES.oyren, label: az.nav.oyren, icon: BookOpen },
  { href: ROUTES.mesq, label: az.nav.mesq, icon: Code2 },
  { href: ROUTES.ozKod, label: az.nav.ozKod, icon: FileCode2 },
  { href: ROUTES.interview, label: az.nav.interview, icon: Timer },
  { href: ROUTES.proqres, label: az.nav.proqres, icon: BarChart3 },
  { href: ROUTES.ayarlar, label: az.nav.ayarlar, icon: Settings },
];

function isRouteActive(pathname: string, href: string): boolean {
  if (pathname === href) return true;
  return pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const toggleCollapsed = useUiStore((state) => state.toggleSidebarCollapsed);
  const mobileOpen = useUiStore((state) => state.mobileNavOpen);
  const setMobileOpen = useUiStore((state) => state.setMobileNavOpen);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, setMobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, setMobileOpen]);

  const renderLinks = (isCollapsed: boolean) => (
    <nav aria-label={az.brand.name} className="flex flex-1 flex-col gap-1 p-2">
      {NAV_ITEMS.map((item) => {
        const active = isRouteActive(pathname, item.href);
        const Icon = item.icon;
        const linkEl = (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'ui-transition flex h-9 items-center gap-2.5 rounded-[6px] px-2.5 text-[14px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]',
              active
                ? 'bg-[var(--accent-muted)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]',
              isCollapsed && 'justify-center px-0'
            )}
          >
            <Icon
              className={cn(
                'h-4 w-4 shrink-0',
                active ? 'text-[var(--accent)]' : 'text-current'
              )}
              aria-hidden="true"
            />
            {!isCollapsed ? <span className="truncate">{item.label}</span> : null}
          </Link>
        );

        if (isCollapsed) {
          return (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>{linkEl}</TooltipTrigger>
              <TooltipContent
                side="right"
                className="popover-shadow rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[12px] text-[var(--text-primary)]"
              >
                {item.label}
              </TooltipContent>
            </Tooltip>
          );
        }

        return linkEl;
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'ui-transition hidden shrink-0 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:flex',
          collapsed ? 'w-[56px]' : 'w-[224px]'
        )}
      >
        <div
          className={cn(
            'flex h-12 items-center border-b border-[var(--border-subtle)] px-3',
            collapsed ? 'justify-center' : 'justify-between'
          )}
        >
          <Link
            href={ROUTES.panel}
            className="flex items-center gap-2 rounded-[6px] text-[14px] font-semibold text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <TerminalSquare
              className="h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            {!collapsed ? (
              <span className="tracking-tight">{az.brand.name}</span>
            ) : null}
          </Link>

          {!collapsed ? (
            <span className="rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[12px] font-medium text-[var(--text-muted)]">
              {az.common.betaBadge}
            </span>
          ) : null}
        </div>

        {renderLinks(collapsed)}

        <div className="border-t border-[var(--border-subtle)] p-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={toggleCollapsed}
            aria-label={
              collapsed ? az.nav.expandSidebar : az.nav.collapseSidebar
            }
            className={cn(
              'h-8 w-full rounded-[6px] text-[14px] text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]',
              collapsed ? 'justify-center px-0' : 'justify-start gap-2 px-2.5'
            )}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <>
                <PanelLeftClose
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{az.nav.collapseSidebar}</span>
              </>
            )}
          </Button>
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={az.brand.name}
        >
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="popover-shadow relative z-10 flex w-[248px] flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="flex h-12 items-center justify-between border-b border-[var(--border-subtle)] px-3">
              <Link
                href={ROUTES.panel}
                className="flex items-center gap-2 text-[14px] font-semibold text-[var(--text-primary)]"
              >
                <TerminalSquare
                  className="h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{az.brand.name}</span>
              </Link>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setMobileOpen(false)}
                aria-label={az.nav.closeMenu}
                className="rounded-[6px] text-[var(--text-muted)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            {renderLinks(false)}
          </aside>
        </div>
      ) : null}
    </>
  );
}
