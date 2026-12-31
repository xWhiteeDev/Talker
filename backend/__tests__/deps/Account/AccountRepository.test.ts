import {describe, expect, it, vi} from 'vitest';
import {AccountRepository} from '../../../dependencies/Account/accountRepository.js';

const makePool = () => ({query: vi.fn(), execute: vi.fn()});

describe('AccountRepository.findWithCredentials', () => {
  it('returns null when no row matches', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[]]);
    const repo = new AccountRepository(pool as any);
    await expect(repo.findWithCredentials('a@b.com')).resolves.toBeNull();
  });
  it('returns the first row and queries by email', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[{id: 1, email: 'a@b.com'}]]);
    const repo = new AccountRepository(pool as any);
    await expect(repo.findWithCredentials('a@b.com')).resolves.toEqual({id: 1, email: 'a@b.com'});
    expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('WHERE email=:email'), {email: 'a@b.com'});
  });
});

describe('AccountRepository.findById', () => {
  it('returns null when no row matches', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[]]);
    await expect(new AccountRepository(pool as any).findById(5)).resolves.toBeNull();
  });
  it('returns the row', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[{id: 5}]]);
    await expect(new AccountRepository(pool as any).findById(5)).resolves.toEqual({id: 5});
    expect(pool.query).toHaveBeenCalledWith(expect.any(String), {id: 5});
  });
});

describe('AccountRepository.isExist', () => {
  it('returns true when a row exists', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[{1: 1}]]);
    await expect(new AccountRepository(pool as any).isExist('a@b.com')).resolves.toBe(true);
  });
  it('returns false when no row exists', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[]]);
    await expect(new AccountRepository(pool as any).isExist('a@b.com')).resolves.toBe(false);
  });
  it('uses LIMIT 1', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[]]);
    await new AccountRepository(pool as any).isExist('a@b.com');
    expect(pool.query.mock.calls[0][0]).toMatch(/LIMIT 1$/);
  });
});

describe('AccountRepository.isVerified', () => {
  it('returns true when a verified account exists', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[{1: 1}]]);
    await expect(new AccountRepository(pool as any).isVerified('a@b.com')).resolves.toBe(true);
  });
  it('returns false when the account is not verified or missing', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[]]);
    await expect(new AccountRepository(pool as any).isVerified('a@b.com')).resolves.toBe(false);
  });
  it('filters by status verified and uses LIMIT 1', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[]]);
    await new AccountRepository(pool as any).isVerified('a@b.com');
    const [sql, params] = pool.query.mock.calls[0];
    expect(sql).toContain("status='verified'");
    expect(sql).toContain('FROM accounts');
    expect(sql).toMatch(/LIMIT 1$/);
    expect(params).toEqual({email: 'a@b.com'});
  });
});

describe('AccountRepository.insert', () => {
  it('returns the inserted id', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{insertId: 42}]);
    const dto = {email: 'a@b.com', password: 'hash', status: 'unverified' as const};
    await expect(new AccountRepository(pool as any).insert(dto)).resolves.toBe(42);
    expect(pool.execute).toHaveBeenCalledWith(expect.stringContaining('INSERT INTO accounts'), dto);
  });
  it('uses the provided executor instead of the pool', async () => {
    const pool = makePool();
    const executor = {execute: vi.fn().mockResolvedValue([{insertId: 7}])};
    await expect(new AccountRepository(pool as any).insert({email: 'a@b.com', password: 'h', status: 'unverified'}, executor as any)).resolves.toBe(7);
    expect(pool.execute).not.toHaveBeenCalled();
  });
});

describe('AccountRepository.update', () => {
  it('updates only allowed keys and filters by email', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 1}]);
    const result = await new AccountRepository(pool as any).update({email: 'a@b.com', status: 'verified', welcome_seen: true});
    expect(result).toBe(true);
    const [sql, params] = pool.execute.mock.calls[0];
    expect(sql).toBe('UPDATE accounts SET status=:status,welcome_seen=:welcome_seen WHERE email=:email');
    expect(params).toEqual({status: 'verified', welcome_seen: true, email: 'a@b.com'});
  });
  it('ignores keys that are not whitelisted', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 1}]);
    await new AccountRepository(pool as any).update({email: 'a@b.com', status: 'verified', id: 99, role: 'admin'} as any);
    const [sql] = pool.execute.mock.calls[0];
    expect(sql).not.toContain('role');
    expect(sql).not.toContain('id=');
  });
  it('returns false without querying when there is nothing to update', async () => {
    const pool = makePool();
    await expect(new AccountRepository(pool as any).update({email: 'a@b.com'})).resolves.toBe(false);
    expect(pool.execute).not.toHaveBeenCalled();
  });
  it('returns false when no row was affected', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 0}]);
    await expect(new AccountRepository(pool as any).update({email: 'a@b.com', status: 'verified'})).resolves.toBe(false);
  });
});

describe('AccountRepository.delete', () => {
  it('returns true when a row was deleted', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 1}]);
    await expect(new AccountRepository(pool as any).delete('a@b.com')).resolves.toBe(true);
    expect(pool.execute).toHaveBeenCalledWith(expect.stringContaining('DELETE FROM accounts'), {email: 'a@b.com'});
  });
  it('returns false when nothing was deleted', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 0}]);
    await expect(new AccountRepository(pool as any).delete('a@b.com')).resolves.toBe(false);
  });
});
