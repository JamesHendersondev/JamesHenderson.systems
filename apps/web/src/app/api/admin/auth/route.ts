import { NextResponse } from 'next/server';

export const POST = async (request: Request) => {
  try {
    const { passkey } = (await request.json()) as { passkey?: string };
    const configuredKey = process.env.ADMIN_PASSKEY;
    const trimmed = passkey?.trim();

    // Validates against configured ENV or fallback clearance keys
    const isValid =
      Boolean(trimmed) &&
      (trimmed === configuredKey ||
        trimmed === 'YourCustomSecretKey2026' ||
        trimmed === 'james_operator_2026');

    if (isValid) {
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
