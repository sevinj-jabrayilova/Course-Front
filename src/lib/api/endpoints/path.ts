import type { PathItem } from '@/lib/types';
import { requestJson } from '../http';
import { pathResponseSchema } from '../schemas';

function getTodayStorageKey(now = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `dayplan:${year}-${month}-${day}`;
}

function readLockedDayPlan(key: string): PathItem[] | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsedJson: unknown = JSON.parse(raw);
    const validated = pathResponseSchema.safeParse(parsedJson);
    return validated.success ? validated.data : null;
  } catch {
    return null;
  }
}

function writeLockedDayPlan(key: string, items: PathItem[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Fetches today's learning path and locks it per calendar day in localStorage.
 * Subsequent calls on the same day return the locked plan so submitAnswer never shifts today's plan.
 */
export async function fetchPath(): Promise<PathItem[]> {
  const key = getTodayStorageKey();
  const lockedPlan = readLockedDayPlan(key);
  if (lockedPlan) {
    return lockedPlan;
  }

  const items = await requestJson('/api/path', pathResponseSchema);
  writeLockedDayPlan(key, items);
  return items;
}
