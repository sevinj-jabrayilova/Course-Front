export const AUTH_COOKIE = 'reviewlab_auth';
export const ONBOARDING_PENDING_COOKIE = 'reviewlab_onboarding_pending';
export const ONBOARDING_DONE_COOKIE = 'reviewlab_onboarding_done';

function writeCookie(name: string, value: string, maxAgeSeconds: number): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`;
}

function deleteCookie(name: string): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

export function setAuthCookie(): void {
  writeCookie(AUTH_COOKIE, '1', 7 * 24 * 60 * 60);
}

export function clearAuthCookies(): void {
  deleteCookie(AUTH_COOKIE);
  deleteCookie(ONBOARDING_PENDING_COOKIE);
  deleteCookie(ONBOARDING_DONE_COOKIE);
}

export function setOnboardingPendingCookie(): void {
  deleteCookie(ONBOARDING_DONE_COOKIE);
  writeCookie(ONBOARDING_PENDING_COOKIE, '1', 7 * 24 * 60 * 60);
}

export function setOnboardingDoneCookie(): void {
  deleteCookie(ONBOARDING_PENDING_COOKIE);
  writeCookie(ONBOARDING_DONE_COOKIE, '1', 365 * 24 * 60 * 60);
}
