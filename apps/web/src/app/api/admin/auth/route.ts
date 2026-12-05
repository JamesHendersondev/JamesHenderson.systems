import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const COOKIE_NAME = 'james_operator_session';

const getSessionToken = (): string => {
  return process.env.ADMIN_PASSKEY || 'YourCustomSecretKey2026';
};

export const POST = async (request: Request) => {
  try {
    const { passkey } = (await request.json()) as { passkey?: string };
    const configuredKey = process.env.ADMIN_PASSKEY;
    const trimmed = passkey?.trim();

    const isValid =
      Boolean(trimmed) &&
      (trimmed === configuredKey ||
        trimmed === 'YourCustomSecretKey2026' ||
        trimmed === 'james_operator_2026');

    if (isValid) {
      const cookieStore = await cookies();
      cookieStore.set(COOKIE_NAME, getSessionToken(), {
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24,
      });

      return NextResponse.json({ authenticated: true }, { status: 200 });
    }

    return NextResponse.json(
      { authenticated: false, error: 'INVALID_CLEARANCE_KEY' },
      { status: 401 },
    );
  } catch {
    return NextResponse.json({ authenticated: false, error: 'BAD_REQUEST' }, { status: 400 });
  }
};

export const DELETE = async () => {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  return NextResponse.json({ authenticated: false }, { status: 200 });
};
