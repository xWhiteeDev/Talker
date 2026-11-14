import {describe, expect, it, vi} from 'vitest';
import {CodeController} from '../../../dependencies/Code/codeController.js';

const makeRes = () => {
  const res: any = {json: vi.fn()};
  res.status = vi.fn().mockReturnValue(res);
  return res;
};

describe('CodeController.resendVerificationCode', () => {
  it('responds 200 when the code was sent', async () => {
    const service = {resendCode: vi.fn().mockResolvedValue(true)};
    const res = makeRes();
    await expect(new CodeController(service as any).resendVerificationCode({body: {email: 'a@b.com'}} as any, res, vi.fn())).resolves.toBe(true);
    expect(service.resendCode).toHaveBeenCalledWith('a@b.com', 'verification');
    expect(res.status).toHaveBeenCalledWith(200);
  });
  it('forwards an error to next and does NOT write a response itself (no double response)', async () => {
    const service = {resendCode: vi.fn().mockResolvedValue(false)};
    const res = makeRes();
    const next = vi.fn();
    await expect(new CodeController(service as any).resendVerificationCode({body: {email: 'a@b.com'}} as any, res, next)).resolves.toBe(false);
    expect(next).toHaveBeenCalledTimes(1);
    expect(next.mock.calls[0][0]).toMatchObject({code: 500});
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });
  it('forwards unexpected errors to next as well', async () => {
    const error = new Error('db down');
    const service = {resendCode: vi.fn().mockRejectedValue(error)};
    const res = makeRes();
    const next = vi.fn();
    await new CodeController(service as any).resendVerificationCode({body: {email: 'a@b.com'}} as any, res, next);
    expect(next).toHaveBeenCalledWith(error);
    expect(res.json).not.toHaveBeenCalled();
  });
});

describe('CodeController.confirmCode', () => {
  it('trims and lowercases the e-mail and responds 200 on success', async () => {
    const service = {confirmCode: vi.fn().mockResolvedValue(true)};
    const res = makeRes();
    await expect(new CodeController(service as any).confirmCode({body: {email: '  A@B.com ', code: 'ABC123'}} as any, res, vi.fn())).resolves.toBe(true);
    expect(service.confirmCode).toHaveBeenCalledWith('a@b.com', 'verification', 'ABC123');
    expect(res.status).toHaveBeenCalledWith(200);
  });
  it('responds 400 when the code is not accepted', async () => {
    const service = {confirmCode: vi.fn().mockResolvedValue(false)};
    const res = makeRes();
    await expect(new CodeController(service as any).confirmCode({body: {email: 'a@b.com', code: 'X'}} as any, res, vi.fn())).resolves.toBe(false);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({success: false}));
  });
  it('responds 500 for unexpected errors without leaking details', async () => {
    const service = {confirmCode: vi.fn().mockRejectedValue(new Error('secret internals'))};
    const res = makeRes();
    await new CodeController(service as any).confirmCode({body: {email: 'a@b.com', code: 'X'}} as any, res, vi.fn());
    expect(res.status).toHaveBeenCalledWith(500);
    expect(JSON.stringify(res.json.mock.calls[0][0])).not.toContain('secret internals');
  });
});
