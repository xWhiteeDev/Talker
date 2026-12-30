import {describe, expect, it, vi} from 'vitest';
import {AuthController} from '../../../dependencies/Auth/authController.js';
import {ACCESS_TOKEN, REFRESH_TOKEN} from '../../../dependencies/Auth/cfg/cookie.js';
import {ErrorHandler} from '../../../handlers/errorHandler.js';

const makeRes = () => {
  const res: any = {cookie: vi.fn(), json: vi.fn()};
  res.status = vi.fn().mockReturnValue(res);
  return res;
};

describe('AuthController.signIn', () => {
  const signInResult = {
    accessToken: 'access-jwt',
    refreshToken: 'refresh-jwt',
    account: {status:"verified",welcome_seen: true, first_name: 'Jan', last_name: 'Kowalski',username:'Cieplykolo123'},
    personal: {id:1,user_id:2,first_name:'Jan',last_name:'Kowalski', birth_date:'2000-01-01', gender:'Male', avatar:null}
  };

  it('sets both cookies with the shared options and returns only public data', async () => {
    const service = {signIn: vi.fn().mockResolvedValue(signInResult)};
    const res = makeRes();
    const next = vi.fn();
    await expect(new AuthController(service as any).signIn({body: {email: 'a@b.com', password: 'secret123'}} as any, res, next)).resolves.toBe(true);
    expect(service.signIn).toHaveBeenCalledWith({email: 'a@b.com', password: 'secret123'});
    expect(res.cookie).toHaveBeenCalledWith('accessToken', 'access-jwt', ACCESS_TOKEN);
    expect(res.cookie).toHaveBeenCalledWith('refreshToken', 'refresh-jwt', REFRESH_TOKEN);
    expect(res.status).toHaveBeenCalledWith(200);
    const body = res.json.mock.calls[0][0];
    expect(body.success).toBe(true);
    expect(body.data).toEqual({id:2,username:'Cieplykolo123',verified: 'verified', welcome_seen: true, first_name: 'Jan', last_name: 'Kowalski',avatar:null});
    expect(JSON.stringify(body)).not.toContain('access-jwt');
    expect(JSON.stringify(body)).not.toContain('refresh-jwt');
    expect(next).not.toHaveBeenCalled();
  });
  it('forwards service errors to next and sets no cookies', async () => {
    const error = new ErrorHandler('Failed to sign in', 400);
    const service = {signIn: vi.fn().mockRejectedValue(error)};
    const res = makeRes();
    const next = vi.fn();
    await expect(new AuthController(service as any).signIn({
      body: {
        email: 'a@b.com',
        password: 'x'
      }
    } as any, res, next)).resolves.toBe(false)

    expect(next).toHaveBeenCalledWith(error);
    expect(res.cookie).not.toHaveBeenCalled();
  });
  it('passes a 400 to next when the service returns null', async () => {
    const service = {signIn: vi.fn().mockResolvedValue(null)};
    const next = vi.fn();
    const res = makeRes()
    await new AuthController(service as any).signIn({body: {email: 'a@b.com', password: 'x'}} as any,res, next);
    expect(next.mock.calls[0][0]).toMatchObject({message: 'Failed to sign in', code: 400});
    expect(res.cookie).not.toHaveBeenCalled()
  });
});

describe('AuthController.createUser', () => {
  it('responds 200 on success', async () => {
    const service = {signUp: vi.fn().mockResolvedValue(true)};
    const res = makeRes();
    await expect(new AuthController(service as any).createUser({body: {a: 1}} as any, res, vi.fn())).resolves.toBe(true);
    expect(service.signUp).toHaveBeenCalledWith({a: 1});
    expect(res.status).toHaveBeenCalledWith(200);
  });
  it('forwards errors to next', async () => {
    const error = new Error('boom');
    const service = {signUp: vi.fn().mockRejectedValue(error)};
    const next = vi.fn();
    await expect(new AuthController(service as any).createUser({body: {}} as any, makeRes(), next)).resolves.toBe(false);
    expect(next).toHaveBeenCalledWith(error);
  });
});

describe('AuthController.createNewToken', () => {
  it('throws 401 when there is no current user', () => {
    const controller = new AuthController({} as any);
    expect(() => controller.createNewToken({} as any, makeRes(), vi.fn())).toThrowError(expect.objectContaining({message: 'Unauthorized', code: 401}));
  });
  it('sets a new access cookie with the shared options', () => {
    const service = {signNewToken: vi.fn().mockReturnValue('new-access')};
    const res = makeRes();
    const result = new AuthController(service as any).createNewToken({currentUser: {id: 9}} as any, res, vi.fn());
    expect(result).toBe(true);
    expect(service.signNewToken).toHaveBeenCalledWith(9, 'access');
    expect(res.cookie).toHaveBeenCalledWith('accessToken', 'new-access', ACCESS_TOKEN);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});

describe('AuthController.isAuthorized', () => {
  it('forwards a 401 to next when there is no current user', async () => {
    const next = vi.fn();
    await expect(new AuthController({} as any).isAuthorized({} as any, makeRes(), next)).resolves.toBe(false);
    expect(next.mock.calls[0][0]).toMatchObject({code: 401});
  });
  it('forwards a 401 when the service returns null', async () => {
    const service = {isAuthorized: vi.fn().mockResolvedValue(null)};
    const next = vi.fn();
    await new AuthController(service as any).isAuthorized({currentUser: {id: 1}} as any, makeRes(), next);
    expect(next.mock.calls[0][0]).toMatchObject({message: 'User is not authorized', code: 401});
  });
  it('returns the session payload', async () => {
    const service = {isAuthorized: vi.fn().mockResolvedValue({id: 1, first_name: 'Jan', last_name: 'Kowalski'})};
    const res = makeRes();
    await new AuthController(service as any).isAuthorized({currentUser: {id: 1}} as any, res, vi.fn());
    expect(res.json).toHaveBeenCalledWith({success: true, data: {id: 1, first_name: 'Jan', last_name: 'Kowalski'}});
  });
});
