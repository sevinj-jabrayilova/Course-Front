import { az } from '@/i18n/az';

/**
 * Formats milliseconds into mm:ss (e.g. "24:59").
 */
export function formatCountdown(ms: number): string {
  const safeSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Formats an ISO date string into DD.MM.YYYY (e.g. "12.03.2026").
 */
export function formatDateAz(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
}

/**
 * Formats minutes into Azerbaijani duration string (e.g. "45 dəqiqə").
 */
export function formatDurationMinutes(minutes: number): string {
  return `${minutes} ${az.common.minutesSuffix}`;
}
