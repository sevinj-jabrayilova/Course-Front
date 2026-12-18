import type { RegisterPayload, Session } from '@/lib/types';
import {
  clearAuthCookies,
  setAuthCookie,
  setOnboardingDoneCookie,
  setOnboardingPendingCookie,
} from '@/lib/utils/cookies';
import { requestJson } from '../http';
import {
  nullableSessionSchema,
  okResponseSchema,
  sessionSchema,
} from '../schemas';

const SESSION_TOKEN_KEY = 'reviewlab_session_token';
const SESSION_USER_KEY = 'reviewlab_session';

function persistSession(session: Session): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SESSION_TOKEN_KEY, session.token);
    window.localStorage.setItem(SESSION_USER_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors
  }
  setAuthCookie();
}

function clearDayPlans(): void {
  if (typeof window === 'undefined') return;
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith('dayplan:')) {
        keysToRemove.push(key);
      }
    }
    for (const key of keysToRemove) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage errors
  }
}

function clearPersistedSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(SESSION_TOKEN_KEY);
    window.localStorage.removeItem(SESSION_USER_KEY);
  } catch {
    // Ignore storage errors
  }
  clearDayPlans();
  clearAuthCookies();
}

export async function postLogin(
  email: string,
  password: string
): Promise<Session> {
  const session = await requestJson('/api/auth/login', sessionSchema, {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  clearDayPlans();
  persistSession(session);
  setOnboardingDoneCookie();
  return session;
}

export async function postRegister(payload: RegisterPayload): Promise<Session> {
  const session = await requestJson('/api/auth/register', sessionSchema, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  clearDayPlans();
  persistSession(session);
  setOnboardingPendingCookie();
  return session;
}

export async function postLogout(): Promise<void> {
  await requestJson('/api/auth/logout', okResponseSchema, {
    method: 'POST',
  });
  clearPersistedSession();
}

export async function fetchSession(): Promise<Session | null> {
  const session = await requestJson('/api/auth/session', nullableSessionSchema);
  if (session) {
    persistSession(session);
  } else {
    clearPersistedSession();
  }
  return session;
}
