import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

vi.mock('bcryptjs', () => ({
  default: {
    hash: vi.fn(async (value: string) => `hashed:${value}`),
    compare: vi.fn(async (value: string, hash: string) => hash === `hashed:${value}`),
  },
}));

import {CodeService} from '../../../dependencies/Code/codeService.js';

function makeDeps() {
  const repo = {
    get: vi.fn(),
    getAllFor: vi.fn(),
    insert: vi.fn().mockResolvedValue(true),
    update: vi.fn().mockResolvedValue(true),
    isAnyExist: vi.fn().mockResolvedValue(false),
    reserveAttempt: vi.fn(),
    deleteWhenExhausted: vi.fn().mockResolvedValue(true),
    delete: vi.fn().mockResolvedValue(true),
  };
  const accountService = {isUserExist: vi.fn(), isVerified: vi.fn(), updateUser: vi.fn().mockResolvedValue(true)};
  const emailer = {send: vi.fn().mockResolvedValue(true)};
  const service = new CodeService(repo as any, accountService as any, emailer as any);
  return {service, repo, accountService, emailer};
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-01-01T12:00:00Z'));
});
afterEach(() => {
  vi.useRealTimers();
});

describe('CodeService.resendCode', () => {
  it('returns false and sends nothing when the account does not exist', async () => {
    const {service, accountService, repo, emailer} = makeDeps();
    accountService.isUserExist.mockResolvedValue(false);
    await expect(service.resendCode('ghost@x.com', 'verification')).resolves.toBe(false);
    expect(emailer.send).not.toHaveBeenCalled();
    expect(repo.insert).not.toHaveBeenCalled();
    expect(accountService.isVerified).not.toHaveBeenCalled();
  });
  it('returns false and sends nothing when the account is already verified', async () => {
    const {service, accountService, repo, emailer} = makeDeps();
    accountService.isUserExist.mockResolvedValue(true);
    accountService.isVerified.mockResolvedValue(true);
    await expect(service.resendCode('a@b.com', 'verification')).resolves.toBe(false);
    expect(emailer.send).not.toHaveBeenCalled();
    expect(repo.insert).not.toHaveBeenCalled();
  });
  it('stores a hashed code and e-mails the plain code for an unverified account', async () => {
    const {service, accountService, repo, emailer} = makeDeps();
    accountService.isUserExist.mockResolvedValue(true);
    accountService.isVerified.mockResolvedValue(false);
    repo.get.mockResolvedValue(undefined);
    await expect(service.resendCode('a@b.com', 'verification')).resolves.toBe(true);
    const stored = repo.insert.mock.calls[0][0];
    expect(stored.code).toMatch(/^hashed:[a-zA-Z0-9]{6}$/);
    expect(stored.expires_at).toBe(Date.now() + 5 * 60_000);
    const plain = stored.code.replace('hashed:', '');
    expect(emailer.send.mock.calls[0][2]).toContain(plain);
    expect(emailer.send.mock.calls[0][3]).toBe('a@b.com');
  });
  it('removes the previous code before creating a new one', async () => {
    const {service, accountService, repo} = makeDeps();
    accountService.isUserExist.mockResolvedValue(true);
    accountService.isVerified.mockResolvedValue(false);
    repo.get.mockResolvedValue({email: 'a@b.com'});
    repo.isAnyExist.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    await service.resendCode('a@b.com', 'verification');
    expect(repo.delete).toHaveBeenCalledWith('a@b.com', 'verification', undefined);
    expect(repo.insert).toHaveBeenCalledTimes(1);
  });
});

describe('CodeService.insertCode', () => {
  const doc = {email: 'a@b.com', type: 'verification' as const, code: 'ABC123', expires_at: 5, attempts: 3};
  it('hashes and inserts a new code', async () => {
    const {service, repo} = makeDeps();
    await expect(service.insertCode(doc)).resolves.toBe(true);
    expect(repo.insert).toHaveBeenCalledWith({...doc, code: 'hashed:ABC123'}, undefined);
  });
  it('updates an existing code and resets attempts instead of inserting', async () => {
    const {service, repo} = makeDeps();
    repo.isAnyExist.mockResolvedValue(true);
    await expect(service.insertCode(doc)).resolves.toBe(true);
    expect(repo.insert).not.toHaveBeenCalled();
    expect(repo.update).toHaveBeenCalledWith('a@b.com', 'verification', {code: 'hashed:ABC123', attempts: 0, expires_at: 5}, undefined);
  });
});

