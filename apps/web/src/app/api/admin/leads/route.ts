import { contactSubmissions, createDbClient } from '@acme/db';
import { logger } from '@acme/utils';
import { desc } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export const GET = async () => {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    logger.error('DATABASE_URL is not configured in environment variables');
    return NextResponse.json({ error: 'DATABASE_URL not configured' }, { status: 500 });
  }

  try {
    const db = createDbClient(databaseUrl);
    const leads = await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.createdAt))
      .limit(50);

    return NextResponse.json({ leads }, { status: 200 });
  } catch (err) {
    logger.error({ err }, '[LEADS API ERROR]');
    return NextResponse.json({ error: 'Failed to query database' }, { status: 500 });
  }
};
