import {describe, expect, it, vi} from 'vitest';
import {CodeRepository} from '../../../dependencies/Code/codeRepository.js';

const makePool = () => ({query: vi.fn(), execute: vi.fn()});

describe('CodeRepository.get', () => {
  it('returns the first row', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[{email: 'a@b.com', type: 'verification'}]]);
    await expect(new CodeRepository(pool as any).get('a@b.com', 'verification')).resolves.toEqual({email: 'a@b.com', type: 'verification'});
    expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('LIMIT 1'), {email: 'a@b.com', type: 'verification'});
  });
  it('returns undefined when there is no row', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[]]);
    await expect(new CodeRepository(pool as any).get('a@b.com', 'verification')).resolves.toBeUndefined();
  });
});

describe('CodeRepository.getAllFor', () => {
  it('returns undefined for no rows', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[]]);
    await expect(new CodeRepository(pool as any).getAllFor('a@b.com')).resolves.toBeUndefined();
  });
  it('returns all rows', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[{a: 1}, {a: 2}]]);
    await expect(new CodeRepository(pool as any).getAllFor('a@b.com')).resolves.toHaveLength(2);
  });
});

describe('CodeRepository.insert', () => {
  it('returns true when the row was inserted', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 1}]);
    const doc = {email: 'a@b.com', type: 'verification' as const, code: 'h', expires_at: 1, attempts: 0};
    await expect(new CodeRepository(pool as any).insert(doc)).resolves.toBe(true);
  });
});

describe('CodeRepository.update', () => {
  it('updates only whitelisted columns', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 1}]);
    await new CodeRepository(pool as any).update('a@b.com', 'verification', {code: 'h', attempts: 0, email: 'evil@x.com'} as any);
    const [sql, params] = pool.execute.mock.calls[0];
    expect(sql).toBe('UPDATE code SET code=:code,attempts=:attempts WHERE email=:email AND type=:type');
    expect(params.email).toBe('a@b.com');
  });
  it('returns false without querying when no whitelisted column is given', async () => {
    const pool = makePool();
    await expect(new CodeRepository(pool as any).update('a@b.com', 'verification', {foo: 1} as any)).resolves.toBe(false);
    expect(pool.execute).not.toHaveBeenCalled();
  });
});

describe('CodeRepository.isAnyExist', () => {
  it('is true when a row exists', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[{1: 1}]]);
    await expect(new CodeRepository(pool as any).isAnyExist('a@b.com', 'verification')).resolves.toBe(true);
  });
  it('is false when no row exists', async () => {
    const pool = makePool();
    pool.query.mockResolvedValue([[]]);
    await expect(new CodeRepository(pool as any).isAnyExist('a@b.com', 'verification')).resolves.toBe(false);
  });
});

describe('CodeRepository.reserveAttempt', () => {
  it('increments atomically only while attempts < 5', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 1}]);
    await expect(new CodeRepository(pool as any).reserveAttempt('a@b.com', 'verification')).resolves.toBe(true);
    expect(pool.execute.mock.calls[0][0]).toContain('attempts=attempts+1');
    expect(pool.execute.mock.calls[0][0]).toContain('attempts < 5');
  });
  it('returns false when the limit is reached', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 0}]);
    await expect(new CodeRepository(pool as any).reserveAttempt('a@b.com', 'verification')).resolves.toBe(false);
  });
});

describe('CodeRepository.delete / deleteWhenExhausted', () => {
  it('delete returns whether a row was removed', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 1}]);
    await expect(new CodeRepository(pool as any).delete('a@b.com', 'verification')).resolves.toBe(true);
  });
  it('deleteWhenExhausted only targets rows with 5 attempts', async () => {
    const pool = makePool();
    pool.execute.mockResolvedValue([{affectedRows: 0}]);
    await expect(new CodeRepository(pool as any).deleteWhenExhausted('a@b.com', 'verification')).resolves.toBe(false);
    expect(pool.execute.mock.calls[0][0]).toContain('attempts=5');
  });
});
