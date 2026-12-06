import { contactSubmissions, createDbClient } from '@acme/db';
import { desc } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const verifySessionToken = async (token: string, secret: string): Promise<boolean> => {
  try {
    const [dataHex, sigHex] = token.split('.');
    if (!dataHex || !sigHex) return false;

    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify'],
    );

    const dataBytesMatches = dataHex.match(/.{1,2}/g) ?? [];
    const dataBytes = new Uint8Array(dataBytesMatches.map((byte) => Number.parseInt(byte, 16)));

    const sigBytesMatches = sigHex.match(/.{1,2}/g) ?? [];
    const sigBytes = new Uint8Array(sigBytesMatches.map((byte) => Number.parseInt(byte, 16)));

    return await crypto.subtle.verify('HMAC', key, sigBytes, dataBytes);
  } catch {
    return false;
  }
};

export const GET = async () => {
  try {
    const configuredKey = process.env.ADMIN_PASSKEY;
    if (!configuredKey) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('james_operator_session')?.value;

    if (!sessionCookie || !(await verifySessionToken(sessionCookie, configuredKey))) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      return NextResponse.json({ error: 'DATABASE_UNAVAILABLE' }, { status: 500 });
    }

    const start = Date.now();
    const db = createDbClient(databaseUrl);
    const leads = await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.createdAt))
      .limit(50);

    const queryLatencyMs = Date.now() - start;
    return NextResponse.json({ leads, queryLatencyMs }, { status: 200 });
  } catch (err) {
    // biome-ignore lint/suspicious/noConsole: Secure server error logging
    console.error('[ADMIN LEADS ACCESS ERROR]:', err);
    return NextResponse.json({ error: 'FAILED_QUERY' }, { status: 500 });
  }
};
