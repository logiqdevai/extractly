import request from 'supertest';
import { type TestApp, createTestApp } from './support/test-app';

process.env.AUTH_RATE_LIMIT_PER_MINUTE = '3';

describe('Rate limits (e2e)', () => {
  let t: TestApp;

  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());

  it('limits repeated sign-in attempts', async () => {
    const attempt = () =>
      request(t.http)
        .post('/auth/email/login')
        .send({ email: 'guess@example.com', password: 'wrong-password' });
    for (let index = 0; index < 3; index += 1) await attempt().expect(401);
    await attempt().expect(429);
  });

  it('does not limit the health check', async () => {
    for (let index = 0; index < 5; index += 1)
      await request(t.http).get('/health').expect(200);
  });
});
