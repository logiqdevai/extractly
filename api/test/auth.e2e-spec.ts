import request from 'supertest';
import {
  type TestApp,
  createTestApp,
  registerUser,
  resetDatabase,
} from './support/test-app';

describe('Auth (e2e)', () => {
  let t: TestApp;

  beforeAll(async () => {
    t = await createTestApp();
    await resetDatabase(t.prisma);
  });
  afterAll(() => t.close());

  it('registers, signs in and reads the current user', async () => {
    const register = await request(t.http)
      .post('/auth/email/register')
      .send({ email: '  Maria@Example.com ', password: 'correct-horse-9' })
      .expect(201);
    expect(register.body.access_token).toEqual(expect.any(String));
    expect(register.body.user).toMatchObject({ email: 'maria@example.com' });
    expect(register.body.user.password).toBeUndefined();

    const login = await request(t.http)
      .post('/auth/email/login')
      .send({ email: 'maria@example.com', password: 'correct-horse-9' })
      .expect(200);
    await request(t.http)
      .get('/auth/me')
      .set('Authorization', `Bearer ${login.body.access_token}`)
      .expect(200);
  });

  it('rejects a duplicate email, a short password and unknown fields', async () => {
    await request(t.http)
      .post('/auth/email/register')
      .send({ email: 'maria@example.com', password: 'another-pass-1' })
      .expect(409);
    await request(t.http)
      .post('/auth/email/register')
      .send({ email: 'short@example.com', password: 'short' })
      .expect(400);
    await request(t.http)
      .post('/auth/email/register')
      .send({
        email: 'extra@example.com',
        password: 'long-enough-1',
        role: 'ADMIN',
      })
      .expect(400);
  });

  it('gives the same answer for a wrong password and an unknown email', async () => {
    const wrong = await request(t.http)
      .post('/auth/email/login')
      .send({ email: 'maria@example.com', password: 'wrong-password' })
      .expect(401);
    const unknown = await request(t.http)
      .post('/auth/email/login')
      .send({ email: 'nobody@example.com', password: 'wrong-password' })
      .expect(401);
    expect(wrong.body.message).toBe(unknown.body.message);
  });

  it('signs out by ending the session', async () => {
    const { token } = await registerUser(t.http);
    await request(t.http)
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    await request(t.http)
      .post('/auth/logout')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    await request(t.http)
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .expect(401);
  });

  it('does not reveal whether an email exists when asking for a reset', async () => {
    const known = await request(t.http)
      .post('/auth/forgot-password')
      .send({ email: 'maria@example.com' })
      .expect(200);
    const unknown = await request(t.http)
      .post('/auth/forgot-password')
      .send({ email: 'nobody@example.com' })
      .expect(200);
    expect(known.body).toEqual(unknown.body);
  });

  it('rejects an invalid reset token', async () => {
    await request(t.http)
      .post('/auth/reset-password')
      .send({ token: 'not-a-real-token', password: 'new-password-1' })
      .expect(400);
  });

  it.each([
    ['get', '/auth/me'],
    ['get', '/dashboard'],
    ['get', '/templates'],
    ['post', '/templates'],
    ['get', '/batches'],
    ['post', '/batches'],
    ['get', '/exports'],
    ['get', '/documents/upload-limits'],
    ['get', '/documents/00000000-0000-4000-8000-000000000000'],
    ['post', '/batches/00000000-0000-4000-8000-000000000000/documents'],
    ['post', '/batches/00000000-0000-4000-8000-000000000000/events/token'],
  ] as const)('requires sign-in for %s %s', async (method, path) => {
    await request(t.http)[method](path).expect(401);
    await request(t.http)
      [method](path)
      .set('Authorization', 'Bearer not-a-jwt')
      .expect(401);
  });

  it('keeps the health check public', async () => {
    await request(t.http).get('/health').expect(200);
  });
});
