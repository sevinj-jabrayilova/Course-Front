import { NextResponse, type NextRequest } from 'next/server';
import {
  AUTH_COOKIE,
  ONBOARDING_DONE_COOKIE,
  ONBOARDING_PENDING_COOKIE,
} from '@/lib/utils/cookies';

const PROTECTED_PREFIXES = [
  '/panel',
  '/oyren',
  '/mesq',
  '/oz-kod',
  '/interview',
  '/proqres',
  '/ayarlar',
  '/onboarding',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const isAuthenticated = request.cookies.get(AUTH_COOKIE)?.value === '1';
  if (!isAuthenticated) {
    const loginUrl = new URL('/giris', request.url);
    return NextResponse.redirect(loginUrl);
  }

  const onboardingPending =
    request.cookies.get(ONBOARDING_PENDING_COOKIE)?.value === '1';
  const onboardingDone =
    request.cookies.get(ONBOARDING_DONE_COOKIE)?.value === '1';

  if (
    pathname.startsWith('/panel') &&
    onboardingPending &&
    !onboardingDone
  ) {
    const onboardingUrl = new URL('/onboarding', request.url);
    return NextResponse.redirect(onboardingUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/panel/:path*',
    '/oyren/:path*',
    '/mesq/:path*',
    '/oz-kod/:path*',
    '/interview/:path*',
    '/proqres/:path*',
    '/ayarlar/:path*',
    '/onboarding/:path*',
  ],
};
