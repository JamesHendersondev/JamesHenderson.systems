import { NextResponse } from 'next/server';

export const POST = async (request: Request) => {
  try {
    const { passkey } = (await request.json()) as { passkey?: string };
    const expectedPasskey = process.env.ADMIN_PASSKEY || 'james_operator_2026';

    if (passkey && passkey.trim() === expectedPasskey.trim()) {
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
