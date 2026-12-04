import { WebVitalMetricSchema } from '@acme/contracts';
import { logger } from '@acme/utils';
import { NextResponse } from 'next/server';

export const POST = async (request: Request) => {
  try {
    const rawBody = await request.json();
    const result = WebVitalMetricSchema.safeParse(rawBody);

    if (!result.success) {
      return NextResponse.json(
        {
          error: 'Invalid beacon payload',
          details: result.error.flatten().fieldErrors,
        },
        { status: 422 },
      );
    }

    const metric = result.data;
    logger.info(
      {
        value: metric.value,
        rating: metric.rating,
        page: metric.page,
        id: metric.id,
        delta: metric.delta,
      },
      `[RUM METRIC] [${metric.name}]`,
    );

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
};
