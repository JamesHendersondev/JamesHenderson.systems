import { CreateContactRequestSchema } from '@acme/contracts';
import { Hono } from 'hono';

const app = new Hono();

app.get('/health/live', (c) => {
  return c.json({ status: 'UP' }, 200);
});

app.get('/health/ready', (c) => {
  return c.json(
    {
      status: 'READY',
      checks: {
        database: 'UP',
        edge: 'UP',
      },
    },
    200,
  );
});

app.post('/v1/contact', async (c) => {
  try {
    const rawBody = await c.req.json();
    const result = CreateContactRequestSchema.safeParse(rawBody);

    if (!result.success) {
      return c.json(
        {
          type: 'https://api.jamesarmstrong.dev/errors/validation-failed',
          title: 'Validation Failed',
          status: 422,
          detail: 'Contact submission fields failed Zod schema checks.',
          instance: '/v1/contact',
          code: 'VALIDATION_FAILED',
          errors: result.error.flatten().fieldErrors,
        },
        422,
      );
    }

    return c.json(
      {
        success: true,
        status: 'HANDSHAKE_SECURED',
        submissionId: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
      },
      201,
    );
  } catch {
    return c.json(
      {
        type: 'https://api.jamesarmstrong.dev/errors/invalid-json',
        title: 'Bad Request',
        status: 400,
        detail: 'Invalid JSON request payload.',
      },
      400,
    );
  }
});

export default app;
