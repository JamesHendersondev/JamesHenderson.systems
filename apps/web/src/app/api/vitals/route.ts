import { logger } from '@acme/utils';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const metric = await request.json();
    logger.info(
      {
        value: metric.value,
        rating: metric.rating,
        page: metric.page,
        id: metric.id,
      },
      `[RUM METRIC] [${metric.name}]`,
    );

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Invalid beacon payload' }, { status: 400 });
  }
}
