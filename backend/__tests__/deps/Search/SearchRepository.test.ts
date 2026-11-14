import {describe, expect, it, vi} from "vitest";
import {SearchRepository} from "../../../dependencies/Search/SearchRepository.js";

const make = (rows: unknown[] = []) => {
    const pool = {query: vi.fn().mockResolvedValue([rows])};
    return {pool, repo: new SearchRepository(pool as any)};
};

describe('get', () => {
    it('Should match the text anywhere in the full name (wildcards around it)', async () => {
        const {pool, repo} = make();
        await repo.get('Jak');
        const [query, params] = pool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('FROM personal');
        expect(query).toContain('LIKE :pattern');
        expect(params['pattern']).toBe('%Jak%');
    });

    it('Should trim the text before building the pattern', async () => {
        const {pool, repo} = make();
        await repo.get('  Jak  ');
        expect(pool.query.mock.calls[0]![1]['pattern']).toBe('%Jak%');
    });

    it.each([
        ['%', '%\\%%'],
        ['_', '%\\_%'],
        ['a%b_c', '%a\\%b\\_c%'],
        ['\\', '%\\\\%'],
    ])('Should escape LIKE wildcards typed by the user (%s)', async (text, expected) => {
        const {pool, repo} = make();
        await repo.get(text);
        expect(pool.query.mock.calls[0]![1]['pattern']).toBe(expected);
    });

    it('Should order by name and apply the limit (default 5)', async () => {
        const {pool, repo} = make();
        await repo.get('Jak');
        const [query, params] = pool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('ORDER BY first_name, last_name');
        expect(query).toContain('LIMIT :limit');
        expect(params['limit']).toBe(5);
    });

    it('Should pass a custom limit', async () => {
        const {pool, repo} = make();
        await repo.get('Jak', 20);
        expect(pool.query.mock.calls[0]![1]['limit']).toBe(20);
    });

    it('Should select the schema columns with snake_case aliases', async () => {
        const {pool, repo} = make();
        await repo.get('Jak');
        const [query] = pool.query.mock.calls[0] as [string];
        expect(query).toContain('user_id as id');
        expect(query).toContain('as full_name');
        expect(query).toContain('avatar');
    });

    it('Should not concatenate the search text into the SQL', async () => {
        const {pool, repo} = make();
        await repo.get("x'; DROP TABLE personal; --");
        expect(pool.query.mock.calls[0]![0]).not.toContain('DROP TABLE');
    });

    it('Should return an empty list when nothing matches', async () => {
        const {repo} = make([]);
        await expect(repo.get('Zzz')).resolves.toEqual([]);
    });

    it('Should return the matching rows', async () => {
        const rows = [{id: 1, full_name: 'Max Harris', type: 'people'}];
        const {repo} = make(rows);
        await expect(repo.get('Max')).resolves.toBe(rows);
    });
});
