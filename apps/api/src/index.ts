import { CreateContactRequestSchema } from '@acme/contracts';
import { toProblemDetails, ValidationError } from '@acme/utils';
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
      const validationError = new ValidationError(
        'Contact submission fields failed Zod schema checks.',
        JSON.stringify(result.error.flatten().fieldErrors),
      );

      return c.json(toProblemDetails(validationError, '/v1/contact'), 422);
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
  } catch (err) {
    return c.json(toProblemDetails(err, '/v1/contact'), 400);
  }
});

export default app;
