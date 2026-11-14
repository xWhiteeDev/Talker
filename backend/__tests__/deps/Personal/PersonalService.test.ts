import {describe, expect, it, vi} from 'vitest';
import {PersonalService} from '../../../dependencies/Personal/PersonalService.js';

const row = {id: 1, user_id: 7, first_name: 'Jan', last_name: 'Kowalski', birth_date: '2000-01-01', living_place: 'Warsaw', gender: 'male', avatar: null, extra: 'ignored'};

describe('PersonalService.getPersonal', () => {
  it('returns null when there is no row', async () => {
    const service = new PersonalService({getByUserId: vi.fn().mockResolvedValue(null)} as any);
    await expect(service.getPersonal(7)).resolves.toBeNull();
  });
  it('returns the row with the same snake_case keys as the database columns', async () => {
    const service = new PersonalService({getByUserId: vi.fn().mockResolvedValue(row)} as any);
    await expect(service.getPersonal(7)).resolves.toEqual({id: 1, user_id: 7, first_name: 'Jan', last_name: 'Kowalski', birth_date: '2000-01-01', living_place: 'Warsaw', gender: 'male', avatar: null});
  });
});

describe('PersonalService insert/update/delete', () => {
  it('insertPersonal returns false when a row already exists', async () => {
    const repo = {isAnyExist: vi.fn().mockResolvedValue(true), insert: vi.fn()};
    await expect(new PersonalService(repo as any).insertPersonal({user_id: 7, first_name: 'A', last_name: 'B'})).resolves.toBe(false);
    expect(repo.insert).not.toHaveBeenCalled();
  });
  it('insertPersonal inserts when no row exists', async () => {
    const repo = {isAnyExist: vi.fn().mockResolvedValue(false), insert: vi.fn().mockResolvedValue(true)};
    const doc = {user_id: 7, first_name: 'A', last_name: 'B'};
    await expect(new PersonalService(repo as any).insertPersonal(doc, undefined)).resolves.toBe(true);
    expect(repo.insert).toHaveBeenCalledWith(doc, undefined);
  });
  it('updatePersonal and deletePersonal return false for a missing row', async () => {
    const repo = {isAnyExist: vi.fn().mockResolvedValue(false), update: vi.fn(), delete: vi.fn()};
    const service = new PersonalService(repo as any);
    await expect(service.updatePersonal(7, {first_name: 'A'})).resolves.toBe(false);
    await expect(service.deletePersonal(7)).resolves.toBe(false);
    expect(repo.update).not.toHaveBeenCalled();
    expect(repo.delete).not.toHaveBeenCalled();
  });
});
