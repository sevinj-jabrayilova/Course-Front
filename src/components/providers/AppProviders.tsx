'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState, type ReactNode } from 'react';
import { ToastViewport } from '@/components/common/ToastViewport';
import { TooltipProvider } from '@/components/ui/tooltip';
import { useUiStore } from '@/lib/stores/ui-store';

function ThemeSync() {
  const theme = useUiStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
  }, [theme]);

  return null;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  const [mswReady, setMswReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function initMocks() {
      if (typeof window === 'undefined') {
        return;
      }
      try {
        const { worker } = await import('@/mocks/browser');
        await worker.start({
          onUnhandledFrame: 'bypass',
          quiet: true,
        });
      } finally {
        if (active) {
          setMswReady(true);
        }
      }
    }

    void initMocks();

    return () => {
      active = false;
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeSync />
      <TooltipProvider delayDuration={150}>
        {mswReady ? (
          children
        ) : (
          <div className="flex min-h-screen items-center justify-center bg-[var(--bg-app)]">
            <div className="h-5 w-32 animate-pulse rounded-[6px] bg-[var(--bg-elevated)]" />
          </div>
        )}
        <ToastViewport />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
