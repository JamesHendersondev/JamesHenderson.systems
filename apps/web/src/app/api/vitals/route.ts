import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const metric = await request.json();

    // biome-ignore lint/suspicious/noConsole: Telemetry beacon logging
    console.log(`[RUM METRIC] [${metric.name}]:`, {
      value: metric.value,
      rating: metric.rating,
      page: metric.page,
      id: metric.id,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Invalid beacon payload' }, { status: 400 });
  }
}
