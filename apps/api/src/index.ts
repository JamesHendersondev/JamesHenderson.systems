import { CreateContactRequestSchema } from '@acme/contracts';
import { parseOrProblem, toProblemDetails } from '@acme/utils';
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
    const result = parseOrProblem(CreateContactRequestSchema, rawBody, '/v1/contact');

    if (!result.success) {
      return c.json(result.problem, 422);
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
