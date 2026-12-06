import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { COOKIE_NAME, signSessionToken, verifySessionToken } from '@/features/admin/utils/session';

export const dynamic = 'force-dynamic';

const AUTH_ATTEMPT_LIMIT = 5;
const AUTH_WINDOW_MS = 15 * 60 * 1000;
const attemptStore = new Map<string, { count: number; expiresAt: number }>();

const checkAuthRateLimit = (clientIp: string): boolean => {
  const now = Date.now();
  const record = attemptStore.get(clientIp);
  if (!record || record.expiresAt <= now) {
    attemptStore.set(clientIp, { count: 1, expiresAt: now + AUTH_WINDOW_MS });
    return true;
  }
  record.count += 1;
  return record.count <= AUTH_ATTEMPT_LIMIT;
};

export const GET = async () => {
  const configuredKey = process.env.ADMIN_PASSKEY;
  if (!configuredKey) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(COOKIE_NAME)?.value;

  if (!sessionCookie || !(await verifySessionToken(sessionCookie, configuredKey))) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({ authenticated: true }, { status: 200 });
};

export const POST = async (request: Request) => {
  try {
    const clientIp =
      request.headers.get('cf-connecting-ip') ??
      request.headers.get('x-forwarded-for') ??
      '127.0.0.1';

    if (!checkAuthRateLimit(clientIp)) {
      return NextResponse.json(
        { authenticated: false, error: 'RATE_LIMIT_EXCEEDED' },
        { status: 429 },
      );
    }

    const configuredKey = process.env.ADMIN_PASSKEY;
    if (!configuredKey) {
      return NextResponse.json(
        { authenticated: false, error: 'SERVER_MISCONFIGURED' },
        { status: 500 },
      );
    }

    const { passkey } = (await request.json()) as { passkey?: string };
    const trimmed = passkey?.trim() ?? '';

    const encoder = new TextEncoder();
    const a = encoder.encode(trimmed);
    const b = encoder.encode(configuredKey);

    let match = a.length === b.length;
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if ((a[i] ?? 0) !== (b[i] ?? 0)) {
        match = false;
      }
    }

    if (!match) {
      return NextResponse.json(
        { authenticated: false, error: 'INVALID_CLEARANCE_KEY' },
        { status: 401 },
      );
    }

    attemptStore.delete(clientIp);
    const sessionToken = await signSessionToken(configuredKey);
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, sessionToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24,
    });

    return NextResponse.json({ authenticated: true }, { status: 200 });
  } catch {
    return NextResponse.json({ authenticated: false, error: 'BAD_REQUEST' }, { status: 400 });
  }
};

export const DELETE = async () => {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  return NextResponse.json({ authenticated: false }, { status: 200 });
};
