import {describe, expect, it, vi} from 'vitest';
import {PersonalRepository} from '../../../dependencies/Personal/PersonalRepository.js';

describe('PersonalRepository.update', () => {
  it('writes the provided values (not the column names) and filters by user_id', async () => {
    const pool = {execute: vi.fn().mockResolvedValue([{affectedRows: 1}])};
    const repo = new PersonalRepository(pool as any);
    await expect(repo.update(7, {first_name: 'Anna', living_place: 'Warsaw'})).resolves.toBe(true);
    const [sql, params] = pool.execute.mock.calls[0];
    expect(sql).toBe('UPDATE personal SET first_name=:first_name,living_place=:living_place WHERE user_id=:userId');
    expect(params).toEqual({userId: 7, first_name: 'Anna', living_place: 'Warsaw'});
  });
  it('ignores columns that are not whitelisted', async () => {
    const pool = {execute: vi.fn().mockResolvedValue([{affectedRows: 1}])};
    await new PersonalRepository(pool as any).update(7, {first_name: 'Anna', user_id: 99, avatar: 'x'} as any);
    expect(pool.execute.mock.calls[0][0]).not.toContain('user_id=:user_id');
    expect(pool.execute.mock.calls[0][0]).not.toContain('avatar');
  });
  it('returns false without querying when nothing can be updated', async () => {
    const pool = {execute: vi.fn()};
    await expect(new PersonalRepository(pool as any).update(7, {} as any)).resolves.toBe(false);
    expect(pool.execute).not.toHaveBeenCalled();
  });
});

describe('PersonalRepository.insert / getByUserId', () => {
  it('inserts using the schema column names', async () => {
    const pool = {execute: vi.fn().mockResolvedValue([{affectedRows: 1}])};
    const doc = {user_id: 1, first_name: 'Jan', last_name: 'Kowalski', birth_date: '2000-01-01', living_place: null, gender: 'male'};
    await new PersonalRepository(pool as any).insert(doc as any);
    expect(pool.execute.mock.calls[0][0]).toContain('(user_id,first_name,last_name,birth_date,living_place,gender)');
    expect(pool.execute.mock.calls[0][1]).toEqual(doc);
  });
  it('returns null when the user has no personal row', async () => {
    const pool = {query: vi.fn().mockResolvedValue([[]])};
    await expect(new PersonalRepository(pool as any).getByUserId(1)).resolves.toBeNull();
  });
});
