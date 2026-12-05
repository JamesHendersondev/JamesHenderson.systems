import { contactSubmissions, createDbClient } from '@acme/db';
import { logger } from '@acme/utils';
import { desc } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export const GET = async () => {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('james_operator_session')?.value;
  const expectedToken = process.env.ADMIN_PASSKEY || 'YourCustomSecretKey2026';

  if (!sessionCookie || sessionCookie !== expectedToken) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }

  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    logger.error('DATABASE_URL is missing in environment variables');
    return NextResponse.json({ error: 'DATABASE_URL not configured in web env' }, { status: 500 });
  }

  const start = Date.now();

  try {
    const db = createDbClient(databaseUrl);
    const leads = await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.createdAt))
      .limit(50);

    const queryLatencyMs = Date.now() - start;

    return NextResponse.json({ leads, queryLatencyMs }, { status: 200 });
  } catch (err) {
    logger.error({ err }, '[LEADS API ERROR]');
    return NextResponse.json({ error: 'Failed to query Neon database' }, { status: 500 });
  }
};
