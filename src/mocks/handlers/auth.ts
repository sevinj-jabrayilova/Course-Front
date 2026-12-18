import { http, HttpResponse } from 'msw';
import type { RegisterPayload, Session, UserProfile } from '@/lib/types';
import { mockStore } from '../store';
import {
  decodeUtf8Base64,
  encodeUtf8Base64,
  randomDelay,
} from '../utils';

const TOKEN_PREFIX = 'rl-mock.';

function createMockToken(user: UserProfile): string {
  return `${TOKEN_PREFIX}${encodeUtf8Base64(JSON.stringify(user))}`;
}

function parseMockToken(authHeader: string | null): UserProfile | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token.startsWith(TOKEN_PREFIX)) {
    return null;
  }
  try {
    const json = decodeUtf8Base64(token.slice(TOKEN_PREFIX.length));
    return JSON.parse(json) as UserProfile;
  } catch {
    return null;
  }
}

function buildSession(user: UserProfile): Session {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  return {
    token: createMockToken(user),
    user,
    expiresAt,
  };
}

export const authHandlers = [
  http.post('/api/auth/login', async ({ request }) => {
    await randomDelay();
    const body = (await request.json()) as {
      email: string;
      password: string;
    };

    const nameFromEmail = body.email.split('@')[0] || 'İstifadəçi';
    const user: UserProfile = {
      id: 'user-demo-1',
      name: nameFromEmail,
      email: body.email,
      preferredTrackId: 'track-csharp',
    };

    mockStore.restoreDemoSeed();
    return HttpResponse.json(buildSession(user));
  }),

  http.post('/api/auth/register', async ({ request }) => {
    await randomDelay();
    const body = (await request.json()) as RegisterPayload;
    const user: UserProfile = {
      id: `user-${Date.now()}`,
      name: body.name,
      email: body.email,
      preferredTrackId: body.preferredTrackId ?? 'track-csharp',
    };

    mockStore.resetToEmpty();
    return HttpResponse.json(buildSession(user), { status: 201 });
  }),

  http.post('/api/auth/logout', async () => {
    await randomDelay();
    return HttpResponse.json({ ok: true });
  }),

  http.get('/api/auth/session', async ({ request }) => {
    await randomDelay();
    const user = parseMockToken(request.headers.get('Authorization'));
    if (!user) {
      return HttpResponse.json(null);
    }
    return HttpResponse.json(buildSession(user));
  }),
];
