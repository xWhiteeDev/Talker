import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import jwt from 'jsonwebtoken';
import {isAccessTokenActive, isDataValid, isRefreshTokenValid, verifyConfirmationRequest} from '../../middleware/middleware.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';

const ACCESS_SECRET = 'access-test-secret';
const REFRESH_SECRET = 'refresh-test-secret';

beforeEach(() => {
  vi.stubEnv('TALKER_SERVER_JWT_ACCESS_SECRET', ACCESS_SECRET);
  vi.stubEnv('TALKER_SERVER_JWT_REFRESH_SECRET', REFRESH_SECRET);
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

const requirements = {
  email: {type: 'string', requirements: {minLength: 3, maxLength: 50}},
  password: {type: 'string', requirements: {minLength: 6, maxLength: 50}},
} as any;

describe('isDataValid', () => {
  it('calls next() without an error for valid data', () => {
    const next = vi.fn();
    isDataValid(requirements)({body: {email: 'a@b.com', password: 'secret123'}} as any, {} as any, next);
    expect(next).toHaveBeenCalledWith();
  });
  it('calls next with a 400 ErrorHandler for invalid data', () => {
    const next = vi.fn();
    isDataValid(requirements)({body: {email: 'a@b.com', password: 'x'}} as any, {} as any, next);
    const error = next.mock.calls[0][0];
    expect(error).toBeInstanceOf(ErrorHandler);
    expect(error.code).toBe(400);
  });
  it('rejects a missing body', () => {
    const next = vi.fn();
    isDataValid(requirements)({} as any, {} as any, next);
    expect(next.mock.calls[0][0]).toBeInstanceOf(Error);
  });
  it('never logs the request body (it may contain passwords)', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    isDataValid(requirements)({body: {email: 'a@b.com', password: 'super-secret-password'}} as any, {} as any, vi.fn());
    expect(JSON.stringify(log.mock.calls)).not.toContain('super-secret-password');
  });
});

describe('isAccessTokenActive', () => {
  const run = async (cookies: Record<string, string>) => {
    const req: any = {cookies};
    const next = vi.fn();
    await isAccessTokenActive()(req, {} as any, next);
    return {req, next};
  };
  it('rejects a request without the cookie with 401', async () => {
    const {next} = await run({});
    expect(next.mock.calls[0][0]).toMatchObject({code: 401});
  });
  it('accepts a valid access token and sets currentUser', async () => {
    const token = jwt.sign({id: 5, tokenType: 'access'}, ACCESS_SECRET);
    const {req, next} = await run({accessToken: token});
    expect(req.currentUser).toEqual({id: 5});
    expect(next).toHaveBeenCalledWith();
  });
  it('rejects a refresh token used as an access token', async () => {
    const token = jwt.sign({id: 5, tokenType: 'refresh'}, ACCESS_SECRET);
    const {req, next} = await run({accessToken: token});
    expect(next.mock.calls[0][0]).toMatchObject({code: 400});
    expect(req.currentUser).toBeUndefined();
  });
  it('rejects a token signed with another secret', async () => {
    const token = jwt.sign({id: 5, tokenType: 'access'}, 'other-secret');
    const {req, next} = await run({accessToken: token});
    expect(next.mock.calls[0][0]).toBeInstanceOf(Error);
    expect(req.currentUser).toBeUndefined();
  });
  it('rejects an expired token', async () => {
    const token = jwt.sign({id: 5, tokenType: 'access'}, ACCESS_SECRET, {expiresIn: -10});
    const {next} = await run({accessToken: token});
    expect(next.mock.calls[0][0]).toMatchObject({name: 'TokenExpiredError'});
  });
  it('rejects garbage', async () => {
    const {next} = await run({accessToken: 'not-a-jwt'});
    expect(next.mock.calls[0][0]).toBeInstanceOf(Error);
  });
});

describe('isRefreshTokenValid', () => {
  const run = async (cookies: Record<string, string>) => {
    const req: any = {cookies};
    const next = vi.fn();
    await isRefreshTokenValid()(req, {} as any, next);
    return {req, next};
  };
  it('rejects a request without the cookie with 401', async () => {
    const {next} = await run({});
    expect(next.mock.calls[0][0]).toMatchObject({code: 401});
  });
  it('accepts a valid refresh token', async () => {
    const token = jwt.sign({id: 8, tokenType: 'refresh'}, REFRESH_SECRET);
    const {req, next} = await run({refreshToken: token});
    expect(req.currentUser).toEqual({id: 8});
    expect(next).toHaveBeenCalledWith();
  });
  it('rejects an access token used as a refresh token', async () => {
    const token = jwt.sign({id: 8, tokenType: 'access'}, REFRESH_SECRET);
    const {next} = await run({refreshToken: token});
    expect(next.mock.calls[0][0]).toMatchObject({code: 401});
  });
  it('rejects a token signed with the access secret', async () => {
    const token = jwt.sign({id: 8, tokenType: 'refresh'}, ACCESS_SECRET);
    const {next} = await run({refreshToken: token});
    expect(next.mock.calls[0][0]).toBeInstanceOf(Error);
  });
});

describe('verifyConfirmationRequest', () => {
  const reqs = {email: {type: 'string', requirements: {minLength: 3, maxLength: 50}}} as any;
  it('forbids logged-in users with 403', async () => {
    const next = vi.fn();
    await verifyConfirmationRequest(reqs)({cookies: {accessToken: 'x'}, body: {email: 'a@b.com'}} as any, {} as any, next);
    expect(next.mock.calls[0][0]).toMatchObject({code: 403});
  });
  it('passes valid data from an anonymous user', async () => {
    const next = vi.fn();
    await verifyConfirmationRequest(reqs)({cookies: {}, body: {email: 'a@b.com'}} as any, {} as any, next);
    expect(next).toHaveBeenCalledWith();
  });
  it('rejects invalid data with 400', async () => {
    const next = vi.fn();
    await verifyConfirmationRequest(reqs)({cookies: {}, body: {email: 'a'}} as any, {} as any, next);
    expect(next.mock.calls[0][0]).toMatchObject({code: 400});
  });
});
