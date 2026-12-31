import {describe, expect, it, vi} from 'vitest';
import bcrypt from 'bcryptjs';
import {AccountService} from '../../../dependencies/Account/accountService.js';

const makeRepo = () => ({
  findWithCredentials: vi.fn(),
  findById: vi.fn(),
  isExist: vi.fn(),
  isVerified: vi.fn(),
  insert: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
});

describe('AccountService.insertUser', () => {
  it('returns null and does not insert when the e-mail is taken', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(true);
    const service = new AccountService(repo as any);
    await expect(service.insertUser({email: 'a@b.com', password: 'secret123', status: 'unverified'}, {} as any)).resolves.toBeNull();
    expect(repo.insert).not.toHaveBeenCalled();
  });
  it('hashes the password before inserting and returns the id', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(false);
    repo.insert.mockResolvedValue(10);
    const executor = {} as any;
    const service = new AccountService(repo as any);
    await expect(service.insertUser({email: 'a@b.com', password: 'secret123', status: 'unverified'}, executor)).resolves.toBe(10);
    const [payload, usedExecutor] = repo.insert.mock.calls[0];
    expect(payload.password).not.toBe('secret123');
    await expect(bcrypt.compare('secret123', payload.password)).resolves.toBe(true);
    expect(usedExecutor).toBe(executor);
  });
});

describe('AccountService.updateUser', () => {
  it('throws when the user does not exist', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(false);
    await expect(new AccountService(repo as any).updateUser({email: 'a@b.com', status: 'verified'}, {} as any)).rejects.toThrow('User not exist');
    expect(repo.update).not.toHaveBeenCalled();
  });
  it('hashes a new password', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(true);
    repo.update.mockResolvedValue(true);
    await new AccountService(repo as any).updateUser({email: 'a@b.com', password: 'newpass123'}, {} as any);
    const [payload] = repo.update.mock.calls[0];
    await expect(bcrypt.compare('newpass123', payload.password)).resolves.toBe(true);
  });
  it('does not touch the password when it is not provided', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(true);
    repo.update.mockResolvedValue(true);
    await new AccountService(repo as any).updateUser({email: 'a@b.com', status: 'verified'}, {} as any);
    expect(repo.update.mock.calls[0][0]).toEqual({email: 'a@b.com', status: 'verified'});
  });
});

describe('AccountService finders', () => {
  it('delegates findUserWithCredentials', async () => {
    const repo = makeRepo();
    repo.findWithCredentials.mockResolvedValue({id: 1});
    await expect(new AccountService(repo as any).findUserWithCredentials('a@b.com')).resolves.toEqual({id: 1});
  });
  it('delegates findUserById', async () => {
    const repo = makeRepo();
    repo.findById.mockResolvedValue(null);
    await expect(new AccountService(repo as any).findUserById(3)).resolves.toBeNull();
    expect(repo.findById).toHaveBeenCalledWith(3);
  });
  it('delegates isUserExist', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(true);
    await expect(new AccountService(repo as any).isUserExist('a@b.com')).resolves.toBe(true);
  });
});

describe('AccountService.isVerified', () => {
  it('returns true when the repository says verified', async () => {
    const repo = makeRepo();
    repo.isVerified.mockResolvedValue(true);
    await expect(new AccountService(repo as any).isVerified('a@b.com')).resolves.toBe(true);
    expect(repo.isVerified).toHaveBeenCalledWith('a@b.com');
  });
  it('returns false when the repository says not verified', async () => {
    const repo = makeRepo();
    repo.isVerified.mockResolvedValue(false);
    await expect(new AccountService(repo as any).isVerified('a@b.com')).resolves.toBe(false);
  });
});

describe('AccountService.deleteUser', () => {
  it('returns false without deleting when the user does not exist', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(false);
    await expect(new AccountService(repo as any).deleteUser('a@b.com', {} as any)).resolves.toBe(false);
    expect(repo.delete).not.toHaveBeenCalled();
  });
  it('deletes an existing user', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(true);
    repo.delete.mockResolvedValue(true);
    await expect(new AccountService(repo as any).deleteUser('a@b.com', {} as any)).resolves.toBe(true);
  });
});

describe('AccountService.markWelcomeSeen', () => {
  it('returns false when the user does not exist', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(false);
    await expect(new AccountService(repo as any).markWelcomeSeen('a@b.com', true, {} as any)).resolves.toBe(false);
  });
  it('updates welcome_seen for an existing user', async () => {
    const repo = makeRepo();
    repo.isExist.mockResolvedValue(true);
    repo.update.mockResolvedValue(true);
    await expect(new AccountService(repo as any).markWelcomeSeen('a@b.com', true, {} as any)).resolves.toBe(true);
    expect(repo.update.mock.calls[0][0]).toEqual({email: 'a@b.com', welcome_seen: true});
  });
});
