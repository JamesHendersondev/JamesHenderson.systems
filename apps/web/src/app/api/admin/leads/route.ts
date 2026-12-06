import { contactSubmissions, createDbClient } from '@acme/db';
import { desc } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { COOKIE_NAME, verifySessionToken } from '@/features/admin/utils/session';

export const dynamic = 'force-dynamic';

export const GET = async () => {
  try {
    const configuredKey = process.env.ADMIN_PASSKEY;
    if (!configuredKey) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(COOKIE_NAME)?.value;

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
    // biome-ignore lint/suspicious/noConsole: Edge route error logging
    console.error('[ADMIN LEADS ACCESS ERROR]:', err);
    return NextResponse.json({ error: 'FAILED_QUERY' }, { status: 500 });
  }
};
