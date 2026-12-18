'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';
import { az } from '@/i18n/az';
import { ROUTES } from '@/lib/constants/routes';
import { useSession } from '@/lib/hooks/useSession';
import { useTracks } from '@/lib/hooks/useTracks';
import { useUiStore } from '@/lib/stores/ui-store';

export function TopBar() {
  const router = useRouter();
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);
  const setMobileNavOpen = useUiStore((state) => state.setMobileNavOpen);
  const activeTrackId = useUiStore((state) => state.activeTrackId);
  const setActiveTrackId = useUiStore((state) => state.setActiveTrackId);

  const { data: tracks, isLoading: tracksLoading } = useTracks();
  const { user, isAuthenticated, isLoading: sessionLoading, logout } =
    useSession();

  const currentTrack =
    tracks?.find((t) => t.id === activeTrackId) ?? tracks?.[0];

  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => setMobileNavOpen(true)}
          aria-label={az.nav.openMenu}
          className="rounded-[6px] text-[var(--text-muted)] lg:hidden"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </Button>

        {tracksLoading ? (
          <Skeleton className="h-7 w-40 rounded-[6px] bg-[var(--bg-elevated)]" />
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-app)] px-2.5 text-[14px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <span className="max-w-[160px] truncate">
                  {currentTrack?.title ?? az.topbar.activeTrack}
                </span>
                <ChevronDown
                  className="h-4 w-4 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="popover-shadow w-56 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[var(--text-primary)]"
            >
              <DropdownMenuLabel className="px-2 py-1 text-[12px] font-medium text-[var(--text-muted)]">
                {az.topbar.activeTrack}
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-[var(--border-subtle)]" />
              {tracks?.map((track) => (
                <DropdownMenuItem
                  key={track.id}
                  disabled={!track.isAvailable}
                  onSelect={() => setActiveTrackId(track.id)}
                  className="flex items-center justify-between rounded-[6px] px-2 py-1.5 text-[14px]"
                >
                  <span className="truncate">{track.title}</span>
                  {!track.isAvailable ? (
                    <span className="ml-2 text-[12px] text-[var(--text-muted)]">
                      {az.common.comingSoon}
                    </span>
                  ) : null}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={toggleTheme}
          aria-label={az.topbar.themeLabel}
          title={
            theme === 'dark' ? az.topbar.themeLight : az.topbar.themeDark
          }
          className="h-8 w-8 rounded-[6px] text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )}
        </Button>

        {sessionLoading ? (
          <Skeleton className="h-8 w-24 rounded-[6px] bg-[var(--bg-elevated)]" />
        ) : isAuthenticated && user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-app)] px-2.5 text-[14px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <User
                  className="h-4 w-4 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <span className="max-w-[120px] truncate">{user.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="popover-shadow w-52 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[var(--text-primary)]"
            >
              <DropdownMenuLabel className="px-2 py-1 text-[12px] font-normal text-[var(--text-muted)]">
                {user.email}
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-[var(--border-subtle)]" />
              <DropdownMenuItem
                onSelect={() => {
                  void logout().then(() => {
                    router.push(ROUTES.login);
                  });
                }}
                className="flex items-center gap-2 rounded-[6px] px-2 py-1.5 text-[14px] text-[var(--semantic-error)]"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{az.topbar.signOut}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 rounded-[6px] border-[var(--border-subtle)] bg-[var(--bg-app)] px-2.5 text-[14px] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
          >
            <Link href={ROUTES.login}>
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>{az.topbar.signIn}</span>
            </Link>
          </Button>
        )}
      </div>
    </header>
  );
}
