import {afterEach, describe, expect, it} from 'vitest';
import express from 'express';
import type {Server} from 'node:http';
import type {AddressInfo} from 'node:net';
import {
  resendCodeEmailLimiter,
  resendCodeIpLimiter,
  signInEmailLimiter,
  signInIpLimiter,
  signUpEmailLimiter,
  signUpIpLimiter,
} from '../../limiter/rateLimiters.js';

let server: Server | undefined;

async function start(middlewares: express.RequestHandler[], status = 200) {
  const app = express();
  app.use(express.json());
  app.post('/', ...middlewares, (_req, res) => {
    res.status(status).json({ok: true});
  });
  await new Promise<void>((resolve) => {
    server = app.listen(0, resolve);
  });
  const port = (server!.address() as AddressInfo).port;
  return (body: unknown) =>
    fetch(`http://127.0.0.1:${port}/`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
}

afterEach(async () => {
  await new Promise<void>((resolve) => (server ? server.close(() => resolve()) : resolve()));
  server = undefined;
});

describe('resendCodeEmailLimiter', () => {
  it('allows one request per e-mail and blocks the second with 429', async () => {
    const post = await start([resendCodeEmailLimiter]);
    expect((await post({email: 'resend-a@x.com'})).status).toBe(200);
    expect((await post({email: 'resend-a@x.com'})).status).toBe(429);
  });
  it('counts other e-mails separately', async () => {
    const post = await start([resendCodeEmailLimiter]);
    expect((await post({email: 'resend-b@x.com'})).status).toBe(200);
    expect((await post({email: 'resend-c@x.com'})).status).toBe(200);
  });
  it('treats e-mails case-insensitively and ignores surrounding spaces', async () => {
    const post = await start([resendCodeEmailLimiter]);
    expect((await post({email: 'resend-d@x.com'})).status).toBe(200);
    expect((await post({email: '  RESEND-D@X.COM '})).status).toBe(429);
  });
  it('returns the generic message when blocked', async () => {
    const post = await start([resendCodeEmailLimiter]);
    await post({email: 'resend-e@x.com'});
    const blocked = await post({email: 'resend-e@x.com'});
    expect(await blocked.json()).toEqual({success: false, message: 'Try again later'});
  });
});

describe('resendCodeIpLimiter', () => {
  it('allows 10 requests then blocks the 11th', async () => {
    const post = await start([resendCodeIpLimiter]);
    for (let i = 0; i < 10; i++) {
      expect((await post({email: `ip-${i}@x.com`})).status).toBe(200);
    }
    expect((await post({email: 'ip-11@x.com'})).status).toBe(429);
  });
});

describe('signInEmailLimiter', () => {
  it('blocks the 6th failed attempt for one e-mail', async () => {
    const post = await start([signInEmailLimiter], 400);
    for (let i = 0; i < 5; i++) {
      expect((await post({email: 'signin-a@x.com'})).status).toBe(400);
    }
    expect((await post({email: 'signin-a@x.com'})).status).toBe(429);
  });
  it('does not count successful logins', async () => {
    const post = await start([signInEmailLimiter], 200);
    for (let i = 0; i < 8; i++) {
      expect((await post({email: 'signin-b@x.com'})).status).toBe(200);
    }
  });
  it('does not block other e-mails', async () => {
    const post = await start([signInEmailLimiter], 400);
    for (let i = 0; i < 6; i++) await post({email: 'signin-c@x.com'});
    expect((await post({email: 'signin-d@x.com'})).status).toBe(400);
  });
});

describe('signInIpLimiter', () => {
  it('allows 20 requests then blocks the 21st', async () => {
    const post = await start([signInIpLimiter]);
    for (let i = 0; i < 20; i++) {
      expect((await post({email: `signin-ip-${i}@x.com`})).status).toBe(200);
    }
    expect((await post({email: 'signin-ip-21@x.com'})).status).toBe(429);
  });
});

describe('signUpEmailLimiter', () => {
  it('uses account.email as the key and allows 3 requests per hour', async () => {
    const post = await start([signUpEmailLimiter]);
    for (let i = 0; i < 3; i++) {
      expect((await post({account: {email: 'signup-a@x.com'}})).status).toBe(200);
    }
    expect((await post({account: {email: 'SIGNUP-A@x.com'}})).status).toBe(429);
  });
  it('does not mix up different e-mails', async () => {
    const post = await start([signUpEmailLimiter]);
    for (let i = 0; i < 3; i++) await post({account: {email: 'signup-b@x.com'}});
    expect((await post({account: {email: 'signup-c@x.com'}})).status).toBe(200);
  });
});

describe('signUpIpLimiter', () => {
  it('allows 10 requests then blocks the 11th', async () => {
    const post = await start([signUpIpLimiter]);
    for (let i = 0; i < 10; i++) {
      expect((await post({account: {email: `signup-ip-${i}@x.com`}})).status).toBe(200);
    }
    expect((await post({account: {email: 'signup-ip-11@x.com'}})).status).toBe(429);
  });
});
