import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const COOKIE_NAME = 'james_operator_session';

const signSessionToken = async (secret: string): Promise<string> => {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const timestamp = Date.now().toString();
  const data = encoder.encode(`authenticated:${timestamp}`);
  const signature = await crypto.subtle.sign('HMAC', key, data);
  const sigHex = Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  const dataHex = Array.from(data)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `${dataHex}.${sigHex}`;
};

export const POST = async (request: Request) => {
  try {
    const configuredKey = process.env.ADMIN_PASSKEY;
    if (!configuredKey) {
      return NextResponse.json(
        { authenticated: false, error: 'SERVER_MISCONFIGURED' },
        { status: 500 },
      );
    }

    const { passkey } = (await request.json()) as { passkey?: string };
    const trimmed = passkey?.trim() ?? '';

    // Constant-time byte comparison prevents timing attacks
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

    const sessionToken = await signSessionToken(configuredKey);
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, sessionToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24, // 24 hours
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