describe('CodeService.isCodeValid', () => {
  const row = (overrides = {}) => ({email: 'a@b.com', type: 'verification', code: 'hashed:ABC123', expires_at: Date.now() + 60_000, attempts: 0, ...overrides});
  it('returns false when there is no code', async () => {
    const {service, repo} = makeDeps();
    repo.get.mockResolvedValue(undefined);
    await expect(service.isCodeValid('a@b.com', 'verification', 'ABC123')).resolves.toBe(false);
    expect(repo.reserveAttempt).not.toHaveBeenCalled();
  });
  it('returns false for an expired code without spending an attempt', async () => {
    const {service, repo} = makeDeps();
    repo.get.mockResolvedValue(row({expires_at: Date.now() - 1}));
    await expect(service.isCodeValid('a@b.com', 'verification', 'ABC123')).resolves.toBe(false);
    expect(repo.reserveAttempt).not.toHaveBeenCalled();
  });
  it('returns false when no attempts are left', async () => {
    const {service, repo} = makeDeps();
    repo.get.mockResolvedValue(row());
    repo.reserveAttempt.mockResolvedValue(false);
    await expect(service.isCodeValid('a@b.com', 'verification', 'ABC123')).resolves.toBe(false);
    expect(repo.deleteWhenExhausted).toHaveBeenCalled();
  });
  it('spends an attempt and returns false for a wrong code', async () => {
    const {service, repo} = makeDeps();
    repo.get.mockResolvedValue(row());
    repo.reserveAttempt.mockResolvedValue(true);
    await expect(service.isCodeValid('a@b.com', 'verification', 'WRONG1')).resolves.toBe(false);
    expect(repo.reserveAttempt).toHaveBeenCalledTimes(1);
    expect(repo.delete).not.toHaveBeenCalled();
  });
  it('returns true and consumes the code when it matches', async () => {
    const {service, repo} = makeDeps();
    repo.get.mockResolvedValue(row());
    repo.reserveAttempt.mockResolvedValue(true);
    await expect(service.isCodeValid('a@b.com', 'verification', 'ABC123')).resolves.toBe(true);
    expect(repo.delete).toHaveBeenCalledWith('a@b.com', 'verification');
  });
});

describe('CodeService.confirmCode', () => {
  it('marks the account verified when the code is valid', async () => {
    const {service, repo, accountService} = makeDeps();
    repo.get.mockResolvedValue({code: 'hashed:ABC123', expires_at: Date.now() + 60_000, attempts: 0});
    repo.reserveAttempt.mockResolvedValue(true);
    await expect(service.confirmCode('a@b.com', 'verification', 'ABC123')).resolves.toBe(true);
    expect(accountService.updateUser).toHaveBeenCalledWith({email: 'a@b.com', status: 'verified'});
  });
  it('does not verify the account when the code is invalid', async () => {
    const {service, repo, accountService} = makeDeps();
    repo.get.mockResolvedValue(undefined);
    await expect(service.confirmCode('a@b.com', 'verification', 'ABC123')).resolves.toBe(false);
    expect(accountService.updateUser).not.toHaveBeenCalled();
  });
});

describe('CodeService.updateCode / deleteCode', () => {
  it('updateCode returns false when there is no code to update', async () => {
    const {service, repo} = makeDeps();
    await expect(service.updateCode('a@b.com', 'verification', {code: 'X'})).resolves.toBe(false);
    expect(repo.update).not.toHaveBeenCalled();
  });
  it('updateCode returns false when no new code is given', async () => {
    const {service, repo} = makeDeps();
    repo.isAnyExist.mockResolvedValue(true);
    await expect(service.updateCode('a@b.com', 'verification', {attempts: 0})).resolves.toBe(false);
  });
  it('deleteCode returns false when there is nothing to delete', async () => {
    const {service, repo} = makeDeps();
    await expect(service.deleteCode('a@b.com', 'verification')).resolves.toBe(false);
    expect(repo.delete).not.toHaveBeenCalled();
  });
  it('deleteCode removes an existing code', async () => {
    const {service, repo} = makeDeps();
    repo.isAnyExist.mockResolvedValue(true);
    await expect(service.deleteCode('a@b.com', 'verification')).resolves.toBe(true);
  });
});
