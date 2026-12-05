import { contactSubmissions, createDbClient } from '@acme/db';
import { desc } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export const GET = async () => {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('james_operator_session')?.value;
    const expectedToken = process.env.ADMIN_PASSKEY || 'YourCustomSecretKey2026';

    if (!sessionCookie || sessionCookie !== expectedToken) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      return NextResponse.json(
        { error: 'DATABASE_URL not configured in web env' },
        { status: 500 },
      );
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
    console.error('[LEADS API ERROR]:', err);
    const message = err instanceof Error ? err.message : 'Failed to query Neon database';
    return NextResponse.json({ error: message }, { status: 500 });
  }
};
